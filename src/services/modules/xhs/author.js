import request from '@/services/axios'

export function getAuthorRank(data) {
  return request(
    'gms/author/rank',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 6, version: 'api', platformCode: 'xiaohongshu' }
  )
}

export function authorCategory(data) {
  return request(
    'gms/author/category',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { serviceType: 6, version: 'api', platformCode: 'xiaohongshu' }
  )
}
