import { afterEach } from '@/router/after-each'
import { beforeEach } from '@/router/before-each'
import { commonList } from '@/router/modules/common'

import '@/style/nprogress.scss'
import NProgress from 'nprogress'
import { chain, mergeDeepRight } from 'ramda'
import parse from 'url-parse'
import { createRouter, createWebHistory } from 'vue-router'

import ksHome from '@/router/modules/kuaishou/home.js'
import mineManage from '@/router/modules/kuaishou/mine-manage.js'

import xhsHome from '@/router/modules/xhs/home.js'
import xhsMineManage from '@/router/modules/xhs/mine-manage.js'
import xhsHotColumn from '@/router/modules/xhs/hot-column.js'

NProgress.configure({
  easing: 'ease', // 动画方式
  speed: 500, // 递增进度条的速度
  showSpinner: false, // 是否显示加载ico
  trickleSpeed: 200, // 自动递增间隔
  minimum: 0.3 // 初始化时的最小百分比
})

// 使用 import.meta.glob 批量导入路由
// const routeFiles = import.meta.glob('./modules/**/*.js')

// const routes2 = Object.values(routeFiles).map((route) => {
//   return route().then((module) => module.default)
// })
// Promise.all(routes2).then((res) => {
//   console.log(res)
// })

const defaultRoute = {
  meta: {
    // 是否需要登录
    requireLogin: false,
    // 是否为登录页
    isLoginPage: false,
    // 是否不展示弹窗
    notShowDialog: false,
    // seo相关信息
    seoInfo: {
      title: '蝉妈妈本地生活数据-抖音本地生活数据分析服务平台',
      //TODO
      description:
        '蝉妈妈本地生活数据是一款垂直于抖音本地生活赛道的数据分析平台，提供抖音生活服务门店、直播、短视频、图文、爆款商品、优质达人等抖音生态数据，利用数据赋能提升本地生活生态角色的成长',
      keywords: '抖音本地生活数据分析服务平台'
    }
  }
}

function addDefaultMeta(routes) {
  return routes.map(route => {
    const newRoute = mergeDeepRight(defaultRoute, route)
    if (newRoute.children) {
      newRoute.children = addDefaultMeta(newRoute.children)
    }
    return newRoute
  })
}

export const routes = addDefaultMeta([
  ...commonList,
  ...ksHome,
  ...xhsHome,
  ...mineManage,
  ...xhsMineManage,
  ...xhsHotColumn
])

const router = createRouter({
  history: createWebHistory('/pc'),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // 如果存在 savedPosition（例如用户使用浏览器的前进/后退按钮）
    if (savedPosition) {
      return savedPosition
    }
    // 否则滚动到顶部
    return { top: 0 }
  }
})

export function openWindow(obj) {
  const routeData = router.resolve(obj)
  window.open(routeData.href, '_blank')
}

export function getAbsolutePath(obj) {
  const { href } = router.resolve(obj)
  const { origin } = parse(window.location.href, true)
  return `${origin}${href}`
}

router.beforeEach(beforeEach)
router.afterEach(afterEach)

export default router

export function extractNames(routes) {
  return chain(route => {
    if (route.children) {
      return [route.name, ...extractNames(route.children)]
    }
    return route.name
  }, routes)
}
