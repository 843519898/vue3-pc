/* eslint-disable @typescript-eslint/no-unused-vars */
import match from 'babel-plugin-proposal-pattern-matching/match'

const ENV = import.meta.env.VITE_API_MODE

/*获取蝉妈妈地址*/
export function getCMMHomeHref() {
  return match(ENV)(
    (v = 'dev') => 'https://sv-test.cds8.cn',
    (v = 'test') => 'https://sv-test.cds8.cn',
    (v = 'stage') => 'https://sv-stage.cds8.cn',
    (v = 'prod') => 'https://www.chanmama.com',
    _ => ''
  )
}

/*获取蝉妈妈H5地址*/
export function getCMMHomeH5Href() {
  return match(ENV)(
    (v = 'dev') => 'https://sv-test-m.cds8.cn/',
    (v = 'test') => 'https://sv-test-m.cds8.cn/',
    (v = 'stage') => 'https://sv-stage-m.cds8.cn/',
    (v = 'prod') => 'https://m.chanmama.com/',
    _ => ''
  )
}

/*获取小红书地址*/
export function getXHSHomeHref() {
  return match(ENV)(
    (v = 'dev') => 'https://cmm-xhs-test.cds8.cn',
    (v = 'test') => 'https://cmm-xhs-test.cds8.cn',
    (v = 'stage') => 'https://cmm-xhs-stage.cds8.cn',
    (v = 'prod') => 'https://www.chanxiaohong.com'
  )
}

/*获取蝉管家地址*/
export function getCKSHomeHref() {
  return match(ENV)(
    (v = 'dev') => 'https://changkong-test.cds8.cn',
    (v = 'test') => 'https://changkong-test.cds8.cn',
    (v = 'stage') => 'https://changkong-stage.cds8.cn',
    (v = 'prod') =>
      window.location.host.includes('chanmama.com')
        ? 'https://ck.chanmama.com'
        : 'https://www.changuanjia.com'
  )
}

/*获取精选地址*/
export function getJXSHomeHref() {
  return match(ENV)(
    (v = 'dev') => 'https://cmm-jingxuan-test.cds8.cn',
    (v = 'test') => 'https://cmm-jingxuan-test.cds8.cn',
    (v = 'stage') => 'https://cmm-jingxuan-stage.cds8.cn',
    (v = 'prod') => 'https://jx.chanmama.com'
  )
}

// 运营圈地址
export function getCdsHomeHref() {
  return match(ENV)(
    (v = 'dev') => 'https://inc-cds-test.cds8.cn',
    (v = 'test') => 'https://inc-cds-test.cds8.cn',
    (v = 'stage') => 'https://inc-cds-stage.cds8.cn',
    (v = 'prod') => 'https://www.chandashi.com'
  )
}
// 切片地址
export function getQiepianHref() {
  return match(ENV)(
    (v = 'dev') => 'https://cx-qiepian-test.cds8.cn',
    (v = 'test') => 'https://cx-qiepian-test.cds8.cn',
    (v = 'stage') => 'https://cx-qiepian-stage.cds8.cn',
    (v = 'prod') => 'https://qiepian.chanxuan.com'
  )
}
// 切片-KOL管理后台地址
export function getQiepianKOLHref() {
  return `${getQiepianHref()}/service`
}
//蝉剪前端地址
export function getChanJianHref() {
  return match(ENV)(
    (v = 'dev') => 'https://ck-clip-test.cds8.cn',
    (v = 'test') => 'https://ck-clip-test.cds8.cn',
    (v = 'stage') => 'https://ck-clip-stage.cds8.cn',
    (v = 'prod') => 'https://www.chanjian.cc'
  )
}

/*获取蝉选地址*/
export function getJXAddress() {
  return match(ENV)(
    (v = 'dev') => 'https://cmm-jingxuan-test.cds8.cn',
    (v = 'test') => 'https://cmm-jingxuan-test.cds8.cn',
    (v = 'stage') => 'https://cmm-jingxuan-stage.cds8.cn',
    (v = 'prod') => 'https://www.chanxuan.com',
    _ => ''
  )
}
