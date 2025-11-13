import request from '@/services/axios'
import { timeStamp } from '@/utils/tools'

export function area(data) {
  return request('common/area', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

/*
  渠道投放上报
 */
export function ad_channelRecord(data) {
  return request('ad_channel/record', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 获取用户角色信息
export function getCkUserInfo(data) {
  return request('supercontrol/user/getInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 获取用户聚合信息
export function getCkUserComplexInfo(data, commonCheck = false) {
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
      commonCheck
    }
  )
}

// 获取用户配置信息
export function getUserConfig(data, commonCheck = false) {
  return request(
    '/user/custom-config/get',
    {
      method: 'POST',
      data: {
        ...data
      }
    },
    { commonCheck, serviceType: 4 }
  )
}

// 设置用户配置信息
export function setUserConfig(data) {
  return request('clip/user/custom-config/set', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 蝉管家公告列表
export function getNoticeList(data) {
  return request('supercontrol/bulletin/getList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 提交用户反馈
export function postUserFeedback(data) {
  return request('supercontrol/common/feedback', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 授权抖音号即将过期提醒
export function checkExpiredOauth(data) {
  return request('supercontrol/buyin-oauth/check-v2', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 新手引导 - 进度
export function getGuideList(data) {
  return request('supercontrol/user/guide', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 根据名称-完成新手任务
export function finishGuide(data) {
  return request('supercontrol/user/guide', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 永久关闭新手任务
export function closeGuide(data) {
  return request('supercontrol/user/closeGuide', {
    method: 'POST',
    data: {
      ...data
    }
  })
}

// 新手引导-获取正在直播中、下播的room_id
export function getRoomInfo(data) {
  return request('supercontrol/user/roomInfo', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 常驻信息-获取信息列表
export function getMsgList(data) {
  return request('supercontrol/msg/getMsgList', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 常驻信息-更新信息记录已读状态
export function updateMsgReadStatus(data) {
  return request('supercontrol/msg/updMsgReadStatus', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function productCategoryList(data) {
  return request('gms/product/categories', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

export function searchFuzzyCategory(data) {
  return request('common/category/fuzzyCategory', {
    method: 'GET',
    params: {
      ...data
    }
  })
}
