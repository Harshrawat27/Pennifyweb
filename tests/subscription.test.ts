/// <reference types="vite/client" />
// Subscription status may only come from a trusted source: the RevenueCat
// webhook (via a server-only secret) or RevenueCat's own API — never from
// whatever status a client sends.
import { convexTest } from 'convex-test';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../convex/_generated/api';
import schema from '../convex/schema';
import { statusFromRevenueCat } from '../convex/subscriptionSync';

const modules = import.meta.glob([
  '../convex/**/*.*s',
  '!../convex/**/*.d.ts',
  '!../convex/betterAuth/**',
]);

const USER = 'user_a';
const OTHER = 'user_b';
const SECRET = 'test-webhook-secret';
const RC_KEY = 'sk_test_key';

async function setup() {
  const t = convexTest(schema, modules);
  await t.run(async (ctx) => {
    for (const userId of [USER, OTHER]) {
      await ctx.db.insert('user_preferences', {
        userId,
        currency: 'USD',
        subscriptionStatus: 'none',
      });
    }
  });
  return t;
}

type T = Awaited<ReturnType<typeof setup>>;

async function statusOf(t: T, userId: string) {
  return t.run(async (ctx) => {
    const p = await ctx.db
      .query('user_preferences')
      .withIndex('by_user', (q) => q.eq('userId', userId))
      .first();
    return p?.subscriptionStatus;
  });
}

/** RevenueCat GET /v1/subscribers/{id} response with one entitlement. */
function rcSubscriber(entitlement?: { product: string; expires: string | null }) {
  return {
    subscriber: {
      entitlements: entitlement
        ? {
            'Spendler Pro': {
              product_identifier: entitlement.product,
              expires_date: entitlement.expires,
              grace_period_expires_date: null,
            },
          }
        : {},
    },
  };
}

