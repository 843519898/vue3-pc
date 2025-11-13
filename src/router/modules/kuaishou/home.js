export const agreementList = [
  {
    path: '/ks/home',
    name: 'ksHome',
    component: () => import(/* webpackChunkName: "ks-home" */ '@/views/kuaishou/home/index.vue'),
    meta: {
      requireLogin: false,
      indexPage: true
    }
  },
  {
    path: '/ks/rank',
    name: 'ksRank',
    component: () => import(/* webpackChunkName: "ks-rank" */ '@/views/kuaishou/rank/index.vue'),
    meta: {
      requireLogin: false,
      indexPage: true
    }
  },
  {
    path: '/ks/library',
    name: 'ksLibrary',
    component: () =>
      import(/* webpackChunkName: "ks-library" */ '@/views/kuaishou/library/index.vue'),
    meta: {
      requireLogin: false,
      indexPage: true
    }
  },
  {
    path: '/ks/detail/:id',
    name: 'ksGoodsDetail',
    component: () =>
      import(/* webpackChunkName: "ks-goods-detail" */ '@/views/kuaishou/goods/detail.vue'),
    meta: {
      requireLogin: true,
      indexPage: true
    }
  }
]
export default agreementList
