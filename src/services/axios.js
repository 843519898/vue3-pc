import axios from 'axios'
import match from 'babel-plugin-proposal-pattern-matching/match'
import dayjs from 'dayjs'
import getBrowserFingerprint from 'get-browser-fingerprint'
import Qs from 'qs'
import { includes, mergeDeepRight } from 'ramda'

import { gotoLogin } from '@/common/login'
import { useUserStore } from '@/stores/user'
import { gls } from '@/utils/storage'

export let fingerprint = null
try {
  fingerprint = getBrowserFingerprint({ hardwareOnly: true })
} catch (e) {
  console.log(e)
}

const ENV = import.meta.env.MODE

/* eslint-disable  @typescript-eslint/no-unused-vars */
export const CJTOOLURL = match(ENV)(
  (v = 'dev') => 'https://cx-clip-tool-dev.cds8.cn/api',
  (v = 'test') => 'https://cx-clip-tool-dev.cds8.cn/api',
  (v = 'stage') => 'https://cx-clip-tool-stage.cds8.cn/api',
  (v = 'prod') => 'https://tool.chanjian.cc/api',
  _ => ''
)
export const CMMURL = match(ENV)(
  (v = 'dev') => 'https://sv-api-test.cds8.cn',
  (v = 'dev') => 'https://sv-api-stage.cds8.cn',
  (v = 'test') => 'https://sv-api-test.cds8.cn',
  (v = 'stage') => 'https://sv-api-stage.cds8.cn',
  (v = 'prod') => 'https://api-service.chanmama.com',
  _ => ''
)

export const JXURL = match(ENV)(
  (v = 'dev') => 'https://cmm-jx-test-api.cds8.cn',
  (v = 'test') => 'https://cmm-jx-test-api.cds8.cn',
  (v = 'stage') => 'https://cmm-jingxuan-stage-api.cds8.cn',
  (v = 'prod') => 'https://api-service.chanxuan.com',
  _ => ''
)

const CKURL = match(ENV)(
  (v = 'dev') => 'https://ck-clip-api-test.cds8.cn',
  (v = 'dev') => 'https://ck-clip-api-stage.cds8.cn',
  (v = 'test') => 'https://ck-clip-api-test.cds8.cn',
  (v = 'stage') => 'https://ck-clip-api-stage.cds8.cn',
  (v = 'prod') => 'https://api-service.chanjian.cc',
  _ => ''
)

const CASURL = match(ENV)(
  (v = 'dev') => 'https://cmm-cas-test.cds8.cn',
  (v = 'test') => 'https://cmm-cas-test.cds8.cn',
  (v = 'stage') => 'https://cmm-cas-stage.cds8.cn',
  (v = 'prod') => 'https://passport.chanmama.com',
  _ => ''
)

// 微服务接口
const MICROURL = match(ENV)(
  (v = 'dev') => 'https://cmm-jingxuan-test.cds8.cn',
  (v = 'test') => 'https://cmm-jingxuan-test.cds8.cn',
  (v = 'stage') => 'https://cmm-jingxuan-stage.cds8.cn',
  (v = 'prod') => 'https://www.chanxuan.com',
  _ => ''
)

export function getBaseUrl(serviceType = 0) {
  return match(serviceType)(
    (v = 0) => JXURL,
    (v = 1) => CKURL,
    (v = 2) => CASURL,
    (v = 3) => CMMURL,
    (v = 4) => CJTOOLURL,
    (v = 6) => MICROURL,
    _ => JXURL
  )
}

/* eslint-enable  @typescript-eslint/no-unused-vars */

export const loginErrCodeList = [40004, 40005, 40006, 40007, 42014, 40015, 40002, 40003]

const service = axios.create({
  baseURL: getBaseUrl(0),
  timeout: 60 * 1000,
  headers: {
    'x-business-code': 'jingxuan',
    'x-platform-code': 'kuaishou',
    'X-Client-Id': fingerprint,
    'x-platform-id': 10058 // 来源的标记10009表示来源pc
  },
  withCredentials: true
})

service.interceptors.request.use(
  config => {
    const option = mergeDeepRight(
      {
        commonCheck: true,
        serviceType: 0,
        version: 'v1',
        mockApi: null
      },
      config.option ?? {}
    )
    config.option = option
    const { platformCode, serviceType, mockApi, version, token } = option
    // 配置请求头
    config.headers = {
      ...config.headers,
      [serviceType === 0 || serviceType === 6 ? 'X-Authorization-Cx' : 'Authorization']:
        token ?? useUserStore().token ?? ''
    }
    platformCode && (config.headers['x-platform-code'] = platformCode) // 表示pc来源
    serviceType === 3 && (config.headers['x-platform-id'] = 10009) // 表示pc来源
    if (mockApi && ENV !== 'prod') {
      config.headers['x-mock-api'] = mockApi
    }
    config.baseURL = `${getBaseUrl(serviceType)}`
    config.url = joinUrl('/', version, config.url)
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  async response => {
    return await checkStatus(response)
  },
  error => {
    if (error.code === 'ERR_CANCELED') {
      return {
        data: { errCode: error.code, errMsg: error.message, code: error.code }
      }
    }
    const { response } = error
    if (response) {
      // showMessage(response.status);
      return Promise.reject(response.data)
    } else {
    }
  }
)

let tipsTime = 0

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function tips(response) {
  let nowTime = parseInt(dayjs().unix())
  if (nowTime - tipsTime > 5) {
    tipsTime = nowTime
  }
}

async function checkStatus(response) {
  if (response.config.option.commonCheck === false) {
    return response
  }
  const responseData = response.data
  if (response.status >= 200 && response.status < 300) {
    if (responseData) {
      if (typeof responseData.errCode === 'undefined') {
        responseData.errCode = responseData.code
      }
      if (typeof responseData.errMsg === 'undefined') {
        responseData.errMsg = responseData.message
      }
    }
    /*防爬验证*/
    if (response?.data?.errCode === 80000) {
      //TODO
      // store.dispatch('verify/setVerifyShow', true)
      return null
    }
    if (includes(responseData?.errCode, loginErrCodeList)) {
      useUserStore().logout()
      if (useUserStore().token !== gls('token')) {
        window.location.reload()
        return null
      }
      if (response?.config?.option?.commonCheck) {
        gotoLogin()
      }
      return null
    }
    return response
  }
  const error = new Error(response.statusText)
  throw error
}

export default async function (url, config, option = {}) {
  return service(url, { ...config, option })
}

export function link(reqUrl, data, version = 'v1') {
  return `${getBaseUrl()}/${version}/${reqUrl}?${Qs.stringify(data)}`
}

export function getLoginErrCodes() {
  return loginErrCodeList
}

function joinUrl(...args) {
  return args
    .map((part, i) => {
      if (i === 0) {
        return part.trim().replace(/[/]*$/g, '')
      } else {
        return part.trim().replace(/(^[/]*|[/]*$)/g, '')
      }
    })
    .filter(x => x.length)
    .join('/')
}
