/* eslint-disable */
import match from 'babel-plugin-proposal-pattern-matching/match'
import { getEnv } from '@/utils/env.js'

const ENV = getEnv()
export const CMMURL = match(ENV)(
  (v = 'dev') => 'https://sv-api-test.cds8.cn',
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
export const CJTOOLURL = match(ENV)(
  (v = 'dev') => 'https://cx-clip-tool-dev.cds8.cn/api',
  (v = 'test') => 'https://cx-clip-tool-dev.cds8.cn/api',
  (v = 'stage') => 'https://cx-clip-tool-stage.cds8.cn/api',
  (v = 'prod') => 'https://tool.chanjian.cc/api',
  _ => ''
)
export function getBaseUrl(serviceType = 0) {
  return match(serviceType)(
    (v = 0) => JXURL,
    (v = 1) => CKURL,
    (v = 2) => CASURL,
    (v = 3) => CMMURL,
    (v = 4) => CJTOOLURL
  )
}

function stringify(obj) {
  const pairs = []
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key]
      // 对键和值进行 URI 编码，并替换 URI 编码中的特殊字符
      const encodedKey = encodeURIComponent(key).replace(/%20/g, '+')
      const encodedValue = encodeURIComponent(value).replace(/%20/g, '+')
      pairs.push(`${encodedKey}=${encodedValue}`)
    }
  }
  return pairs.join('&')
}

export function link(reqUrl, data, version = 'v1') {
  return `${getBaseUrl()}/${version}/${reqUrl}?${stringify(data)}`
}
