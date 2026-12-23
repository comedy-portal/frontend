import { defineConfig, globalIgnores } from 'eslint/config'

import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'

// Elements that stand inside a sentence, where a lost space glues two words together
const INLINE_ELEMENT = 'JSXElement[openingElement.name.name=/^(a|b|em|i|strong|\\w*Link)$/]'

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
            // JSX drops a line break next to an element together with the space, so a word and a link stick together
            'no-restricted-syntax': [
                'error',
                {
                    selector: `JSXText[value=/[^\\s«(][ \\t]*\\n\\s*$/] + ${INLINE_ELEMENT}`,
                    message: "Add {' '} at the end of the line before this element, JSX drops the space.",
                },
                {
                    selector: `${INLINE_ELEMENT} + JSXText[value=/^[ \\t]*\\n[ \\t\\n]*[^\\s.,;:!?)»]/]`,
                    message: "Add {' '} after the element before this text, JSX drops the space.",
                },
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