function mockRevenueCat(body: unknown, ok = true) {
  const fetchMock = vi.fn(async () => ({
    ok,
    status: ok ? 200 : 500,
    json: async () => body,
  }));
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubEnv('CONVEX_WEBHOOK_SECRET', SECRET);
  vi.stubEnv('REVENUECAT_SECRET_API_KEY', RC_KEY);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('webhook mutations need the server secret', () => {
  it('updateSubscriptionFromWebhook rejects a call without the secret', async () => {
    const t = await setup();
    await expect(
      t.mutation(api.preferences.updateSubscriptionFromWebhook, {
        userId: USER,
        subscriptionStatus: 'lifetime',
      } as unknown as { secret: string; userId: string; subscriptionStatus: 'lifetime' })
    ).rejects.toThrow();
    expect(await statusOf(t, USER)).toBe('none');
  });

  it('updateSubscriptionFromWebhook rejects a wrong secret', async () => {
    const t = await setup();
    await expect(
      t.mutation(api.preferences.updateSubscriptionFromWebhook, {
        secret: 'guess',
        userId: USER,
        subscriptionStatus: 'lifetime',
      })
    ).rejects.toThrow(/Unauthorized/);
    expect(await statusOf(t, USER)).toBe('none');
  });

  it('updateSubscriptionFromWebhook rejects everything when the secret is not configured', async () => {
    vi.stubEnv('CONVEX_WEBHOOK_SECRET', '');
    const t = await setup();
    await expect(
      t.mutation(api.preferences.updateSubscriptionFromWebhook, {
        secret: '',
        userId: USER,
        subscriptionStatus: 'lifetime',
      })
    ).rejects.toThrow(/Unauthorized/);
  });

  it('updateSubscriptionFromWebhook works with the right secret', async () => {
    const t = await setup();
    await t.mutation(api.preferences.updateSubscriptionFromWebhook, {
      secret: SECRET,
      userId: USER,
      subscriptionStatus: 'yearly',
    });
    expect(await statusOf(t, USER)).toBe('yearly');
  });

  it('transferSubscription rejects a wrong secret and moves nothing', async () => {
    const t = await setup();
    await t.mutation(api.preferences.updateSubscriptionFromWebhook, {
      secret: SECRET,
      userId: OTHER,
      subscriptionStatus: 'lifetime',
    });
    await expect(
      t.mutation(api.preferences.transferSubscription, {
        secret: 'guess',
        fromUserId: OTHER,
        toUserId: USER,
      })
    ).rejects.toThrow(/Unauthorized/);
    expect(await statusOf(t, OTHER)).toBe('lifetime');
    expect(await statusOf(t, USER)).toBe('none');
  });

  it('transferSubscription works with the right secret', async () => {
    const t = await setup();
    await t.mutation(api.preferences.updateSubscriptionFromWebhook, {
      secret: SECRET,
      userId: OTHER,
      subscriptionStatus: 'yearly',
    });
    await t.mutation(api.preferences.transferSubscription, {
      secret: SECRET,
      fromUserId: OTHER,
      toUserId: USER,
    });
    expect(await statusOf(t, USER)).toBe('yearly');
    expect(await statusOf(t, OTHER)).toBe('none');
  });
});

describe('updateSubscription (called by the app) trusts RevenueCat, not the client', () => {
  async function callAsUser(t: T, status: 'monthly' | 'yearly' | 'lifetime') {
    await t
      .withIdentity({ subject: USER })
      .mutation(api.preferences.updateSubscription, { userId: USER, subscriptionStatus: status });
    await t.finishAllScheduledFunctions(vi.runAllTimers);
  }

  it('a client claiming lifetime gets nothing when RevenueCat has no purchase', async () => {
    const t = await setup();
    mockRevenueCat(rcSubscriber());
    await callAsUser(t, 'lifetime');
    expect(await statusOf(t, USER)).toBe('none');
  });

  it('writes the status RevenueCat reports (yearly), whatever the client claimed', async () => {
    const t = await setup();
    const fetchMock = mockRevenueCat(
      rcSubscriber({ product: 'spendler_yearly', expires: '2099-01-01T00:00:00Z' })
    );
    await callAsUser(t, 'lifetime');
    expect(await statusOf(t, USER)).toBe('yearly');
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`https://api.revenuecat.com/v1/subscribers/${USER}`);
    expect((init.headers as Record<string, string>).Authorization).toBe(`Bearer ${RC_KEY}`);
  });

  it('writes lifetime for a verified lifetime purchase', async () => {
    const t = await setup();
    mockRevenueCat(rcSubscriber({ product: 'spendler_lifetime', expires: null }));
    await callAsUser(t, 'lifetime');
    expect(await statusOf(t, USER)).toBe('lifetime');
  });

  it('never downgrades a lifetime user', async () => {
    const t = await setup();
    await t.mutation(api.preferences.updateSubscriptionFromWebhook, {
      secret: SECRET,
      userId: USER,
      subscriptionStatus: 'lifetime',
    });
    mockRevenueCat(rcSubscriber({ product: 'spendler_monthly', expires: '2099-01-01T00:00:00Z' }));
    await callAsUser(t, 'monthly');
    expect(await statusOf(t, USER)).toBe('lifetime');
  });

  it('does nothing (and does not throw) when the RevenueCat key is not configured', async () => {
    vi.stubEnv('REVENUECAT_SECRET_API_KEY', '');
    const t = await setup();
    const fetchMock = mockRevenueCat(rcSubscriber());
    await callAsUser(t, 'lifetime');
    expect(fetchMock).not.toHaveBeenCalled();
    expect(await statusOf(t, USER)).toBe('none');
  });

  it('does nothing when RevenueCat errors', async () => {
    const t = await setup();
    mockRevenueCat({}, false);
    await callAsUser(t, 'yearly');
    expect(await statusOf(t, USER)).toBe('none');
  });

  it('still refuses to act for another user', async () => {
    const t = await setup();
    await expect(
      t
        .withIdentity({ subject: USER })
        .mutation(api.preferences.updateSubscription, { userId: OTHER, subscriptionStatus: 'yearly' })
    ).rejects.toThrow(/Unauthorized/);
  });
});

describe('statusFromRevenueCat', () => {
  const now = Date.parse('2026-12-13T00:00:00Z');
  it.each([
    ['no entitlement', rcSubscriber(), null],
    ['active yearly', rcSubscriber({ product: 'spendler_yearly', expires: '2027-01-01T00:00:00Z' }), 'yearly'],
    ['active monthly', rcSubscriber({ product: 'spendler_monthly', expires: '2027-01-01T00:00:00Z' }), 'monthly'],
    ['lifetime', rcSubscriber({ product: 'spendler_lifetime', expires: null }), 'lifetime'],
    ['expired yearly', rcSubscriber({ product: 'spendler_yearly', expires: '2026-01-01T00:00:00Z' }), null],
    ['malformed body', { nope: true }, null],
  ])('%s', (_name, body, expected) => {
    expect(statusFromRevenueCat(body, now)).toBe(expected);
  });

  it('counts a billing grace period as active', () => {
    const body = rcSubscriber({ product: 'spendler_yearly', expires: '2026-12-01T00:00:00Z' });
    (body.subscriber.entitlements as Record<string, { grace_period_expires_date: string | null }>)['Spendler Pro'].grace_period_expires_date = '2026-12-20T00:00:00Z';
    expect(statusFromRevenueCat(body, now)).toBe('yearly');
  });
});
