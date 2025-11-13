export const agreementList = [
  {
    path: '/ks/manage',
    name: 'ksManage',
    component: () =>
      import(/* webpackChunkName: "ks-manage" */ '@/views/kuaishou/ks-manage/index.vue'),
    children: [
      {
        path: 'auth',
        name: 'ksAuth',
        component: () =>
          import(/* webpackChunkName: "ks-auth" */ '@/views/kuaishou/ks-manage/auth/index.vue'),
        children: [],
        meta: {
          requireLogin: false,
          indexPage: true
        }
      }
    ],
    meta: {
      requireLogin: false,
      indexPage: true
    }
  }
]
export default agreementList
