import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      // Allow intentionally-discarded destructured props (siblings of a rest
      // element) and underscore-prefixed throwaways.
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrors: 'none',
          ignoreRestSiblings: true,
        },
      ],

      // The react-hooks v7 compiler-oriented rules below are intentionally
      // relaxed: React Three Fiber's render loop (useFrame) is built on
      // imperative, per-frame mutation of geometry buffers, refs and instance
      // matrices — the standard, framework-recommended pattern. These rules
      // flag that pattern as impure, which does not apply here. We keep the
      // genuinely useful hook rules (rules-of-hooks, exhaustive-deps).
      'react-hooks/immutability': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/static-components': 'off',

      // Provider + hook co-located in one file is an intentional, idiomatic
      // pattern here; fast-refresh granularity is not a concern in this app.
      'react-refresh/only-export-components': 'off',
    },
  },
])
