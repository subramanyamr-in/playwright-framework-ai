import { z } from 'zod';

export const ENVIRONMENTS = ['dev', 'qa', 'stage', 'prod'] as const;
export type Environment = (typeof ENVIRONMENTS)[number];

/**
 * Every variable the framework reads, in one place.
 * To add a new setting: add a line here, then use it in index.ts.
 */
export const envSchema = z.object({
  // Which environment to test
  TEST_ENV: z.enum(ENVIRONMENTS).default('qa'),
  CI: z.string().optional(),

  // Where to test
  BASE_URL: z.url(),
  API_BASE_URL: z.url(),

  // Secrets: never commit these. Use .env.local or your CI secret store.
  TEST_USER_USERNAME: z.string().min(1).optional(),
  TEST_USER_PASSWORD: z.string().min(1).optional(),

  // How to run
  HEADLESS: z.stringbool().default(true),
  RETRIES: z.coerce.number().int().min(0).max(5).optional(),
  WORKERS: z.coerce.number().int().positive().optional(),
  ALLOW_PROD_RUN: z.stringbool().default(false), // safety switch for prod

  // Timeouts in milliseconds
  TEST_TIMEOUT_MS: z.coerce.number().int().positive().default(60_000),
  EXPECT_TIMEOUT_MS: z.coerce.number().int().positive().default(10_000),
  ACTION_TIMEOUT_MS: z.coerce.number().int().positive().default(15_000),
  NAVIGATION_TIMEOUT_MS: z.coerce.number().int().positive().default(30_000),
});
