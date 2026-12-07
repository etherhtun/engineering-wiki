// Shared lint settings for every JavaScript project (STANDARD.md section 2).
// Install (exact versions, checked together): eslint@9.39.1 eslint-plugin-sonarjs@1.0.4
// Use it with setup/lint.mjs: old problems go into a baseline, only NEW ones fail (see setup/new-project.md).
import sonarjs from 'eslint-plugin-sonarjs';

const LEVEL = 'error';

export default [
  {
    ignores: [
      'node_modules/**', '**/vendor/**', '.wrangler/**', 'dist/**',
      'coverage/**', 'playwright-report/**', 'test-results/**',
    ],
  },
  {
    files: ['**/*.js', '**/*.mjs'],
    plugins: { sonarjs },
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      // Limits (STANDARD.md section 2)
      complexity: [LEVEL, 15],                               // fail above 15; aim ≤ 10
      'sonarjs/cognitive-complexity': [LEVEL, 20],           // fail above 20; aim ≤ 15
      'max-depth': [LEVEL, 4],
      'max-params': [LEVEL, 4],
      'max-lines-per-function': ['warn', { max: 60, skipBlankLines: true, skipComments: true }],   // SHOULD
      'max-lines': [LEVEL, { max: 800, skipBlankLines: true, skipComments: true }],   // split; aim ≤ 400
      'max-len': [LEVEL, { code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true }],
      // Coding rules (STANDARD.md section 2)
      'no-unused-vars': [LEVEL, { argsIgnorePattern: '^_', caughtErrors: 'none' }],
      'no-undef': 'off',                                     // browser + Worker globals; tsc --checkJs covers it
      'no-console': [LEVEL, { allow: ['info', 'warn', 'error'] }],   // server logs: info / warn / error
      eqeqeq: [LEVEL, 'smart'],
      'no-var': LEVEL,
      'prefer-const': LEVEL,
    },
  },
  {
    files: ['tests/**', 'scripts/**'],
    rules: { 'no-console': 'off', 'max-lines-per-function': 'off', 'max-lines': 'off', 'max-params': 'off' },
  },
];
