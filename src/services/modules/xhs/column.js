import request from '@/services/axios'

/*
  栏目列表
*/
export function getBannerPage(data) {
  return request(
    'banner/bannerPage',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 0,
      version: 'v1',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  品牌商品列表es
 */
export function goodsPageByBanner(data) {
  return request(
    'home/goods-page-by-banner',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'api',
      platformCode: 'xiaohongshu',
      serviceType: 6
    }
  )
}

/*
  品牌商品列表es
 */
export function goodsPageByBannerExport(data) {
  return request(
    'home/goods-page-by-banner/export',
    {
      method: 'GET',
      params: {
        ...data
      },
      responseType: 'arraybuffer'
    },
    {
      commonCheck: false,
      version: 'api',
      platformCode: 'xiaohongshu',
      serviceType: 6
    }
  )
}

/*
  获取类别详情
 */
export function getBannerInfo(data) {
  return request(
    'xhs/banner/info',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v1',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  品牌商品列表es
 */
export function getNewindexXhs(data) {
  return request(
    'home/newindexXhs',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v1',
      platformCode: 'xiaohongshu'
    }
  )
}
