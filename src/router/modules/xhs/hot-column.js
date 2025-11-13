export const agreementList = [
  {
    path: '/xhs/hotColumn',
    name: 'xhsHotColumn',
    component: () =>
      import(/* webpackChunkName: "xhs-hot-column" */ '@/views/xhs/hot-column/index.vue'),
    meta: {
      requireLogin: false,
      indexPage: true
    }
  },
  {
    path: '/xhs/hotColumn/:banner_id(.+).html',
    name: 'hotColumnDetail',
    component: () =>
      import(/* webpackChunkName: "xhs-hot-column-detail" */ '@/views/xhs/hot-column/detail.vue'),
    meta: {
      requireLogin: true,
      indexPage: true
    }
  }
]
export default agreementList
