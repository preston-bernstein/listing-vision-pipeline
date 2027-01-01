// The one no-restricted-imports rule for the react-frontend pack. Flat config replaces a rule's options when a later
// block matches the same file, so the store list and the axios list must live in one rule. The server-state and
// client-state templates both spread restrictedImportBlocks(), so using either file or both, in any order, gives
// the same result. Pack: react-frontend, rules server-state-query-only and client-state-zustand.
const STORE_LIBRARIES = ['redux', '@reduxjs/toolkit', 'react-redux', 'jotai', 'recoil', 'mobx', 'mobx-react'];
const STORE_MESSAGE = 'Use a Zustand store in features/<x>/stores. Try props, URL params and context first.';
const AXIOS_MESSAGE = 'Call the server from features/<x>/api and use a TanStack Query hook.';

export const SOURCE_FILES = ['src/**/*.{ts,tsx}'];
// Project override: the client is flat, so its api layer is the one file src/listingsApi.ts (see AGENTS.md).
export const API_FOLDERS = ["src/listingsApi.ts", 'src/features/*/api/**', 'src/shared/api/**', '**/*.test.{ts,tsx}'];

const storePaths = STORE_LIBRARIES.map((name) => ({ name, message: STORE_MESSAGE }));
const axiosPath = { name: 'axios', message: AXIOS_MESSAGE };

const restrict = (paths) => ['error', { paths }];

// Store libraries are blocked everywhere in src. axios is blocked outside the api folders, where the list
// is the stores plus axios.
export const restrictedImportBlocks = () => [
  { files: SOURCE_FILES, rules: { 'no-restricted-imports': restrict(storePaths) } },
  { files: SOURCE_FILES, ignores: API_FOLDERS, rules: { 'no-restricted-imports': restrict([...storePaths, axiosPath]) } },
];
