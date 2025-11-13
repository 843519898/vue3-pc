import NProgress from 'nprogress'

import { pageInit } from '@/router/page-init'
import { saveChannelId } from '@/utils/channel'

export async function beforeEach(to, from, next) {
  NProgress.start()
  // if (to.name !== 'Maintenance' && JSON.parse(import.meta.env.VITE_MAINTENANCE_MODE)) {
  //   next({name: 'Maintenance'})
  //   return
  // }
  // store.dispatch('route/before', { to, from })
  // store.dispatch('route/loadingBefore', true)
  saveChannelId(to.query)
  await pageInit(to, next)
}
