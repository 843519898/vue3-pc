import { pick } from 'ramda'

import request from '@/services/axios'
import { getChannelId } from '@/utils/channel'
import { timeStamp } from '@/utils/tools'

import config from '@/../config'

export function getQrcode(data) {
  return request(
    '/user/get-qrcode',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 4 }
  )
}

export function qrcode(data) {
  return request('wechat/qrcode', {
    method: 'POST',
    data: {
      ...data,
      channel_id: getChannelId()
    }
  })
}

export function newQrcode(data) {
  return request('wechat/bind/qrcode', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function checkBind(data) {
  return request('wechat/checkBind', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function newCheckBind(data) {
  return request('wechat/bind/check', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function checkCanChangeWechat(data) {
  return request('user/bind/checkCanChangeWechat', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function getToken(data) {
  return request('access/token', {
    method: 'POST',
    data: {
      ...pick(['appId'], config),
      timeStamp: timeStamp(),
      ...data
    }
  })
}

export function getSendLoginCode(data) {
  return request('access/sendLoginCode', {
    method: 'POST',
    data: {
      ...pick(['appId'], config),
      ...data
    }
  })
}

export function registerInitPassword(data) {
  return request('user/register/initPassword', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function transferWechatInfo(data) {
  return request('user/transferWechatInfo', {
    method: 'POST',
    data: {
      ...pick(['appId'], config),
      timeStamp: timeStamp(),
      ...data
    }
  })
}

export function userInfo(data, commonCheck = true) {
  return request(
    'user/info',
    {
      method: 'GET',
      params: {
        ...data,
        timeStamp: timeStamp()
      }
    },
    {
      commonCheck,
      serviceType: 4
    }
  )
}

export function sendCode(data) {
  return request('user/sendCode', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function sendCheckRegisterCode(data) {
  return request('user/sendCheckRegisterCode', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function transferWechatInfoByCode(data) {
  return request('user/transferWechatInfoByCode', {
    method: 'POST',
    data: {
      ...pick(['appId'], config),
      ...data
    }
  })
}

export function sendCodeForResetPassword(data) {
  return request('user/sendCodeForResetPassword', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function forceResetPassword(data) {
  return request('user/forceResetPassword', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function verifyCode(data) {
  return request('user/verify/code', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function newSendCode(data) {
  return request('user/register/code', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function bindPhone(data) {
  return request('user/bindPhone', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

export function newBindPhone(data) {
  return request('user/register', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 获取临时跳转的凭证
export function getTempRedirectTokenAPI(params) {
  return request(
    'user/getJump',
    {
      method: 'GET',
      params
    },
    { serviceType: 3, commonCheck: false }
  )
}

// 验证临时跳转的凭证
export function checkJump(data) {
  return request(
    'user/checkJump',
    {
      method: 'POST',
      data
    },
    { serviceType: 3 }
  )
}

/*
  用户退出登录状态
 */
export function signout(data, commonCheck) {
  return request(
    'user/logout',
    {
      method: 'POST',
      params: {
        ...data
      }
    },
    {
      commonCheck
    }
  )
}
