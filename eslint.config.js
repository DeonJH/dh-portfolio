import js from '@eslint/js'
import globals from 'globals'
import eslintReact from '@eslint-react/eslint-plugin'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

// eslint-plugin-react-hooks stays the source of truth for hook rules, so turn
// off the copies of those rules that the @eslint-react preset also ships.
const duplicateHookRulesOff = Object.fromEntries(
  Object.keys(reactHooks.configs.recommended.rules)
    .map((rule) => rule.replace('react-hooks/', '@eslint-react/'))
    .filter((rule) => rule in eslintReact.configs.recommended.rules)
    .map((rule) => [rule, 'off']),
)

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{js,jsx}'],
    ...eslintReact.configs.recommended,
  },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      ...duplicateHookRulesOff,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  },
  {
    // Build-time scripts run in Node, not the browser.
    files: ['scripts/**/*.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
]
