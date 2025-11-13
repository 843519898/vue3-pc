<template>
  <BoardFrame :hideSideBar="true">
    <div bg-class="bg-#f9f9f9">
      <div class="detail-page">
        <!-- 表头 -->
        <div class="items-center flex py-16">
          <div class="px-4 text-14 leading-22 text-#4E5969" @click="toDataBoard">数据看板</div>
          <img src="@cdn?6d1ce64262a1" class="h-12 w-12" alt="" />
          <div class="px-4 text-14 font-500 leading-22 text-#1D2129">{{ pageTiele }}</div>
        </div>
        <!-- 头部信息 -->
        <div class="bg-white rounded-12 p-16">
          <header-com
            :total-info="totalInfo"
            :shop-info="shopInfo"
            :account-info="accountInfo"
            :staff-info="staffInfo"
            :product-info="productInfo"
            :detailtype="detailType"
            :group-info="groupInfo"
          />
          <el-divider />
          <!-- 筛选 -->
          <div>
            <div class="flex items-center">
              <div class="mr-16 text-12 leading-28 text-#86909C">范围</div>
              <div class="cursor-not-allowed opacity-50">
                <div class="pointer-events-none">
                  <team-user-node-select-popover
                    ref="teamUserNodeSelectPopoverRef"
                    :team-info="teamInfo"
                    :base="base"
                    @change="userFilterChange"
                  />
                </div>
              </div>
            </div>
            <div class="mt-16 flex items-center">
              <div class="text-12 leading-28 text-#86909C">时间</div>
              <matrix-date-picker
                class="ml-16"
                :start-date="formData.start_date"
                :end-date="formData.end_date"
                :type="'groupdaterange'"
                :list="dateList"
                @change="dateChange"
              />
              <div class="ml-16 date-picker">
                <el-date-picker
                  v-model="dateRange"
                  size="small"
                  type="daterange"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  class="search-input w-240!"
                  align="right"
                  value-format="YYYY-MM-DD"
                  :picker-options="pickerOptions"
                  :clearable="false"
                  @change="datePickerChange"
                />
              </div>
            </div>
          </div>
        </div>
        <!-- 数据概览 -->
        <div class="bg-#ffffff mt-16 w-full rounded-8 p-16">
          <team-overview-box
            ref="overViewRef"
            :update-time="updateTime"
            :board-val-obj="overviewInfo"
            :chain_ratio="chainRatioInfo"
            :trend="saleTrend"
            :yesterday-trend="yesterdayTrend"
            :form-data="formData"
            :is-detail="true"
          />
        </div>
        <!-- 榜单 -->
        <div class="bg-#ffffff mt-16 w-full rounded-8 p-16">
          <team-rank-box
            ref="rankBoxRef"
            :detailtype="detailType"
            :detail-table-list="detailTableList"
            :account-table-list="accountTableList"
            :staff-table-list="staffTableList"
            :product-table-list="productTableList"
            :table-loading="listLoading"
            :form-data="formData"
            @filter-change="filterChange"
          />
        </div>
      </div>
    </div>
  </BoardFrame>
</template>

<script>
import dayjs from 'dayjs'
import { anyPass, gt, lt } from 'ramda'

import { trackEvent } from '@/common/event'
import {
  matrixTeamBoardStatistical,
  getOrderTeamOverview,
  teamTree
} from '@/services/modules/xhs/matrix-team.js'
import BoardFrame from '@/views/xhs/components/pallet/board-frame.vue'

import MatrixDatePicker from './board/matrix-date-picker.vue'
import TeamOverviewBox from './board/team-overview-box.vue'
import TeamUserNodeSelectPopover from './board/team-user-node-select-popover.vue'
import HeaderCom from './board-detail/header.vue'
import TeamRankBox from './board-detail/team-rank-box.vue'
import {
  detailsTableMap,
  dateList,
  boardValObj,
  chain_ratio,
  boradToDetailNeed,
  chanxuanList
} from './team-enum'
import { getKuaishouAuth } from '@/services/modules/xhs/auth.js'

