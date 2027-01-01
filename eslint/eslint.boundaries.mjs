// Feature boundaries for a domain-first React app (flat config).
// Pack: react-frontend, rules layout-domain-first and layout-public-api.
// Baseline 2026-11-12. Check option names against the installed eslint-plugin-boundaries version.
import boundaries from 'eslint-plugin-boundaries';

export default [
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'boundaries/elements': [
        { type: 'app', pattern: 'src/app' },
        { type: 'feature', pattern: 'src/features/*', capture: ['feature'] },
        { type: 'shared', pattern: 'src/shared' },
      ],
    },
    rules: {
      // app may use features and shared. A feature may use shared only. shared uses nothing above it.
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: 'app', allow: ['feature', 'shared'] },
            { from: 'feature', allow: ['shared'] },
          ],
        },
      ],
      // Other code reaches a feature only through its index file.
      'boundaries/entry-point': [
        'error',
        {
          default: 'disallow',
          rules: [
            { target: 'feature', allow: 'index.{ts,tsx}' },
            { target: ['app', 'shared'], allow: '**' },
          ],
        },
      ],
    },
  },
];
