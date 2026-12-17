// Arquivos .astro são verificados pelo `astro check` (script typecheck) e formatados pelo Prettier.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  { ignores: ['dist/**', '.astro/**', 'coverage/**', 'node_modules/**'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.node, ...globals.browser },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      eqeqeq: ['error', 'always'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  { files: ['**/*.{jsx,tsx}'], ...react.configs.flat.recommended },
  { files: ['**/*.{jsx,tsx}'], ...react.configs.flat['jsx-runtime'] },
  reactHooks.configs.flat.recommended,
  {
    settings: { react: { version: 'detect' } },
    rules: { 'react/prop-types': 'off' },
  },
);
