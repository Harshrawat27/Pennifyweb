import { ConvexError, v, type Infer } from 'convex/values';
import { internal } from './_generated/api';
import { internalMutation, mutation, query, type MutationCtx } from './_generated/server';
import { requireAuth } from './lib/auth';

export const get = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    await requireAuth(ctx, userId);
    return await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();
  },
});

export const upsert = mutation({
  args: {
    userId: v.string(),
    currency: v.string(),
    overallBalance: v.optional(v.number()),
    trackIncome: v.optional(v.boolean()),
    notificationsEnabled: v.optional(v.boolean()),
    dailyReminder: v.optional(v.boolean()),
    weeklyReport: v.optional(v.boolean()),
  },
  handler: async (ctx, { userId, ...fields }) => {
    await requireAuth(ctx, userId);
    const existing = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, fields);
    } else {
      await ctx.db.insert('user_preferences', { userId, ...fields });
    }
  },
});

export const updateCurrency = mutation({
  args: { userId: v.string(), currency: v.string() },
  handler: async (ctx, { userId, currency }) => {
    await requireAuth(ctx, userId);
    const existing = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();
    if (existing) await ctx.db.patch(existing._id, { currency });
  },
});

export const updateTrackIncome = mutation({
  args: { userId: v.string(), trackIncome: v.boolean() },
  handler: async (ctx, { userId, trackIncome }) => {
    await requireAuth(ctx, userId);
    const existing = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();
    if (existing) await ctx.db.patch(existing._id, { trackIncome });
  },
});

const subscriptionStatusValidator = v.union(
  v.literal('none'),
  v.literal('monthly'),
  v.literal('yearly'),
  v.literal('lifetime'),
  v.literal('expired')
);

/**
 * The webhook functions below are public Convex mutations (the Next.js webhook
 * route calls them over HTTP), so they must prove the caller is that route.
 * Fails closed: with no CONVEX_WEBHOOK_SECRET configured, nothing is accepted.
 */
function requireWebhookSecret(secret: string) {
  const expected = process.env.CONVEX_WEBHOOK_SECRET ?? '';
  let diff = expected.length === secret.length ? 0 : 1;
  for (let i = 0; i < Math.min(expected.length, secret.length); i++) {
    diff |= expected.charCodeAt(i) ^ secret.charCodeAt(i);
  }
  if (!expected || diff !== 0) throw new ConvexError('Unauthorized');
}

/** Writes a status, except that lifetime is permanent and never downgraded. */
async function applyStatus(
  ctx: MutationCtx,
  userId: string,
  subscriptionStatus: Infer<typeof subscriptionStatusValidator>,
  subscriptionExpiresAt?: string
) {
  const existing = await ctx.db
    .query('user_preferences')
    .withIndex('by_user', (q) => q.eq('userId', userId))
    .first();
  if (!existing) return;
  // A later event from an old monthly/yearly plan (e.g. its EXPIRATION) must
  // never downgrade a lifetime buyer.
  if (existing.subscriptionStatus === 'lifetime' && subscriptionStatus !== 'lifetime') return;
  const patch: Record<string, unknown> = { subscriptionStatus };
  if (subscriptionExpiresAt !== undefined) patch.subscriptionExpiresAt = subscriptionExpiresAt;
  await ctx.db.patch(existing._id, patch);
}

/**
 * Called by the app right after a purchase or restore. The status the app
 * sends is NOT trusted (any signed-in user could claim "lifetime"): instead we
 * ask RevenueCat's servers what this user really owns and write that. The
 * arguments stay the same so already-installed app versions keep working.
 */
export const updateSubscription = mutation({
  args: {
    userId: v.string(),
    subscriptionStatus: subscriptionStatusValidator,
    subscriptionExpiresAt: v.optional(v.string()),
  },
  handler: async (ctx, { userId }) => {
    await requireAuth(ctx, userId);
    await ctx.scheduler.runAfter(0, internal.subscriptionSync.verifyWithRevenueCat, { userId });
  },
});

/** Used by subscriptionSync after RevenueCat confirmed the purchase. */
export const applyVerifiedStatus = internalMutation({
  args: {
    userId: v.string(),
    subscriptionStatus: subscriptionStatusValidator,
    subscriptionExpiresAt: v.optional(v.string()),
  },
  handler: async (ctx, { userId, subscriptionStatus, subscriptionExpiresAt }) => {
    await applyStatus(ctx, userId, subscriptionStatus, subscriptionExpiresAt);
  },
});

// Called by the RevenueCat webhook API route, which passes CONVEX_WEBHOOK_SECRET.
export const updateSubscriptionFromWebhook = mutation({
  args: {
    secret: v.string(),
    userId: v.string(),
    subscriptionStatus: subscriptionStatusValidator,
    subscriptionExpiresAt: v.optional(v.string()),
  },
  handler: async (ctx, { secret, userId, subscriptionStatus, subscriptionExpiresAt }) => {
    requireWebhookSecret(secret);
    await applyStatus(ctx, userId, subscriptionStatus, subscriptionExpiresAt);
  },
});

// Called by the webhook route on TRANSFER (with CONVEX_WEBHOOK_SECRET) — copies subscription from old user to new, revokes from old
export const transferSubscription = mutation({
  args: {
    secret: v.string(),
    fromUserId: v.string(),
    toUserId: v.string(),
  },
  handler: async (ctx, { secret, fromUserId, toUserId }) => {
    requireWebhookSecret(secret);
    const fromPrefs = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', fromUserId))
      .first();
    const toPrefs = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', toUserId))
      .first();

    // Grant subscription to new user — copy exact plan + expiry from old user
    if (toPrefs) {
      const patch: Record<string, unknown> = {
        subscriptionStatus: fromPrefs?.subscriptionStatus ?? 'none',
      };
      if (fromPrefs?.subscriptionExpiresAt !== undefined) {
        patch.subscriptionExpiresAt = fromPrefs.subscriptionExpiresAt;
      }
      await ctx.db.patch(toPrefs._id, patch);
    }

    // Revoke from old user
    if (fromPrefs) {
      await ctx.db.patch(fromPrefs._id, {
        subscriptionStatus: 'none',
        subscriptionExpiresAt: undefined,
      });
    }
  },
});

export const updateHideBalance = mutation({
  args: { userId: v.string(), hideBalance: v.boolean() },
  handler: async (ctx, { userId, hideBalance }) => {
    await requireAuth(ctx, userId);
    const existing = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();
    if (existing) await ctx.db.patch(existing._id, { hideBalance });
  },
});

export const updateBalance = mutation({
  args: { userId: v.string(), desiredBalance: v.number() },
  handler: async (ctx, { userId, desiredBalance }) => {
    await requireAuth(ctx, userId);
    const txs = await ctx.db
      .query('transactions')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .collect();
    const txSum = txs.reduce((s, t) => s + t.amount, 0);
    const overallBalance = desiredBalance - txSum;
    const existing = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();
    if (existing) await ctx.db.patch(existing._id, { overallBalance });
  },
});

export const updateNotifications = mutation({
  args: {
    userId: v.string(),
    notificationsEnabled: v.boolean(),
    dailyReminder: v.optional(v.boolean()),
  },
  handler: async (ctx, { userId, notificationsEnabled, dailyReminder }) => {
    await requireAuth(ctx, userId);
    const existing = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();
    if (existing) {
      const patch: Record<string, unknown> = { notificationsEnabled };
      if (dailyReminder !== undefined) patch.dailyReminder = dailyReminder;
      await ctx.db.patch(existing._id, patch);
    }
  },
});
