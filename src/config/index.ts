import { loadEnvFiles } from './load-env-files';
import { envSchema } from './schema';

/** Validates raw variables and turns them into the settings the framework uses. */
export function createConfig(raw: NodeJS.ProcessEnv) {
  const result = envSchema.safeParse(raw);

  if (!result.success) {
    // Lists every problem at once. Values are never printed, so secrets stay out of logs.
    const problems = result.error.issues.map((i) => `  - ${i.path.join('.')}: ${i.message}`);
    throw new Error(`Invalid test configuration:\n${problems.join('\n')}`);
  }

  const env = result.data;
  const isCI = Boolean(env.CI) && env.CI !== 'false';

  if (env.TEST_ENV === 'prod' && !env.ALLOW_PROD_RUN) {
    throw new Error('Refusing to run against prod. Set ALLOW_PROD_RUN=true to confirm.');
  }

  return Object.freeze({
    env: env.TEST_ENV,
    isCI,
    baseUrl: env.BASE_URL,
    apiBaseUrl: env.API_BASE_URL,
    username: env.TEST_USER_USERNAME,
    password: env.TEST_USER_PASSWORD,
    headless: env.HEADLESS,
    retries: env.RETRIES ?? (isCI ? 2 : 0),
    workers: env.WORKERS ?? (isCI ? 4 : undefined),
    timeouts: Object.freeze({
      test: env.TEST_TIMEOUT_MS,
      expect: env.EXPECT_TIMEOUT_MS,
      action: env.ACTION_TIMEOUT_MS,
      navigation: env.NAVIGATION_TIMEOUT_MS,
    }),
  });
}

export type AppConfig = ReturnType<typeof createConfig>;

loadEnvFiles();

/** The only place in the framework that reads process.env. Import this everywhere else. */
export const config: AppConfig = createConfig(process.env);
