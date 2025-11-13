export const agreementList = [
  // {
  //   path: '/xhs/manage',
  //   name: 'xhsManage',
  //   component: () =>
  //     import(/* webpackChunkName: "xhs-manage" */ '@/views/xhs/xhs-manage/index.vue'),
  //   children: [
  //     {
  //       path: 'auth',
  //       name: 'xhsAuth',
  //       component: () =>
  //         import(/* webpackChunkName: "xhs-auth" */ '@/views/xhs/xhs-manage/auth/index.vue'),
  //       children: [],
  //       meta: {
  //         requireLogin: false,
  //         indexPage: true
  //       }
  //     }
  //   ],
  //   meta: {
  //     requireLogin: false,
  //     indexPage: true
  //   }
  // },
  {
    path: '/xhs/manage/auth',
    name: 'xhsAuth',
    component: () =>
      import(/* webpackChunkName: "xhs-manage-auth" */ '@/views/xhs/xhs-manage/auth/index.vue'),
    meta: {
      requireLogin: true,
      indexPage: true
    }
  },
  {
    path: '/xhs/manage/earnings',
    name: 'xhsManageEarnings',
    component: () =>
      import(
        /* webpackChunkName: "xhs-manage-earnings" */ '@/views/xhs/xhs-manage/earnings/index.vue'
      ),
    meta: {
      requireLogin: true,
      indexPage: true
    }
  },
  {
    path: '/xhs/manage/earnings/detail',
    name: 'team-board-detail',
    component: () =>
      import(
        /* webpackChunkName: "team-board-detail" */ '@/views/xhs/xhs-manage/earnings/team-board-detail.vue'
      ),
    meta: {
      requireLogin: true,
      indexPage: true
    }
  }
]
export default agreementList
