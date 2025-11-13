import request from '@/services/axios'

export function homeDataNumbers(data) {
  return request('v1/home/dataNumbers', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
   获取近1小时的出单达人、出单商品、出单数、出单GMV
 */
export function getRecentStats(params) {
  return request('home/recentStats', {
    method: 'GET',
    params
  })
}

// 商品事件上报
export function report(data) {
  return request('v1/report', {
    method: 'POST',
    data
  })
}

// 可换高佣数量查询

export function totalIncCommission(data) {
  return request(
    'v1/pallet/totalIncCommission',
    {
      method: 'POST',
      data
    },
    {
      commonCheck: false
    }
  )
}
/*
   获取用户公众号相关信息
 */
export function getUserWxStatus(params) {
  return request('v1/user/wx/status', {
    method: 'GET',
    params
  })
}
