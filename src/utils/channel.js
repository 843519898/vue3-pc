import dayjs from 'dayjs'

import { gls, sls } from '@/utils/storage'
export const SEARCH_CHANNEL_ID = '10045'
export const CMM_CHANNEL_ID = '10047'
export const saveChannelId = query => {
  const referrer = document.referrer
  console.log(referrer, 'referrer', isCmmReferrer(), isSearchReferrer())
  if (query.channel_id) {
    sls('channel_id', {
      value: query.channel_id,
      period: getTodayLastStamp()
    })
  } else if (isCmmReferrer()) {
    sls('channel_id', {
      value: CMM_CHANNEL_ID,
      period: getTodayLastStamp()
    })
  } else if (isSearchReferrer()) {
    sls('channel_id', {
      value: SEARCH_CHANNEL_ID,
      period: getTodayLastStamp()
    })
  }
  console.log('channelId有效期：', dayjs(getTodayLastStamp()).format('YYYY-MM-DD HH:mm:ss'))
}
const isCmmReferrer = () => {
  const CMMAddress = [
    'https://sv-test.cds8.cn',
    'https://sv-stage.cds8.cn',
    'https://www.chanmama.com'
  ]
  let isCmm = false
  CMMAddress.forEach(item => {
    if (document.referrer.includes(item)) {
      isCmm = true
    }
  })
  return isCmm
}
const isSearchReferrer = () => {
  let isSearch = false
  const searchAddress = [
    'https://www.baidu.com',
    'https://www.so.com',
    'https://quark.sm.cn',
    'https://www.google.com',
    'https://www.sogou.com',
    'https://www.toutiao.com',
    'https://www.bing.com',
    'https://cn.bing.com',
    'https://www.quark.cn'
  ]
  searchAddress.forEach(item => {
    if (document.referrer.includes(item)) {
      isSearch = true
    }
  })
  return isSearch
}
export const getChannelId = () => {
  try {
    let data = gls('channel_id')
    if (data && data.period > Date.now()) {
      return data.value
    } else {
      return undefined
    }
  } catch (e) {
    console.log('Failed to get data from storage: ', e)
    return undefined
  }
}
const getTodayLastStamp = () => {
  let now = new Date()
  let endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
  return endOfDay.getTime()
}
