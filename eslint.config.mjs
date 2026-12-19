import { defineConfig, globalIgnores } from 'eslint/config'

import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
    ...nextVitals,
    ...nextTypescript,
    {
        rules: {
            curly: ['error', 'all'],
            'padding-line-between-statements': [
                'error',
                { blankLine: 'always', prev: '*', next: 'if' },
                { blankLine: 'always', prev: 'if', next: '*' },
            ],
            'react/jsx-no-leaked-render': ['error', { validStrategies: ['ternary'] }],
            '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],
        },
    },
    {
        files: ['src/**/*.{ts,tsx}'],
        ignores: ['src/app/**'],
        rules: {
            'func-style': ['error', 'expression'],
        },
    },
    // Override default ignores of eslint-config-next.
    globalIgnores([
        // Default ignores of eslint-config-next:
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
        'public/sw.js',
        'public/workbox-*.js',
    ]),
])

export default eslintConfig
