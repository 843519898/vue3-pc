import 'virtual:uno.css'
import { createApp } from 'vue'

import '@/style/ui.scss'
import '@/style/utils.scss'
import 'element-plus/theme-chalk/el-message-box.css'; // messageBox的样式
import 'element-plus/theme-chalk/el-message.css'
import 'element-plus/theme-chalk/el-overlay.css'

import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn.mjs'
import 'large-small-dynamic-viewport-units-polyfill'
import VueLazyload from 'vue-lazyload'
import VueQrcode from 'vue-qrcode'

import CxLoading from '@/components/common/cx-loading.vue'
import NoDataCom from '@/components/common/no-data-com.vue'
import router from '@/router'

import '@/common/maintence'
import App from './App.vue'
import store from './stores/index'
const app = createApp(App)
// 只全局配置 Element Plus 的语言
app.component('ElConfigProvider', ElConfigProvider)
app.provide('LOCALE', zhCn)

app.use(VueLazyload, {
  preLoad: 1.3,
  attempt: 1,
  loading: new URL('./assets/common/img-loading.gif', import.meta.url).href,
  error: new URL('./assets/common/loading-err.gif', import.meta.url).href
})

app.use(store)
app.use(router)
app.component('NoDataCom', NoDataCom)
app.component('CxLoading', CxLoading)
app.component('VueQrcode', VueQrcode)
app.mount('#app')
document.documentElement.setAttribute('theme', 'light')
