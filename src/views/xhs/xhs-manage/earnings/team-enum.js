import dayjs from 'dayjs'
import { isNil, clone } from 'ramda'
import { lastNDay, todayday, yesterday } from '@/utils/date'
import { formatNumber } from '@/utils/tools'

export const boardValObj = {
  total_pay_amount: 0,
  pay_goods_amount: 0,
  efc_estimated_total_commission: 0,
  order_cnt: 0,
  real_commission: 0,
  estimated_total_commission: 0,
  refund_amount: 0,
  efc_total_pay_amount: 0,
  refund_order_cnt: 0,
  efc_order_cnt: 0,
  refund_commission: 0,
  estimated_commission: 0,
  efc_estimated_commission: 0,
  refund_ratio: 0
}
export const chain_ratio = {
  efc_amount_ratio: 0,
  pay_goods_amount_ratio: 0,
  efc_commission_deduct_ratio: 0,
  efc_commission_ratio: 0,
  efc_order_cnt_ratio: 0,
  estimated_commission_ratio: 0,
  order_cnt_ratio: 0,
  real_commission_ratio: 0,
  refund_amount_ratio: 0,
  refund_commission_ratio: 0,
  refund_order_cnt_ratio: 0,
  refund_ratio_ratio: 0,
  total_pay_amount_ratio: 0
}
// 获取是否显示实付金额
export const getIsShowRealPay = () => {
  return true // store.getters['user/info']?.sys_config?.real_pay_switch?.status === 2
}
// 通过setting-config 获取是否显示实付金额
export const settingGetBoardShowList = () => {
  const isShowRealPay = true // store.getters['user/info']?.sys_config?.real_pay_switch?.status === 2
  let boardShowListClone = clone(boardShowList)
  if (!isShowRealPay) {
    boardShowListClone[0][0].width = 373
    boardShowListClone[0][0].detailWidth = 373
    // 对每个子数组进行过滤
    boardShowListClone = boardShowListClone.map(subArray =>
      subArray.filter(item => item.name !== '实付金额')
    )
  }
  return boardShowListClone
}
export const boardShowList = [
  [
    {
      name: '总销售额',
      formatValField: 'total_pay_amount',
      chainField: 'total_pay_amount_ratio',
      explain:
        '所有订单付款金额的和',
      width: 210,
      detailWidth: 210,
      check: true,
      hoverIconUrl: resolveCDN('@cdn?1473ab29dce2')
    },
    {
      name: '实付金额',
      formatValField: 'pay_goods_amount',
      chainField: 'pay_goods_amount_ratio',
      explain: '所有订单付款金额的和（不包含主播券、平台券等优惠券），即优惠券后用户实付金额合计',
      small: true,
      width: 155,
      detailWidth: 155,
      check: false
    },
    {
      name: '总订单数',
      formatValField: 'order_cnt',
      chainField: 'order_cnt_ratio',
      noFormat: true,
      explain: '所有状态的订单总数',
      width: 155,
      detailWidth: 155,
      detailMarginLeft: 40,
      check: false
    },
    {
      name: '退款率',
      formatValField: 'refund_ratio',
      chainField: 'refund_ratio_ratio',
      noFormat: true,
      explain: '退款订单数/总订单数',
      width: 155,
      small: true,
      detailWidth: 155,
      check: false
    },
    {
      name: '预估佣金',
      formatValField: 'estimated_total_commission',
      chainField: 'estimated_commission_ratio',
      explain: '所有订单的预估佣金收入',
      width: 260,
      detailWidth: 260,
      detailMarginLeft: 40,
      check: false
    },
    {
      name: '结算佣金',
      formatValField: 'real_commission',
      chainField: 'real_commission_ratio',
      explain: '已结算的订单净佣金之和',
      width: 126,
      small: true,
      detailWidth: 126,
      check: false
    }
  ],
  [
    {
      name: '有效销售额',
      formatValField: 'efc_total_pay_amount',
      chainField: 'efc_amount_ratio',
      explain: '除退款订单外，所有订单付款金额的和',
      small: true,
      width: 210,
      detailWidth: 210,
      check: false
    },
    {
      name: '退款销售额',
      formatValField: 'refund_amount',
      chainField: 'refund_amount_ratio',
      explain: '退款订单的付款金额的和',
      small: true,
      width: 155,
      detailWidth: 155,
      check: false
    },
    {
      name: '有效订单',
      formatValField: 'efc_order_cnt',
      chainField: 'efc_order_cnt_ratio',
      explain: '除退款订单外，所有状态的订单总数',
      noFormat: true,
      small: true,
      width: 155,
      detailWidth: 155,
      detailMarginLeft: 40,
      check: false
    },
    {
      name: '退款订单',
      formatValField: 'refund_order_cnt',
      chainField: 'refund_order_cnt_ratio',
      noFormat: true,
      explain: '退款订单总数',
      small: true,
      width: 155,
      detailWidth: 155,
      check: false
    },
    {
      name: '有效佣金',
      formatValField: 'efc_estimated_total_commission',
      chainField: 'efc_commission_ratio',
      explain: '除退款订单外，所有订单的预估佣金收入',
      small: true,
      width: 126,
      detailWidth: 126,
      detailMarginLeft: 40,
      check: false
    },
    {
      name: '有效佣金(扣)',
      formatValField: 'efc_estimated_commission',
      chainField: 'efc_commission_deduct_ratio',
      explain:
        '除退款订单外，所有订单的预估佣金收入，已扣除抖音技术服务费和MCN机构分成。（若达人有加入MCN，则此处展示MCN分成比例后的达人到手的有效佣金）',
      small: true,
      width: 126,
      detailWidth: 126,
      check: false
    },
    {
      name: '退款佣金',
      formatValField: 'refund_commission',
      chainField: 'refund_commission_ratio',
      explain: '退款订单的佣金之和',
      small: true,
      width: 126,
      detailWidth: 126,
      check: false
    }
  ]
]
export const boardShowListDetail = settingGetBoardShowList().map(item => {
  return item.map(subItem => {
    const width = subItem.detailWidth
    const marginLeft = subItem.detailMarginLeft ?? 8
    return {
      ...subItem,
      width,
      marginLeft
    }
  })
})
export const chanxuanList = [
  { name: '全部', value: 0 },
  { name: '蝉选订单', value: 1 },
  { name: '非蝉选订单', value: 2 }
]
export const pieTypeList = [
  { name: '商品类目', value: 0 },
  { name: '带货方式', value: 1 }
]
// 详情页有什么列表映射表  order/detail 订单 account 账号  shop 店铺  staff 员工
export const detailsTableMap = {
  // 详情页对应的字段
  detailTypeGetFilterField: {
    goods: 'product_id',
    order: 'product_id',
    account: 'author_id',
    shop: 'shop_id',
    staff: 'user_id',
    group: 'group_detail_id'
  },
  // 获取浏览埋点名称
  treackField: {
    order: 'OrderDetail',
    goods: 'GoodsDetail',
    account: 'AccountDetail',
    shop: 'ShopDetail'
  },
  // 详情页对应的标题
  detailTypeGetTitle: {
    goods: '出单商品分析',
    order: '出单商品分析',
    account: '出单账号分析',
    shop: '出单店铺分析',
    staff: '出单员工分析',
    group: '出单小组分析'
  },
  // 表格name 对应的字段
  tableTYpeGetFilterField: {
    DetailTable: 'flow_point',
    GoodsTable: 'product_id',
    AccountTable: 'author_id',
    StaffTable: 'user_id'
  },
  detail: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        type: 'OrderTable'
      },
      {
        name: '出单日期',
        type: 'DetailTable'
      },
      {
        name: '出单账号',
        type: 'AccountTable'
      }
    ]
  },
  goods: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        type: 'OrderTable'
      },
      {
        name: '出单日期',
        type: 'DetailTable'
      },
      {
        name: '出单账号',
        type: 'AccountTable'
      },
    ]
  },
  order: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        type: 'OrderTable'
      },
      {
        name: '出单日期',
        type: 'DetailTable'
      },
      {
        name: '出单账号',
        type: 'AccountTable'
      },
    ]
  },
  account: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        type: 'OrderTable'
      },
      {
        name: '出单日期',
        type: 'DetailTable'
      },
    ]
  },
  shop: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        type: 'OrderTable'
      },
      {
        name: '出单日期',
        type: 'DetailTable'
      },
      {
        name: '出单商品',
        type: 'GoodsTable'
      },
      {
        name: '出单账号',
        type: 'AccountTable'
      },
    ]
  },
  staff: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        type: 'OrderTable'
      },
      {
        name: '出单日期',
        type: 'DetailTable'
      },
      {
        name: '出单商品',
        type: 'GoodsTable'
      },
      {
        name: '出单账号',
        type: 'AccountTable'
      }
    ]
  },
  group: {
    def: 'OrderTable',
    list: [
      {
        name: '出单明细',
        type: 'OrderTable'
      },
      {
        name: '出单日期',
        type: 'DetailTable'
      },
      {
        name: '出单商品',
        type: 'GoodsTable'
      },
      {
        name: '出单账号',
        type: 'AccountTable'
      },
      {
        name: '出单员工',
        type: 'StaffTable'
      }
    ]
  }
}

