import match from 'babel-plugin-proposal-pattern-matching/match'
import Cookies from 'js-cookie'

import { getEnv } from '@/utils/env'

/* eslint-disable  @typescript-eslint/no-unused-vars */
function getOption() {
  let ENV = getEnv()
  return match(ENV)(
    (v = 'dev') => ({}),
    (v = 'test') => ({ domain: '.cds8.cn' }),
    (v = 'stage') => ({ domain: '.cds8.cn' }),
    (v = 'prod') => ({ domain: '.chanmama.com' }),
    _ => ({ domain: '.chanmama.com' })
  )
}
/* eslint-enable  @typescript-eslint/no-unused-vars */
export function sc(k, v) {
  Cookies.set(k, v, { ...getOption() })
}

export function gc(k) {
  return Cookies.get(k, { ...getOption() })
}

export function sls(k, v) {
  localStorage.setItem(k, JSON.stringify(v))
}

export function sss(k, v) {
  sessionStorage.setItem(k, JSON.stringify(v))
}

export function rls(k) {
  localStorage.removeItem(k)
}

export function gls(k) {
  let item = localStorage.getItem(k)
  if (!item) {
    return null
  }
  return JSON.parse(item)
}

export function gss(k) {
  let item = sessionStorage.getItem(k)
  if (!item) {
    return null
  }
  return JSON.parse(item)
}
export function esls(k, v, t = 3600) {
  let tiem = new Date().getTime() + t * 1000
  localStorage.setItem(k, JSON.stringify([v, tiem]))
}

export function egls(k) {
  let time = new Date().getTime()
  let item = localStorage.getItem(k)
  if (!item) {
    return null
  }
  let [v, t] = JSON.parse(item)
  if (time > t) {
    rls(k)
    return null
  } else {
    return v
  }
}

export const myLocalStorage = {
  set(namespace = 'visitPlanList', key, data, time) {
    const storage = JSON.parse(localStorage.getItem(namespace)) || {}
    storage[key] = {
      data,
      createTime: Date.now(),
      lifeTime: time || 1000 * 60 * 60 * 24 * 7 // 默认设置过期时间：7天
    }
    localStorage.setItem(namespace, JSON.stringify(storage))
  },
  get(namespace = 'visitPlanList', key) {
    const storage = JSON.parse(localStorage.getItem(namespace)) || {}
    if (!storage[key]) return
    const { data, createTime, lifeTime } = storage[key]
    // 当前时间 - 存入时间 > 过期时间
    if (Date.now() - createTime > lifeTime) {
      delete storage[key]
      localStorage.setItem(namespace, JSON.stringify(storage))
      return null
    } else {
      return data
    }
  },
  delete(namespace = 'visitPlanList', key) {
    const storage = JSON.parse(localStorage.getItem(namespace)) || {}
    if (!storage[key]) return
    delete storage[key]
    localStorage.setItem(namespace, JSON.stringify(storage))
  }
}
