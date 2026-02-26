import type { Preset, Rule, SourceCodeTransformer } from 'unocss'
import {
    defineConfig,
    presetAttributify,
    presetIcons,
    presetUno,
    transformerDirectives,
    transformerVariantGroup
} from 'unocss'
import presetWeapp from 'unocss-preset-weapp'
import { transformerClass } from 'unocss-preset-weapp/transformer'
import { presetApplet, presetRemRpx, transformerAttributify } from 'unocss-applet'

const isMp = process.env?.UNI_PLATFORM?.startsWith('mp') ?? false
const transformers: SourceCodeTransformer[] = []
const presets: Preset[] = []

if (isMp) {
    presets.push(presetApplet(), presetRemRpx(), presetWeapp())
    transformers.push(
        transformerClass(),
        transformerAttributify({ ignoreAttributes: ['block', 'fixed'], prefixedOnly: true, prefix: 'uni-unocss' })
    )
} else {
    presets.push(presetUno(), presetAttributify(), presetRemRpx({ mode: 'rpx2rem' }))
    transformers.push(transformerAttributify({ prefixedOnly: true, prefix: 'uni-unocss' }))
}

const sizeMapping: Record<string, string> = {
    fs: 'font-size'
}

function getSizeRules(Mapping: Record<string, string>): Rule<{}>[] {
    return Object.keys(Mapping).map((key) => {
        const value = Mapping[key]
        return [new RegExp(`^${key}-(\\d+)$`), ([, d]) => ({ [value]: `${d}rpx` })]
    })
}

export default defineConfig({
    presets: [
        presetIcons({
            scale: 1.2,
            warn: true,
            extraProperties: {
                display: 'inline-block',
                'vertical-align': 'middle'
            }
        }),
        ...presets
    ],
    shortcuts: [
        {
            'screen-full': 'w-screen h-screen',
            'flex-center': 'flex justify-center items-center',
            'flex-col-center': 'flex-center flex-col'
        }
    ],
    transformers: [transformerDirectives(), transformerVariantGroup(), ...transformers],
    theme: {
        preflightRoot: isMp ? ['page,::before,::after'] : undefined
    },
    rules: [
        [
            'p-safe',
            {
                padding:
                    'env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'
            }
        ],
        ['pt-safe', { 'padding-top': 'env(safe-area-inset-top)' }],
        ['pb-safe', { 'padding-bottom': 'env(safe-area-inset-bottom)' }],
        ...getSizeRules(sizeMapping)
    ]
})