export const dateList = [
  {
    name: '今天',
    value: todayday()
  },
  {
    name: '昨天',
    value: yesterday()
  },
  {
    name: '近7天',
    value: lastNDay(7, true, false)
  },
  {
    name: '近30天',
    value: lastNDay(30, true, false)
  },
  {
    name: '本月',
    value: [dayjs().startOf('month').format('YYYY-MM-DD'), dayjs().format('YYYY-MM-DD')]
  },
  {
    name: '上月',
    value: [
      dayjs().subtract(1, 'month').startOf('month').format('YYYY-MM-DD'),
      dayjs().subtract(1, 'month').endOf('month').format('YYYY-MM-DD')
    ]
  },
  {
    name: '近60天',
    value: lastNDay(60, true, false)
  },
  {
    name: '近90天',
    value: lastNDay(90, true, false)
  },
  {
    name: '全部',
    value: ['0000-00-00', '0000-00-00']
  }
]

export const amountNumSplit = money => {
  if (isNil(money)) return '-'
  if (money == 0) return '0.00'
  return formatNumber(money / 100)
}
export const ratioFormat = val => {
  if (isNil(val)) return '-'
  if (val == 0) return '0%'
  return val / 100 + '%'
}

export const saleChainRatio = (val, addColor = '#FF6D6D', lessColor = '#15B9B0') => {
  if (isNil(val)) return { text: '-' }
  if (val >= 0) return { text: `+${val}%`, color: addColor }
  return { text: `${val}%`, color: lessColor }
}

export const boradToDetailNeed = ['group_id', 'user_id', 'author_id']

/**
 * 抖音号备注显示逻辑函数 优先显示备注
 *
 * @param {*} remark // 备注 若无传空
 * @param {*} authorName // 抖音号名称
 * @param {*} formatType // 返回类型 all 返回备注和抖音号 author 返回抖音号 remark 返回备注
 * @returns
 */
export const authorRemarkFormat = (remark, authorName, formatType = 'all') => {
  if (isNil(remark)) return authorName
  if (formatType === 'all' && remark && authorName) return `${remark}（${authorName}）`
  if (formatType === 'all' && !remark && authorName) return `${authorName}`
  if (formatType === 'author' && remark) return `（${authorName}）`
  if (formatType === 'author' && !remark) return ''
  if (formatType === 'remark' && authorName && remark) return `${remark}`
  return authorName
}
