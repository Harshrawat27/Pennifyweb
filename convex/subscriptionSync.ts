import { v } from 'convex/values';
import { internal } from './_generated/api';
import { internalAction } from './_generated/server';

const ENTITLEMENT = 'Spendler Pro';

type PaidStatus = 'monthly' | 'yearly' | 'lifetime';

/**
 * Maps RevenueCat's GET /v1/subscribers/{id} response to a paid status, or
 * null when there is no active "Spendler Pro" entitlement. Mirrors the app's
 * getStatusFromCustomerInfo. Expiry is left to the webhook's EXPIRATION event,
 * so this never returns a downgrade.
 */
export function statusFromRevenueCat(body: unknown, now: number): PaidStatus | null {
  type Entitlement = {
    product_identifier?: string;
    expires_date?: string | null;
    grace_period_expires_date?: string | null;
  };
  const ent = (body as { subscriber?: { entitlements?: Record<string, Entitlement> } } | null)
    ?.subscriber?.entitlements?.[ENTITLEMENT];
  if (!ent || typeof ent !== 'object') return null;

  const expires = ent.expires_date ? Date.parse(ent.expires_date) : null;
  const grace = ent.grace_period_expires_date ? Date.parse(ent.grace_period_expires_date) : null;
  const active = expires === null || expires > now || (grace !== null && grace > now);
  if (!active) return null;

  const id: string = ent.product_identifier ?? '';
  if (id.includes('lifetime')) return 'lifetime';
  if (id.includes('monthly')) return 'monthly';
  return 'yearly'; // yearly, or a fallback for any other active pro product
}

/**
 * Asks RevenueCat what this user really owns and records it. Scheduled by
 * preferences.updateSubscription after the app reports a purchase/restore.
 * Needs REVENUECAT_SECRET_API_KEY (a RevenueCat *secret* key); without it, or
 * if RevenueCat is unreachable, it does nothing and the webhook stays the
 * source of truth.
 */
export const verifyWithRevenueCat = internalAction({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const key = process.env.REVENUECAT_SECRET_API_KEY;
    if (!key) {
      console.warn('[subscriptionSync] REVENUECAT_SECRET_API_KEY not set — relying on the webhook');
      return;
    }
    let body: unknown;
    try {
      const res = await fetch(
        `https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(userId)}`,
        { headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' } }
      );
      if (!res.ok) {
        console.warn(`[subscriptionSync] RevenueCat returned ${res.status}`);
        return;
      }
      body = await res.json();
    } catch (err) {
      console.warn('[subscriptionSync] RevenueCat request failed', err);
      return;
    }
    const status = statusFromRevenueCat(body, Date.now());
    if (!status) return;
    await ctx.runMutation(internal.preferences.applyVerifiedStatus, {
      userId,
      subscriptionStatus: status,
    });
  },
});
