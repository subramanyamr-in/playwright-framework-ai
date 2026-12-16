// eslint.config.mjs
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['node_modules', 'dist', 'playwright-report', 'test-results', 'reports', '.auth']),

  // All TypeScript files: strict, type-aware rules
  {
    files: ['**/*.ts'],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        projectService: true, // reads your tsconfig.json
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // A forgotten `await` on a Playwright call is the #1 cause of flaky tests
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      // Allow intentionally unused args/vars prefixed with _
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
    settings: {
      playwright: {
        messages: {
          noFocusedTest:
            'Do not commit "test.only". Remove it before pushing to prevent CI pipeline blockage.',
          noSkippedTest:
            'Do not commit "test.skip". Remove it before pushing to prevent CI pipeline blockage.',
          unknownTag: 'Tags must be one of: @smoke, @regression',
        },
      },
    },
  },

  // Playwright rules only for test files
  {
    files: ['tests/**/*.ts'],
    extends: [playwright.configs['flat/recommended']],
    rules: {
      'playwright/no-wait-for-timeout': 'error',
      'playwright/no-force-option': 'warn',
      'playwright/prefer-web-first-assertions': 'error',
    },
  },

  // Plain JS/config files are not in tsconfig, so skip type-aware rules there
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tseslint.configs.disableTypeChecked],
  },
]);
