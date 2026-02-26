module.exports = {
    extends: ['stylelint-config-standard'],
    plugins: ['stylelint-order', 'stylelint-scss'],
    overrides: [
        {
            files: ['**/*.scss'],
            customSyntax: 'postcss-scss'
        },
        {
            files: ['*.html', '**/*.{html,vue}'],
            customSyntax: 'postcss-html'
        }
    ],
    rules: {
        'no-descending-specificity': null,
        'scss/at-import-partial-extension': null,
        'value-no-vendor-prefix': null,
        'value-keyword-case': null,
        'import-notation': null,
        'selector-id-pattern': null,
        'selector-pseudo-element-no-unknown': [
            true,
            {
                ignorePseudoElements: ['v-deep']
            }
        ],
        'selector-pseudo-class-no-unknown': [
            true,
            {
                ignorePseudoClasses: ['deep']
            }
        ],
        'at-rule-no-unknown': [
            true,
            {
                ignoreAtRules: [
                    'function',
                    'if',
                    'else',
                    'else-if',
                    'each',
                    'include',
                    'mixin',
                    'for',
                    'forward',
                    'use',
                    'apply',
                    'extend',
                    'return',
                    'content',
                    'warn',
                    'error',
                    'debug'
                ]
            }
        ],
        'at-rule-empty-line-before': [
            'always',
            {
                except: ['blockless-after-same-name-blockless', 'first-nested'],
                ignore: ['after-comment', 'first-nested'],
                ignoreAtRules: [
                    'function',
                    'if',
                    'else',
                    'else-if',
                    'each',
                    'include',
                    'mixin',
                    'for',
                    'forward',
                    'use',
                    'apply',
                    'extend',
                    'return',
                    'content',
                    'warn',
                    'error',
                    'debug'
                ]
            }
        ],
        'unit-no-unknown': [true, { ignoreUnits: ['rpx'] }],
        'selector-type-no-unknown': [true, { ignoreTypes: ['page', 'radio', 'checkbox'] }],
        'order/properties-order': [
            'position',
            'top',
            'right',
            'bottom',
            'left',
            'z-index',
            'display',
            'flex-direction',
            'justify-content',
            'align-items',
            'flex-shrink',
            'float',
            'clear',
            'overflow',
            'overflow-x',
            'overflow-y',
            'width',
            'min-width',
            'max-width',
            'height',
            'min-height',
            'max-height',
            'padding',
            'padding-top',
            'padding-right',
            'padding-bottom',
            'padding-left',
            'margin',
            'margin-top',
            'margin-right',
            'margin-bottom',
            'margin-left',
            'font-size',
            'font-family',
            'text-align',
            'text-justify',
            'text-indent',
            'text-overflow',
            'text-decoration',
            'white-space',
            'color',
            'background',
            'background-position',
            'background-repeat',
            'background-size',
            'background-color',
            'background-clip',
            'border',
            'border-style',
            'border-width',
            'border-color',
            'border-top-style',
            'border-top-width',
            'border-top-color',
            'border-right-style',
            'border-right-width',
            'border-right-color',
            'border-bottom-style',
            'border-bottom-width',
            'border-bottom-color',
            'border-left-style',
            'border-left-width',
            'border-left-color',
            'border-radius',
            'opacity',
            'filter',
            'list-style',
            'outline',
            'visibility',
            'box-shadow',
            'text-shadow',
            'resize',
            'transition',
            'content'
        ]
    }
}
