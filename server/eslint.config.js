const js = require('@eslint/js');
const globals = require('globals');
const { defineConfig } = require('eslint/config');
const google = require('eslint-config-google');

module.exports = defineConfig([
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: [
      js.configs.recommended,
      google,
    ],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      'max-len': ['error', { code: 120, ignoreComments: true, ignoreUrls: true }],
      'require-jsdoc': 'off',
      'valid-jsdoc': 'off',
      'object-curly-spacing': ['error', 'always'],
      'new-cap': 'off',
      'indent': ['error', 2],
    },
  },
]);
