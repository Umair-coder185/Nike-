module.exports = {
  ignorePatterns: ['dist'],
  overrides: [
    {
      files: ['**/*.{js,jsx}'],
      extends: [
        'eslint:recommended',
        'plugin:react-hooks/recommended',
        'plugin:react-refresh/recommended'
      ],
      env: {
        browser: true,
        es2020: true
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: { jsx: true }
      },
      rules: {
        'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]'}]
      }
    }
  ]
}