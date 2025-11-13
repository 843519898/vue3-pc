import { getTempRedirectTokenAPI, signout } from '@/services/modules/user.js'
import { useUserStore } from '@/stores/user'
import { rls, sls } from '@/utils/storage.js'
import { getCxPcUrl } from '@/utils/tools.js'

let keyName = 'login-callback-url'

export function gotoLogin({ isCallBack = true, callBackUrl = null } = {}) {
  let href = location.href
  if (callBackUrl) {
    href = callBackUrl
  }
  if (isCallBack) {
    sls(keyName, href)
  } else {
    rls(keyName)
  }
  window.location.href = `${getCxPcUrl()}/login/index?callbackUrl=${href}`
}

export async function exitLogin() {
  await signout({}, { commonCheck: false })
  useUserStore().logout()
  nextTick(() => {
    window.location.reload()
  })
}

/**
 * 获取临时跳转凭证
 *
 * @function getTempRedirectToken
 * @returns {Promise<string>} 返回一个Promise，解析后的值是临时跳转凭证
 */
export async function getTempRedirectToken() {
  const userStore = useUserStore()
  const token = userStore.token
  if (!token) {
    return ''
  } else {
    try {
      const {
        data: { data, errCode, errMsg }
      } = await getTempRedirectTokenAPI()
      if (errCode !== 0) {
        ElMessage.error(errMsg)
        return ''
      } else {
        return data
      }
    } catch (e) {
      console.log(e)
      return ''
    }
  }
}
