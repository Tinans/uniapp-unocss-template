import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import Uni from '@dcloudio/vite-plugin-uni'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import ViteRestart from 'vite-plugin-restart'
import type { ConfigEnv, UserConfig } from 'vite'

export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
    const env = loadEnv(mode, process.cwd())

    return {
        base: env.VITE_PUBLIC_PATH,
        plugins: [
            Uni.default ? Uni.default() : Uni(),
            UnoCSS(),
            AutoImport({
                imports: ['vue', 'uni-app', 'pinia'],
                dts: 'src/typings/auto-import.d.ts'
            }),
            Components({
                dts: 'src/typings/components.d.ts'
            }),
            ViteRestart({
                restart: ['vite.config.js']
            })
        ],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src'),
                '@components': path.resolve(__dirname, 'src/components'),
                '~@/static': path.resolve(__dirname, 'src/static')
            }
        },
        server: {
            open: env.VITE_OPEN === 'true',
            port: env.VITE_PORT as unknown as number,
            hmr: true,
            proxy: {
                [env.VITE_API_PROXY_PREFIX]: {
                    target: env.VITE_API_BASE_URL,
                    changeOrigin: true,
                    rewrite: (path: string) => path.replace(new RegExp(`^${env.VITE_API_PROXY_PREFIX}`), '')
                }
            }
        },
        esbuild: {
            drop: mode === 'production' && env.VITE_DROP_DEBUGGER === 'true' ? ['debugger'] : [],
            pure: mode === 'production' && env.VITE_DROP_CONSOLE === 'true' ? ['console.log', 'console.warn'] : []
        },
        build: {
            outDir: env.VITE_OUT_DIR,
            minify: 'esbuild',
            sourcemap: env.VITE_SOURCEMAP === 'true',
            reportCompressedSize: false,
            chunkSizeWarningLimit: 2000,
            rollupOptions: {
                output: {
                    chunkFileNames: 'assets/js/[name]-[hash].js',
                    entryFileNames: 'assets/js/[name]-[hash].js',
                    assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
                }
            }
        }
    }
})
