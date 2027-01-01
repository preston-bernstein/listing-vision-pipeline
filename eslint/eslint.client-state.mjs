// Shared client state uses Zustand only. Other store libraries are blocked.
// Pack: react-frontend, rule client-state-zustand. Baseline 2026-11-12.
// The import list is shared with eslint.server-state.mjs (see eslint.restricted-imports.mjs), so the two compose.
import { restrictedImportBlocks } from './eslint.restricted-imports.mjs';

export default restrictedImportBlocks();
