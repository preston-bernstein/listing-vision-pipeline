import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import boundaryRules from './eslint/eslint.boundaries.mjs';
import clientStateRules from './eslint/eslint.client-state.mjs';
import serverStateRules from './eslint/eslint.server-state.mjs';

// The react-frontend pack templates match `src/**`, so they apply from the dashboard client.
const reactPackRules = [...boundaryRules, ...clientStateRules, ...serverStateRules].map(
  (block) => ({ ...block, basePath: 'packages/dashboard/client' }),
);

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/data/**',
      '**/alerts-output/**',
      'packages/core/drizzle/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node },
    },
  },
  {
    files: ['packages/dashboard/client/**/*.{ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      // No formatter is configured, so without a pinned rule quote style just drifts by
      // whichever session authored a given file (see docs/POLISH-2026-08-14.md). Single
      // quotes matched the existing majority.
      quotes: ['warn', 'single', { avoidEscape: true }],
    },
  },
  {
    files: ['packages/dashboard/client/**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
  ...reactPackRules,
);
