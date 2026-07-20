// @ts-check

/** @type {import('eslint').Linter.Config} */
module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint', 'prettier'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  rules: {
    // Permitir prefijo _ para variables no usadas (convención para parámetros ignorados)
    '@typescript-eslint/no-unused-vars': [
      'warn',
      { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
    ],
    // Permitir 'any' explícito en casos justificados, pero advertir
    '@typescript-eslint/no-explicit-any': 'warn',
    // Prettier como regla de ESLint
    'prettier/prettier': 'error',
  },
  ignorePatterns: ['node_modules/', 'dist/', '.next/', 'coverage/'],
};
