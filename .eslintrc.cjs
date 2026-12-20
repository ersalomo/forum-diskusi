module.exports = {
  root: true,
  env: { browser: true, es2021: true },
  extends: ['airbnb', 'airbnb/hooks'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  ignorePatterns: ['dist', 'node_modules', '.eslintrc.cjs', 'vite.config.js'],
  rules: {
    'react/react-in-jsx-scope': 'off',
    'react/jsx-props-no-spreading': 'off',
    'react/require-default-props': ['error', { functions: 'defaultArguments' }],
    'no-alert': 'off',
    'jsx-a11y/label-has-associated-control': ['error', { assert: 'either' }],
    'import/extensions': ['error', 'ignorePackages', { js: 'never', jsx: 'never' }],
  },
  overrides: [
    {
      files: ['cypress/**/*.js'],
      env: { mocha: true },
      globals: { cy: 'readonly' },
    },
  ],
  settings: { 'import/resolver': { node: { extensions: ['.js', '.jsx'] } } },
};
