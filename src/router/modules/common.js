export const commonList = [
  {
    path: '/',
    name: 'Home',
    // component: () => import('@/views/home/home.vue'),
    redirect: { name: 'ksHome' }
  },
  {
    path: '/maintenance',
    name: 'maintenance',
    component: () => import('@/views/maintenance/index.vue'),
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/404/index.vue')
  },
  {
    path: '/:catchAll(.*)', // 不识别的path自动匹配404
    redirect: '/404'
  }
]

export default commonList
