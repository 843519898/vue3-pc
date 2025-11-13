import { defineStore } from 'pinia'

import { gotoLogin } from '@/common/login.js'
import { exchangeToken } from '@/services/modules/auth.js'
import { getCkUserComplexInfo, getUserConfig } from '@/services/modules/common'
import Res from '@/services/res'
import { gls, rls, sls } from '@/utils/storage'

import config from '../../config.js'

const TOKEN = 'token'
const USERINFO = 'userInfo'
const SESSION_KEY = 'SESSION_KEY'

export const useUserStore = defineStore('user', () => {
  const token = ref(gls(TOKEN) ?? null)
  const ajaxInit = ref(false)
  const sessionKey = ref(gls(SESSION_KEY) ?? null)
  const statusConfig = ref(null)
  const updateToken = v => {
    token.value = v
    sls(TOKEN, v)
  }

  const clearToken = () => {
    token.value = null
    rls(TOKEN)
  }
  const userInfo = ref(null)
  const updateUserInfo = v => {
    if (!v.user?.avatar) {
      if (!v?.user) v.user = {}
      v.user.avatar = 'https://cdn-static.chanmama.com/images/no-image.png'
    }
    userInfo.value = v
  }

  const updateUserConfig = v => {
    statusConfig.value = v
  }

  const clearUserInfo = () => {
    sls(USERINFO, null)
    userInfo.value = null
  }

  const setSessionKey = v => {
    sessionKey.value = v
    sls(SESSION_KEY, v)
  }
  const clearSessionKey = () => {
    sessionKey.value = null
    rls(SESSION_KEY)
  }

  function logout() {
    try {
      clearToken()
      clearUserInfo()
      clearSessionKey()
      setAjaxInit(false)
    } catch (e) {
      console.log(e)
    }
  }

  function setAjaxInit(value) {
    ajaxInit.value = value
  }

  async function exchangeTokenPage(token, openid, unionid) {
    try {
      let {
        data: { data, errCode, errMsg }
      } = await exchangeToken({
        cas_token: token,
        openid,
        unionid,
        appid: config.appId
      })

      if (errCode != 0) {
        ElMessage.error(errMsg)
        return
      }

      if (!data) {
        ElMessage.error('交换登陆凭证出错啦')
        return
      }

      await updateToken(data?.token)
      await getUserInfo()
    } catch (e) {
      console.log(e)
    }
  }

  return {
    token,
    updateToken,
    clearToken,
    userInfo,
    updateUserInfo,
    clearUserInfo,
    logout,
    ajaxInit,
    setAjaxInit,
    sessionKey,
    setSessionKey,
    clearSessionKey,
    statusConfig,
    updateUserConfig,
    exchangeTokenPage
  }
})

export async function getUserInfo({ commonCheck = false, update = true } = {}) {
  const res = await getCkUserComplexInfo(null, commonCheck)
  if (Res.isSuccess(res)) {
    if (update) {
      useUserStore().updateUserInfo(res.data.data)
      // TODO
      // useUserStore().updateToken(res.data.data.token)
    }
    return res.data.data
  }
  return null
}
