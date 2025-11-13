import request from '@/services/axios'

/*
  获取小红书号列表
*/
export function getKuaishouAuth(data) {
  return request(
    'ams/auth/list',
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
  获取快手授权链接
*/
export function getKuaishouCode(data) {
  return request(
    'ams/auth',
    {
      method: 'Post',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  轮训快手号列表
*/
export function getKuaishouAuthCheck(data) {
  return request(
    'ams/auth',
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
  添加货架
*/
export function addShelvesProduct(data) {
  return request(
    'gms/product/shelves/add',
    {
      method: 'Post',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
// 小红书加入选品
export function addProductToSelection(data) {
  return request(
    'gms/product/shelves/selection',
    {
      method: 'Post',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  删除快手号
*/
export function delXhsAuth(data) {
  return request(
    `ams/auth/${data.author_id}`,
    {
      method: 'DELETE',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}

/*
  推广位列表
*/
export function getKuaishouPidlist(data) {
  return request(
    'cps/pid/list',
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
  创建推广链接
*/
export function getXhsLink(data) {
  return request(
    'cps/link/create',
    {
      method: 'Post',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
/*
  创建推广位
*/
export function addXhsPid(data) {
  return request(
    'cps/pid/create',
    {
      method: 'Post',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
/*
  更新推广位
*/
export function editXhsPid(data) {
  return request(
    'cps/pid/update',
    {
      method: 'Post',
      data
    },
    {
      serviceType: 6,
      version: 'api',
      platformCode: 'xiaohongshu'
    }
  )
}
