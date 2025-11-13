import { transformerVariantGroup } from 'unocss'
import { defineConfig } from 'unocss/vite'
import presetCx from 'unocss-preset-cx'

const cdnRegex = /~?@cdn\?(\w)(\w)(\w+)/g
const baseUrl = 'https://cdn-static.chanmama.com/sub-module/static-file'
export default defineConfig({
  theme: {
    colors: {
      primary: '#FF5628' //class="bg-primary"
    },
    breakpoints: {
      720: '720px',
      1200: '1200px'
    }
  },
  presets: [
    presetCx({
      presetWindOptions: {
        dark: {
          dark: 'html.dark'
        }
      }
    })
  ],
  postprocess: [
    util => {
      try {
        const rule = util.entries[0][1]
        if (cdnRegex.test(rule)) {
          util.entries[0][1] = rule.replace(cdnRegex, `${baseUrl}/$1/$2/$3`)
        }
      } catch (e) {
        console.log(e)
      }
    }
  ],
  transformers: [transformerVariantGroup()]
})
