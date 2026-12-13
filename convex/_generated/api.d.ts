/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as accounts from "../accounts.js";
import type * as announcements from "../announcements.js";
import type * as budgets from "../budgets.js";
import type * as categories from "../categories.js";
import type * as categorize from "../categorize.js";
import type * as crons from "../crons.js";
import type * as defaultCategories from "../defaultCategories.js";
import type * as goals from "../goals.js";
import type * as http from "../http.js";
import type * as lib_auth from "../lib/auth.js";
import type * as monthlyBudgets from "../monthlyBudgets.js";
import type * as notifications from "../notifications.js";
import type * as onboarding from "../onboarding.js";
import type * as parentCategories from "../parentCategories.js";
import type * as peopleDebts from "../peopleDebts.js";
import type * as preferences from "../preferences.js";
import type * as recurring from "../recurring.js";
import type * as rules from "../rules.js";
import type * as subscriptionSync from "../subscriptionSync.js";
import type * as sync from "../sync.js";
import type * as transactions from "../transactions.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  accounts: typeof accounts;
  announcements: typeof announcements;
  budgets: typeof budgets;
  categories: typeof categories;
  categorize: typeof categorize;
  crons: typeof crons;
  defaultCategories: typeof defaultCategories;
  goals: typeof goals;
  http: typeof http;
  "lib/auth": typeof lib_auth;
  monthlyBudgets: typeof monthlyBudgets;
  notifications: typeof notifications;
  onboarding: typeof onboarding;
  parentCategories: typeof parentCategories;
  peopleDebts: typeof peopleDebts;
  preferences: typeof preferences;
  recurring: typeof recurring;
  rules: typeof rules;
  subscriptionSync: typeof subscriptionSync;
  sync: typeof sync;
  transactions: typeof transactions;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("../betterAuth/_generated/component.js").ComponentApi<"betterAuth">;
};
