import request from '@/services/axios'

export function getKsShopDetail(data) {
  return request(
    'gms/shop/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 6, version: 'api' }
  )
}

export function getKsShopBestGoods(data) {
  return request(
    'gms/shop/bestSellers',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 6, version: 'api' }
  )
}
