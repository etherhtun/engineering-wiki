// Shared lint settings for every JavaScript project (STANDARD.md section 3).
// Install (exact versions, checked together): eslint@9.39.1 eslint-plugin-sonarjs@1.0.4
// An existing project starts with LEVEL = 'warn' (report only), then switches to 'error' once its new code
// stays inside the limits.
import sonarjs from 'eslint-plugin-sonarjs';

const LEVEL = 'error';

export default [
  { ignores: ['node_modules/**', '**/vendor/**', '.wrangler/**', 'dist/**'] },
  {
    files: ['**/*.js', '**/*.mjs'],
    plugins: { sonarjs },
    languageOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    rules: {
      // Complexity (STANDARD.md section 3)
      complexity: [LEVEL, 15],                               // warn from 10 in review, fail above 15
      'sonarjs/cognitive-complexity': [LEVEL, 20],           // aim ≤ 15, fail above 20
      'max-depth': [LEVEL, 4],
      'max-params': [LEVEL, 4],
      'max-lines-per-function': ['warn', { max: 60, skipBlankLines: true, skipComments: true }],
      'max-lines': ['warn', { max: 400, skipBlankLines: true, skipComments: true }],
      'max-len': ['warn', { code: 120, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true }],
      // Mistakes (STANDARD.md section 4)
      'no-unused-vars': [LEVEL, { argsIgnorePattern: '^_' }],
      'no-undef': 'off',                                     // browser + Worker globals; tsc --checkJs covers it
      'no-console': [LEVEL, { allow: ['warn', 'error'] }],
      eqeqeq: [LEVEL, 'smart'],
      'no-var': LEVEL,
      'prefer-const': LEVEL,
    },
  },
  {
    files: ['tests/**', 'scripts/**'],
    rules: { 'no-console': 'off', 'max-lines-per-function': 'off', 'max-lines': 'off' },
  },
];
