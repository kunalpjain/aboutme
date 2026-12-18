import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';

const rules = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended'
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh', 'react'],
  settings: {
    react: {
      version: 'detect'
    }
  },
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    'react/no-unescaped-entities': 'off',
    'react-hooks/exhaustive-deps': 'warn'
  },
};

const compat = new FlatCompat({ recommendedConfig: js.configs.recommended });
export default [
  { files: ['src/**/*.{ts,tsx}'] },
  ...compat.config(rules),
];
