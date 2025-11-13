import request from '@/services/axios'

export function productXhsCategoryList(data) {
  return request(
    'gms/product/categories',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 6, version: 'api', platformCode: 'xiaohongshu' }
  )
}

/*
  快手选品库
*/
export function getGoodsPage(data) {
  return request(
    'gms/product/getGoodsPage',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  店铺详情
*/
export function getShopDetail(data) {
  return request(
    'gms/shop/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  商品榜单
*/
export function getGoodsRank(data) {
  return request(
    'gms/product/rank',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
/*
  商品详情
*/
export function getGoodsDetail(data) {
  return request(
    'gms/product/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
/*
  商品sku
*/
export function getGoodsDetailSku(data) {
  return request(
    'gms/product/sku',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  商品echart则线图数据
*/
export function getGoodsOverview(data) {
  return request(
    'gms/product/overview',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  商品物流信息
*/
export function getGoodsDesc(data) {
  return request(
    'gms/product/desc',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
/*
  复制链接
 */
export function copyLink(data) {
  return request(
    'gms/product/shelves/copyLink',
    {
      method: 'POST',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