export default {
  components: {
    BoardFrame,
    HeaderCom,
    MatrixDatePicker,
    TeamOverviewBox,
    TeamRankBox,
    TeamUserNodeSelectPopover
  },
  data() {
    return {
      dateList,
      detailType: '',
      dateRange: [],
      pageFixFilter: {
        field_name: '',
        field_value: ''
      },
      formData: {
        start_date: '',
        end_date: '',
        filter_list: [],
        field_name: '',
        page: 1,
        page_size: 20,
        cx_order_type: 0
      },
      dateCurrentIndex: -1,
      // 下面是接口接受的参数
      // 商品信息
      productInfo: {},
      totalInfo: {
        total_pay_amount: 0,
        order_cnt: 0,
        estimated_total_commission: 0,
        efc_estimated_commission: 0
      },
      accountInfo: {},
      shopInfo: {},
      groupInfo: {},
      overviewInfo: boardValObj,
      chainRatioInfo: chain_ratio,
      channelData: [],
      staffInfo: {},
      categoryData: [],
      saleTrend: [],
      yesterdayTrend: [],
      // 表格数据
      detailTableList: [],
      orderTableList: [],
      productTableList: [],
      accountTableList: [],
      staffTableList: [],
      tabsCurrent: 0,
      pickerOptions: {
        disabledDate(time) {
          const t = dayjs(time).unix()
          return anyPass([
            lt(dayjs().subtract(0, 'days').unix()),
            gt(dayjs().subtract(90, 'days').unix())
          ])(t)
        }
      },
      updateTime: '',
      listLoading: true,
      boradToDetailNeed,
      teamInfo: {
        node_type: 'team',
        name: null,
        tiktok_count: null,
        children: []
      },
      base: {
        filter_type: '', // team:团队 group:小组 employee: 个人 tiktok:抖音号
        id: ''
      },
      chanxuanList
    }
  },
  computed: {
    pageTiele() {
      if (this.detailType) return detailsTableMap.detailTypeGetTitle[this.detailType]
      return '出单商品分析'
    }
  },
  mounted() {
    let formData = {
      ...this.formData
    }
    // 四种详情页 分类
    const { detailtype, id, start_date, end_date, cx_order_type, base_id, base_filter_type } =
      this.$route.query

    // 设置固定过滤字段
    this.pageFixFilter.field_name = detailsTableMap.detailTypeGetFilterField[detailtype]
    this.pageFixFilter.field_value = id

    // 主参数di
    if (
      this.formData.filter_list.findIndex(
        item => item.field_name === this.pageFixFilter.field_name
      ) == -1
    ) {
      formData.filter_list.push(this.pageFixFilter)
    }
    // 获取筛选字段
    this.boradToDetailNeed.forEach(item => {
      const field_value = this.$route.query[item]
      if (field_value) {
        formData.filter_list.push({
          field_name: item,
          field_value
        })
      }
    })
    // 获取是否蝉选订单
    if (cx_order_type != '0') {
      formData.cx_order_type = Number(cx_order_type)
    }
    // 获取链接时间
    formData.start_date = start_date
    formData.end_date = end_date
    if (start_date.includes('00-00')) {
      this.dateRange = []
    } else {
      this.dateRange = [start_date, end_date]
    }
    // 获取上一个页面base信息
    this.base.id = base_id
    this.base.filter_type = base_filter_type
    this.formData = formData
    this.detailType = detailtype
    this.initData(true)
    this.getTeamTree()
    trackEvent(
      'IncomeAnalysisGoodsDetail',
      'View',
      '',
      JSON.stringify({
        tab_type: detailtype,
        id: id
      })
    )
  },
  methods: {
    dateChange(dates, name, item) {
      const [start_date, end_date] = dates
      this.formData.start_date = start_date
      this.formData.end_date = end_date
      this.dateRange = name !== '全部' ? dates : []
      // this.dateCurrentIndex = item.value
      // this.setDateIndex(dates)
      this.initData(true)
    },
    datePickerChange(dates) {
      const [start_date, end_date] = dates
      this.formData.start_date = start_date
      this.formData.end_date = end_date
      // this.dateCurrentIndex = -1
      this.setDateIndex(dates)
      this.initData(true)
    },
    setDateIndex(dateRang) {
      const arraysAreEqual = (arr1, arr2) => {
        return JSON.stringify(arr1) === JSON.stringify(arr2)
      }
      for (let index = 0; index < this.dateList.length; index++) {
        const thisDataVal = this.dateList[index].value
        if (arraysAreEqual(dateRang, thisDataVal)) {
          this.dateCurrentIndex = index
          break
        }
      }
    },
    async initData(isFirst = false, loadMore = false) {
      if (isFirst) {
        this.formData.page = 1
      }

      this.listLoading = true
      try {
        const {
          data: { data, code }
        } = await matrixTeamBoardStatistical(this.formData)
        if (code === 0) {
          // 商品信息
          this.productInfo = data?.product ?? {}
          // 累计销售信息
          this.totalInfo.total_pay_amount = data?.total_pay_amount
          this.totalInfo.order_cnt = data?.order_cnt
          this.totalInfo.estimated_total_commission = data?.estimated_total_commission
          this.totalInfo.efc_estimated_commission = data?.efc_estimated_commission
          // 账号信息
          this.accountInfo = data?.author ?? {}
          // 商店信息
          this.shopInfo = data?.shop ?? {}
          //收益概览
          this.overviewInfo = data?.overview ?? {}
          this.chainRatioInfo = data?.chain_ratio ?? {}
          // 销售趋势
          this.saleTrend = data?.trend ?? []
          // 昨天数据
          this.yesterdayTrend = data?.yesterday_trend ?? []
          // 渠道分布
          this.channelData = data?.channel_distribution2 ?? []
          // 类目分布
          this.categoryData = data?.category_distribution2 ?? []
          // 表格 - 详情
          this.detailTableList = data?.order_list ?? []
          // 表格 - 商品
          this.productTableList = data?.product_list ?? []
          // 表格 - 账号-抖音号
          this.accountTableList = data?.author_list ?? []
          // 表格 - 用户
          this.staffInfo = data?.user
          this.staffTableList = data?.user_list ?? []
          // 信息 - 小组
          this.groupInfo = data?.group_info ?? {}
          // 更新时间
          this.updateTime = data?.update_time
            ? dayjs(data?.update_time * 1000).format('YYYY.MM.DD HH:mm')
            : dayjs().format('YYYY.MM.DD HH:mm')
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.listLoading = false
        this.$nextTick(() => {
          this.$refs.rankBoxRef.curentRankTypeFindList()
        })
      }
    },
    filterChange(changeFormData) {
      this.formData = {
        ...this.formData,
        ...changeFormData
      }
      this.initData(true)
    },
    toDataBoard() {
      this.$router.push({
        name: 'data-board'
      })
    },
    async getTeamTree() {
      try {
        const {
          data: { data, code }
        } = await getKuaishouAuth()
        if (code === 0) {
          this.teamInfo = {
            name: '全部小红书号',
            node_type: 'team',
            author_id: '',
            tiktok_count: data.list.length,
            children: data.list.map(v => {
              return {
                node_type: 'tiktok',
                author_id: v.author_id,
                avatar: v.info.avatar_medium,
                name: v.info.nickname,
                tid: v.info.author_id,
                unique_id: v.info.author_id,
                total_fans_cnt: v.info.total_fans_cnt,
                info: v.info
              }
            })
          }
          if (this.base.filter_type !== 'team') {
            const node = this.findTeamNodeById(this.base.id)
            this.$nextTick(() => {
              this.$refs.teamUserNodeSelectPopoverRef.nodeClick(node)
            })
          }
        }
      } catch (error) {
        console.log(error)
      }
    },
    userFilterChange(base) {
      this.base = base
      this.initData() // 确保你有这个方法来获取数据
    },
    chanxuanChange(val) {
      this.formData.cx_order_type = val
      this.initData()
    },
    async getProductStatistical() {
      const { id, filter_type } = this.base

      const params = {
        ...this.formData,
        filter_list: [],
        page: 1,
        page_size: 20
      }

      if (id && filter_type === 'group') {
        params.filter_list.push({
          field_name: 'group_id',
          field_value: String(id)
        })
      }
      if (id && filter_type === 'employee') {
        params.filter_list.push({
          field_name: 'user_id',
          field_value: String(id)
        })
        params.filter_list.push({
          field_name: 'group_id',
          field_value: String(this.base.group_id)
        })
      }
      if (id && filter_type === 'tiktok') {
        params.filter_list.push({
          field_name: 'author_id',
          field_value: String(id)
        })
      }
      if (params.filter_list.length === 0) {
        delete params.filter_list
      }
    },
    datepick(dateRange, dateName = '') {
      this.dateRange = dateName !== '全部' ? dateRange : []
      this.formData = {
        ...this.formData,
        start_date: dateRange[0],
        end_date: dateRange[1]
      }
      this.getProductStatistical()
    },
    findTeamNodeById(id) {
      const traverse = nodes => {
        if (!nodes || !nodes.length) return null

        for (const node of nodes) {
          if (node.tid === id) {
            return node
          }

          const found = traverse(node.children)
          if (found) return found
        }

        return null
      }

      return traverse(this.teamInfo.children)
    }
  }
}
</script>
<style lang="scss" scoped>
.date-picker {
  :deep .el-input__wrapper {
    background-color: #f2f3f5 !important;
    border: none;
    box-shadow: none;
    height: 32px;
    line-height: 32px;
  }
}
.detail-page {
  width: 1200px;
  padding-top: 0;
  padding-bottom: 40px;
  margin: 0 auto;
}

.search-input {
  &::v-deep {
    .el-input__inner {
      // padding: 0 30px 0 15px;
      background-color: #f2f3f5;
    }

    input.el-range-input {
      background-color: #f2f3f5 !important;
    }
  }

  input.el-range-input {
    background-color: #f2f3f5 !important;
  }

  &.el-input__inner {
    background-color: #f2f3f5 !important;
    border: none;
  }
}
</style>
