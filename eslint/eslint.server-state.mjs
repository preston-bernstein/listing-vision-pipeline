// Server data goes through TanStack Query. No inline fetch or axios outside the api folders.
// Pack: react-frontend, rule server-state-query-only. Baseline 2026-11-12.
// The import list is shared with eslint.client-state.mjs (see eslint.restricted-imports.mjs), so the two compose.
import { API_FOLDERS, restrictedImportBlocks, SOURCE_FILES } from './eslint.restricted-imports.mjs';

export default [
  ...restrictedImportBlocks(),
  {
    files: SOURCE_FILES,
    ignores: API_FOLDERS,
    rules: {
      'no-restricted-globals': [
        'error',
        {
          name: 'fetch',
          message: 'Call the server from features/<x>/api and use a TanStack Query hook.',
        },
      ],
    },
  },
];
