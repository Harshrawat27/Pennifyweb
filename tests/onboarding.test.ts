/// <reference types="vite/client" />
import { convexTest } from 'convex-test';
import { describe, expect, it } from 'vitest';
import { api } from '../convex/_generated/api';
import schema from '../convex/schema';

// Every Convex module except declaration files and the Better Auth component.
const modules = import.meta.glob([
  '../convex/**/*.*s',
  '!../convex/**/*.d.ts',
  '!../convex/betterAuth/**',
]);

const USER = 'user_123';

const payload = {
  userId: USER,
  preferences: {
    currency: 'EUR',
    overallBalance: 1200,
    trackIncome: true,
    notificationsEnabled: true,
    dailyReminder: true,
    weeklyReport: false,
  },
  accounts: [
    { name: 'Cash', type: 'cash', icon: 'credit-card' },
    { name: 'Bank', type: 'bank', icon: 'home' },
  ],
  goals: [{ name: 'Trip', icon: 'map', target: 2000, color: '#f00' }],
  recurringPayments: [{ name: 'Netflix', amount: 12, frequency: 'monthly' as const, billingDay: 5 }],
  monthlyBudget: { month: '2026-12', budget: 3000 },
};

async function countRows(t: ReturnType<typeof convexTest>, table: string) {
  return t.run(async (ctx) =>
    (await ctx.db.query(table as 'accounts').collect()).filter((r) => r.userId === USER).length
  );
}

describe('onboarding.commitAll', () => {
  it('creates the user data once', async () => {
    const t = convexTest(schema, modules);
    const asUser = t.withIdentity({ subject: USER });

    const result = await asUser.mutation(api.onboarding.commitAll, payload);

    expect(result.recurringPayments).toHaveLength(1);
    expect(await countRows(t, 'user_preferences')).toBe(1);
    expect(await countRows(t, 'accounts')).toBe(2);
    expect(await countRows(t, 'goals')).toBe(1);
  });

  it('is idempotent: a second commit (double tap / concurrent auto-finish) adds nothing', async () => {
    const t = convexTest(schema, modules);
    const asUser = t.withIdentity({ subject: USER });

    await asUser.mutation(api.onboarding.commitAll, payload);
    const before = {
      prefs: await countRows(t, 'user_preferences'),
      accounts: await countRows(t, 'accounts'),
      categories: await countRows(t, 'categories'),
      parents: await countRows(t, 'parent_categories'),
      goals: await countRows(t, 'goals'),
      recurring: await countRows(t, 'recurring_payments'),
      budgets: await countRows(t, 'monthly_budgets'),
    };

    const second = await asUser.mutation(api.onboarding.commitAll, {
      ...payload,
      accounts: [{ name: 'Other', type: 'bank', icon: 'home' }],
    });

    expect(second).toEqual({ recurringPayments: [], alreadyCommitted: true });
    expect({
      prefs: await countRows(t, 'user_preferences'),
      accounts: await countRows(t, 'accounts'),
      categories: await countRows(t, 'categories'),
      parents: await countRows(t, 'parent_categories'),
      goals: await countRows(t, 'goals'),
      recurring: await countRows(t, 'recurring_payments'),
      budgets: await countRows(t, 'monthly_budgets'),
    }).toEqual(before);
  });

  it('two commits racing in parallel still create one set of data', async () => {
    const t = convexTest(schema, modules);
    const asUser = t.withIdentity({ subject: USER });

    await Promise.all([
      asUser.mutation(api.onboarding.commitAll, payload),
      asUser.mutation(api.onboarding.commitAll, payload),
    ]);

    expect(await countRows(t, 'user_preferences')).toBe(1);
    expect(await countRows(t, 'accounts')).toBe(2);
  });

  it('still requires the caller to be that user', async () => {
    const t = convexTest(schema, modules);
    await expect(
      t.withIdentity({ subject: 'someone_else' }).mutation(api.onboarding.commitAll, payload)
    ).rejects.toThrow(/Unauthorized/);
    await expect(t.mutation(api.onboarding.commitAll, payload)).rejects.toThrow(/Unauthenticated/);
  });
});
