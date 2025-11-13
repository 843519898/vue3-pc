import { dissoc } from 'ramda'

import { gotoLogin } from '@/common/login'
import ajaxInit from '@/router/ajax-init'
import { getAbsolutePath } from '@/router/index'
import { useUserStore, getUserInfo } from '@/stores/user'
import { gls } from '@/utils/storage'
import { isMobile } from '@/utils/tools'
export async function pageInit(to, next) {
  const userStore = useUserStore()
  const replace = setToken(to)
  /*重置路由去除页面token参数*/
  if (replace) {
    next({
      replace: true,
      ...replace
    })
    return
  }

  /*判断是否完成首次初始化*/
  if (!userStore.ajaxInit) {
    await ajaxInit()
  }

  // const token = gls('token')
  // if (token && userStore.token !== token) {
  //   window.location.reload()
  //   return false
  // }

  const redirectH5PageName = to.meta?.redirectH5PageName
  if (redirectH5PageName && to.name !== redirectH5PageName && isMobile()) {
    next({
      name: redirectH5PageName,
      query: to?.query
    })
    console.log('redirectH5PageName', redirectH5PageName)
    return false
  }

  if (!userStore?.token) {
    /*访问的页面需要登录*/
    if (to?.meta?.requireLogin) {
      /*返回首页*/
      // store.dispatch('route/loadingBefore', false)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const callBackUrl = getAbsolutePath(to)
      // const callBackUrl = location.href
      try {
        gotoLogin({ callBackUrl })
      } catch (e) {
        console.log(e)
      }
      return false
    }
  }
  next()
}

function setToken(to) {
  const { query, name, params } = to
  const token = query?.['cx-token']
  if (token) {
    useUserStore().updateToken(token)
    return {
      name,
      params,
      query: dissoc('cx-token', query)
    }
  }
  return false
}
