import request from '@/services/axios'

export function getXhsShopDetail(data) {
  return request(
    'gms/shop/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 6, version: 'api', platformCode: 'xiaohongshu' }
  )
}

export function getXhsShopBestGoods(data) {
  return request(
    'gms/shop/bestSellers',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 6, version: 'api', platformCode: 'xiaohongshu' }
  )
}
