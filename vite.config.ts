import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'

import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { codeInspectorPlugin } from 'code-inspector-plugin'
import postcssPresetEnv from 'postcss-preset-env'
import { visualizer } from 'rollup-plugin-visualizer'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import babel from 'vite-plugin-babel'
import Inspect from 'vite-plugin-inspect'

import { loadEnv as myLoadEnv } from './build/loadEnv.js'
import postcssPluginCdnResolve from './plugins/postcss-plugin-cdn-resolve'
import rollupPluginCdnResolve from './plugins/rollup-plugin-cdn-resolve'

// import { OSSPlugin } from './build/ossPlugin'

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  const defineList = myLoadEnv(mode)
  const srcPath = fileURLToPath(new URL('./src', import.meta.url))

  return {
    base: '/pc',
    define: {
      'process.env': defineList
    },
    server: {
      open: true,
      port: 5177
      // proxy: {
      //   // 代理配置
      //   '/api': {
      //     target: 'https://cx-clip-tool-stage.cds8.cn', // 后端服务实际地址
      //     changeOrigin: true // 必须设置为true
      //     // rewrite: (path) => path.replace(/^\/api/, '') // 重写API请求，去掉/api前缀
      //   }
      // }
    },
    plugins: [
      ...analyzePlugins(),
      codeInspectorPlugin({
        bundler: 'vite'
      }),
      Inspect(),
      // vitePluginVueSFCBabel(),
      babel(),
      vue({
        template: {
          compilerOptions: {
            expressionPlugins: [
              ['pipelineOperator', { proposal: 'minimal' }],
              'partialApplication',
              'doExpressions'
            ]
          }
        },
        script: {
          babelParserPlugins: [
            ['pipelineOperator', { proposal: 'minimal' }],
            'partialApplication',
            'doExpressions'
          ]
        }
      }),
      vueJsx(),
      AutoImport({
        imports: ['vue', 'vue-router', '@vueuse/core'],
        resolvers: [
          ElementPlusResolver(),
          IconsResolver({
            prefix: 'Icon'
          })
        ],
        dirs: ['./plugins'],
        eslintrc: {
          enabled: true
        }
      }),
      Components({
        resolvers: [
          ElementPlusResolver({
            importStyle: 'sass'
          }),
          IconsResolver({
            enabledCollections: ['ep']
          })
        ]
      }),
      Icons({
        autoInstall: true
      }),
      UnoCSS(),
      rollupPluginCdnResolve({
        baseUrl: 'https://cdn-static.chanmama.com/sub-module/static-file'
      })
    ],
    resolve: {
      alias: [
        // {
        //   find: /^~?@cdn\?(\d)(\d)(\d+)/,
        //   customResolver: (...rest) => {
        //     console.log(rest)
        //     return 'https://cdn-static.chanmama.com/sub-module/static-file/$1/$2/$3'
        //   }
        //   // replacement: 'https://cdn-static.chanmama.com/sub-module/static-file/$1/$2/$3'
        // },
        {
          find: '@',
          replacement: fileURLToPath(new URL('./src', import.meta.url))
        }
      ]
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "${path.resolve(srcPath, 'style/element/element-variables.scss')}" as *;`,
          sassOptions: {
            javascriptEnabled: false
          }
        }
      },
      postcss: {
        plugins: [
          postcssPluginCdnResolve({
            baseUrl: 'https://cdn-static.chanmama.com/sub-module/static-file',
            debug: false
          }),
          postcssPresetEnv({
            browsers: ['Chrome >= 49', ' Android >= 56', 'ios_saf >= 10', 'safari >= 10']
          })
        ]
      }
    },
    build: {
      target: 'es2015',
      minify: 'ESBuild',
      rollupOptions: {
        output: {
          manualChunks: {
            echarts: ['echarts/core'],
            'echarts-charts': ['echarts/charts'],
            'echarts-components': ['echarts/components'],
            'vue-vendor': ['vue', 'vue-router', 'pinia'],
            'element-plus': ['element-plus']
          }
        }
      }
    },
    optimizeDeps: {
      include: ['echarts/core', 'echarts/charts', 'echarts/components', 'echarts/renderers']
    }
  }
})

function analyzePlugins() {
  const analyzeBundle = !!process.env.ANALYZE_MODE
  console.log(`当前${analyzeBundle ? '' : '不'}是bundle分析模式`)
  if (analyzeBundle) {
    return [
      visualizer({
        open: !!process.env.ANALYZE_MODE
      })
    ]
  }
  return []
}
