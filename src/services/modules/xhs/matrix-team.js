import request from '@/services/axios'
/*
  成员管理-邀请链接信息
 */
export function invitationInfo(data) {
  return request(
    'matrix/number/invite/info',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      commonCheck: false,
      version: 'v3'
    }
  )
}

/*
    成员管理-邀请认证
   */
export function invitationVerification(data) {
  return request(
    'matrix/number/invite/verification',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function teamInfo(data) {
  return request(
    'matrix/number/team/info',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v1'
    }
  )
}

export function mumberList(data) {
  return request(
    'matrix/number/member/list',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v1'
    }
  )
}

export function matrixRoleDropdowmBox(data) {
  return request(
    'matrix/number/role/dropdownBox',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v1'
    }
  )
}

export function inviteList(data) {
  return request(
    'matrix/number/invite/list',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v3'
    }
  )
}

export function teamCreate(data) {
  return request(
    'matrix/number/team/create',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function teamUpdate(data) {
  return request(
    'matrix/number/team/update',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function teamDelete(data) {
  return request(
    'matrix/number/team/delete',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function memberUpdate(data) {
  return request(
    'matrix/number/member/update',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function memberDelete(data) {
  return request(
    'matrix/number/member/delete',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function matrixReeateManual(data) {
  return request(
    'matrix/number/member/create/manual',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function inviteResendSMS(data) {
  return request(
    'matrix/number/invite/resendSMS',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

export function inviteDelete(data) {
  return request(
    'matrix/number/invite/delete',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 蝉选网站-数据看板-抖音号授权信息
export function matrixAuthorList(data) {
  return request(
    'matrix/number/cx/author/list',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v1'
    }
  )
}

// 蝉选网站-数据看板-商品统计数据
export function matrixBoardStatistical(data) {
  return request(
    'matrix/number/cx/board/product/statistical',
    {
      method: 'POST',
      data
    },
    {
      version: 'v1'
    }
  )
}

// 蝉选网站-数据看板-趋势图
export function matrixBoardChart(data) {
  return request(
    'matrix/number/cx/board/chart',
    {
      method: 'POST',
      data
    },
    {
      version: 'v1'
    }
  )
}

// 蝉选网站-数据看板-排行榜
export function matrixBoardRanking(data) {
  return request(
    'matrix/number/cx/board/ranking',
    {
      method: 'POST',
      data
    },
    {
      version: 'v1'
    }
  )
}

// 蝉选网站-数据看板-订单明细
export function matrixBoardOrderList(data) {
  return request(
    'matrix/number/cx/board/order/list',
    {
      method: 'POST',
      data
    },
    {
      version: 'v1'
    }
  )
}

// 蝉选网站-数据看板-订单明细导出
export function matrixBoardOrderListExport(data) {
  return request('matrix/number/cx/board/order/list/export', {
    method: 'POST',
    data,
    responseType: 'blob'
  })
}

// v3-获取团队信息
export function getNewteamInfo(data, commonCheck) {
  return request(
    'matrix/number/team/info',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    { commonCheck, version: 'v3' }
  )
}

// v3-获取角色列表下拉框
export function getNewMatrixRoleDropdowmBox(data) {
  return request(
    'matrix/number/role/dropdownBox',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v3'
    }
  )
}

// 创建团队分组
export function createTeamGroup(data) {
  return request(
    'matrix/number/group/create',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 编辑团队分组
export function updateTeamGroup(data) {
  return request(
    'matrix/number/group/update',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 删除团队分组
export function deleteTeamGroup(data) {
  return request(
    'matrix/number/group/delete',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 获取团队分组详情
export function getTeamGroupDetail(data) {
  return request(
    'matrix/number/group/detail',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v3'
    }
  )
}

// v3-成员列表
export function getNewMemberList(data) {
  return request(
    'matrix/number/member/list',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v3'
    }
  )
}

// 获取岗位下拉选择
export function getJobSelectList(data) {
  return request(
    'matrix/number/post/dropdownBox',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v3'
    }
  )
}

// v3-抖音号列表
export function getDouyinAuthorList(data) {
  return request(
    'matrix/number/tiktok/list',
    {
      method: 'GET',
      params: { ...data }
    },
    {
      version: 'v3'
    }
  )
}

// 抖音号编辑
export function updateTiktokInfo(data) {
  return request(
    'matrix/number/tiktok/update',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 抖音号删除
export function deleteTiktok(data) {
  return request(
    'matrix/number/tiktok/delete',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 标签列表
export function getTagList() {
  return request(
    'matrix/number/tag/dropdownBox',
    {
      method: 'GET',
      params: {}
    },
    {
      version: 'v3'
    }
  )
}

// 删除标签
export function deleteTag(data) {
  return request(
    'matrix/number/tag/delete',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 编辑标签
export function updateTag(data) {
  return request(
    'matrix/number/tag/update',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 新增标签
export function createTag(data) {
  return request(
    'matrix/number/tag/create',
    {
      method: 'POST',
      data
    },
    {
      version: 'v1'
    }
  )
}

// 获取成员下拉列表
export function getMemberSelectList(data) {
  return request(
    'matrix/number/member/dropdownBox',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v3'
    }
  )
}

// 更新抖音账号信息
export function updateDouyinBaseInfo(data) {
  return request(
    'matrix/number/tiktok/updateBaseInfo',
    {
      method: 'GET',
      params: {
        ...data
      }
    },
    {
      version: 'v3'
    }
  )
}

// 检查冲突抖音号
export function checkDouyinConflict(data) {
  return request(
    'matrix/number/invite/checkConflictTiktok',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 是否开启团队结算
export function teamSettlement(data) {
  return request('matrix/number/team/settlement', {
    method: 'PUT',
    data: {
      ...data
    }
  })
}

// 团队管理验证
export function matrixNumberVerify(data) {
  return request('matrix/number/verify', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 蝉选网站-团队数据看板-商品统计数据
export function matrixTeamBoardStatistical(data) {
  return request(
    'oms/order/team/analysis',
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

export function getOrderTeamOverview(data) {
  return request(
    'oms/order/team/overview',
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

// 数据看板-团队列表
export function teamMatrixAuthorList() {
  return request(
    'matrix/number/team/author/list',
    {
      method: 'GET'
    },
    {
      version: 'v3'
    }
  )
}

// 蝉选网站-团队数据看板-商品排行榜
export function teamMatrixProductRanking(data) {
  return request(
    'oms/order/team/product/list',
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

// 蝉选网站-团队数据看板-员工排行榜
export function teamMatrixBoardUserRanking(data) {
  return request(
    'order/getTeamUserList',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 蝉选网站-团队数据看板-抖音号排行榜
export function teamMatrixBoardAuthorRanking(data) {
  return request(
    'oms/order/team/authorList',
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

// 蝉选网站-团队数据看板-店铺排行榜
export function teamMatrixBoardShopRanking(data) {
  return request(
    'oms/order/team/shop/list',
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

// 蝉选网站-团队数据看板-订单明细
export function teamMatrixBoardOrderList(data) {
  return request(
    'oms/order/team/order/list',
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

// 团队成员列表
export function teamMatrixMemberList() {
  return request(
    'order/getUserDropList',
    {
      method: 'POST'
    },
    {
      version: 'v3'
    }
  )
}

// 批量更新标签和运营人
export function batchUpdateTagAndMember(data) {
  return request(
    'matrix/number/tiktok/batch_update',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 批量删除团队抖音号
export function batchDeleteAuthor(data) {
  return request(
    'matrix/number/tiktok/batch_delete',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// 批量更新抖音号信息
export function batchUpdateBaseInfo(data) {
  return request(
    'matrix/number/tiktok/batch_update_base_info',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

// PC端团队多级下拉菜单 /v1/matrix/number/team/tree

// 团队成员列表
export function teamTree(data) {
  return request('matrix/number/team/tree', {
    method: 'GET',
    params: {
      ...data
    }
  })
}

// 蝉选网站-团队数据看板-小组排行
export function teamMatrixBoardGropuRanking(data) {
  return request(
    'order/getOrderTeamGroupList',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}
// 创建收益下载记录
export function createDownloadRecord(data) {
  return request(
    'order/download/create',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}
// 获取收益下载记录列表
export function getDownloadRecordList(data) {
  return request(
    'order/download/list',
    {
      method: 'POST',
      data
    },
    {
      version: 'v3'
    }
  )
}

/*
  品牌商品列表es
 */
export function orderListExport(data) {
  return request(
    'oms/order/team/order/list/export',
    {
      method: 'POST',
      data,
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
