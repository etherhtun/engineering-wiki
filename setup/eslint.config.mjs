// Shared lint settings for every JavaScript project (STANDARD.md section 4).
// Install (exact versions, checked together): eslint@9.39.1 eslint-plugin-sonarjs@1.0.4
// Use it with setup/lint.mjs: old problems go into a baseline, only NEW ones fail (see setup/new-project.md).
import sonarjs from 'eslint-plugin-sonarjs';

const LEVEL = 'error';

export default [
  { ignores: ['node_modules/**', '**/vendor/**', '.wrangler/**', 'dist/**'] },
  {
    files: ['**/*.js', '**/*.mjs'],
    plugins: { sonarjs },
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    rules: {
      // Complexity (STANDARD.md section 4)
      complexity: [LEVEL, 15],                               // warn from 10 in review, fail above 15
      'sonarjs/cognitive-complexity': [LEVEL, 20],           // aim ≤ 15, fail above 20
      'max-depth': [LEVEL, 4],
      'max-params': [LEVEL, 4],
      'max-lines-per-function': ['warn', { max: 60, skipBlankLines: true, skipComments: true }],
      'max-lines': ['warn', { max: 400, skipBlankLines: true, skipComments: true }],
      'max-len': ['warn', { code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true }],
      // Mistakes (STANDARD.md section 5)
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
