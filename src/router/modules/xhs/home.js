export const agreementList = [
  {
    path: '/xhs/home',
    name: 'xhsHome',
    component: () => import(/* webpackChunkName: "xhs-home" */ '@/views/xhs/home/index.vue'),
    meta: {
      requireLogin: false,
      indexPage: true
    }
  },
  {
    path: '/xhs/rank',
    name: 'xhsRank',
    component: () => import(/* webpackChunkName: "xhs-rank" */ '@/views/xhs/rank/index.vue'),
    meta: {
      requireLogin: false,
      indexPage: true
    }
  },
  {
    path: '/xhs/library',
    name: 'xhsLibrary',
    component: () => import(/* webpackChunkName: "xhs-library" */ '@/views/xhs/library/index.vue'),
    meta: {
      requireLogin: false,
      indexPage: true
    }
  },
  {
    path: '/xhs/detail/:id',
    name: 'xhsGoodsDetail',
    component: () =>
      import(/* webpackChunkName: "xhs-goods-detail" */ '@/views/xhs/goods/detail.vue'),
    meta: {
      requireLogin: true,
      indexPage: true
    }
  }
]
export default agreementList
