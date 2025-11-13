import request from '@/services/axios'

import config from '@/../config'

export function casAuthorize(data) {
  return request(
    'cas/authorize',
    {
      method: 'POST',
      data: {
        appid: config.appId,
        ...data
      }
    },
    { serviceType: 2, version: 'v2' }
  )
}

export function casSendcode(data) {
  return request(
    'cas/sendcode',
    {
      method: 'POST',
      data: {
        appid: config.appId,
        ...data
      }
    },
    { serviceType: 2, version: 'v2' }
  )
}

export function exchangeToken(data) {
  return request('/login/swap-token', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 微信登陆获取二维码
export function loginWechatQrcode(data) {
  return request('/login/wechat-qrcode', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 微信登陆check二维码
export function loginWechatQrcodeCheck(data) {
  return request('clip/login/check-qrcode', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function resetPassword(data) {
  return request('/user/reset-password', {
    method: 'POST',
    data: {
      ...data
    }
  })
}
