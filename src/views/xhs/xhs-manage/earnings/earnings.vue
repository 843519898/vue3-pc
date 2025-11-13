<template>
  <div class="relative h-full">
    <div ref="scrollContainer" class="relative box-border h-full w-972!">
      <!-- 筛选区域容器 -->
      <div :style="{ height: filterBoxHeight + 'px' }">
        <div
          class="filter-box bg-white w-full overflow-hidden rounded-8 p-16 transition-all duration-300"
          :class="{ 'fixed top-86 z-100 shadow-md': isSticky, 'top-0!': pureView }"
          :style="{ width: '972px' }"
        >
          <div
            class="flex items-center justify-between overflow-hidden duration-300"
            :class="[unfold ? 'h-36' : 'h-0 ']"
          >
            <div class="flex items-center">
              <div class="mr-16 text-12 leading-28 text-#86909C">范围</div>
              <team-user-node-select-popover
                ref="teamUserNodeSelectPopoverDefaultRef"
                :team-info="teamInfo"
                :base="base"
                @icon-text-num="
                  val => updPopoverIconTextNum(val, 'teamUserNodeSelectPopoverFixRef')
                "
                @change="userFilterChange"
                @current-choose-name="val => (orderExportInfo.filter_type_name = val)"
                @douyin-filter-list="val => (douyinFilterList = val)"
              />
            </div>
          </div>
          <div
            class="h-36 w-full flex items-center overflow-hidden duration-300"
            :class="[unfold ? 'mt-16' : 'mt-0']"
          >
            <div
              class="realtive flex items-center duration-300 ease-in-out"
              :class="[!unfold ? 'translate-x-353' : 'translate-x-0']"
            >
              <div
                class="overflow-hidden text-12 leading-28 text-#86909C duration-300"
                :class="[unfold ? 'max-w-100 mr-16' : 'max-w-0']"
              >
                时间
              </div>
              <div class="absolute top-1/2 shrink-0 -left-353 -translate-y-1/2">
                <div class="relative" style="transform: scale(0.92); transform-origin: left center">
                  <team-user-node-select-popover
                    ref="teamUserNodeSelectPopoverFixRef"
                    :team-info="teamInfo"
                    :base="base"
                    @icon-text-num="
                      val => updPopoverIconTextNum(val, 'teamUserNodeSelectPopoverDefaultRef')
                    "
                    @change="userFilterChange"
                    @current-choose-name="val => (orderExportInfo.filter_type_name = val)"
                    @douyin-filter-list="val => (douyinFilterList = val)"
                  />
                </div>
              </div>
              <matrix-date-picker
                :start-date="formData.start_date"
                :end-date="formData.end_date"
                :type="'groupdaterange'"
                :list="dateList"
                @change="datepick"
              />
              <div class="date-picker ml-20 overflow-hidden duration-300" :class="[unfold ? 'w-250' : 'w-0']">
                <el-date-picker
                  v-model="dateRange"
                  size="small"
                  type="daterange"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  class="shrink-0 duration-300 w-240!"
                  align="right"
                  value-format="YYYY-MM-DD"
                  :picker-options="pickerOptions"
                  :clearable="false"
                  @change="datepick"
                />
              </div>
            </div>
          </div>
<!--          <div-->
<!--            class="flex items-center overflow-hidden duration-300"-->
<!--            :class="[unfold ? 'h-36 mt-16' : ' h-0 mt-0']"-->
<!--          >-->
<!--            <div class="mr-16 text-12 leading-28 text-#86909C">商品</div>-->
<!--            <matrix-date-picker-->
<!--              :value="formData.cx_order_type"-->
<!--              type="diy"-->
<!--              :list="chanxuanList"-->
<!--              @change="chanxuanChange"-->
<!--            />-->
<!--          </div>-->
          <!-- 展开，关闭 -->
          <div
            v-show="(scrollTop > 0 && !stopChange) || keepSHowUnfoldBtn"
            class="items-center absolute bottom-20 right-16 flex cursor-pointer duration-300"
            @click="unfoldChange(true)"
          >
            <div class="text-14 leading-22 text-#86909C duration-300">
              {{ unfold ? '收起' : '展开' }}
            </div>
            <img
              src="@cdn?7fc61a006728"
              class="ml-4 h-12 w-12 duration-300"
              :class="[unfold ? 'transform -rotate-180' : '']"
              alt=""
            />
          </div>
        </div>
      </div>
      <!-- 数据看板 -->
      <div class="relative">
        <div class="bg-white relative mt-16 w-full rounded-8 p-16">
          <team-overview-box
            ref="overViewRef"
            :update-time="updateTime"
            :board-val-obj="boardValObj"
            :chain_ratio="chain_ratio"
            :trend="trend"
            :form-data="formData"
            :yesterday-trend="yesterdayTrend"
          />
        </div>
      </div>
      <div class="bg-white mt-16 w-full rounded-8 p-16">
        <team-rank-box :base="base" :form-data="formData" />
      </div>
      <div class="bg-white mt-16 w-full rounded-8 p-16">
        <team-income-detail
          ref="teamIncomeDetailRef"
          :base="base"
          :form-data="formData"
          :douyin-filter-list="douyinFilterList"
          @export-order-date="exportOrderDate"
          @open-download-history-dialog="openDownloadHistoryDialog"
        />
      </div>

      <div v-if="!pureView" class="fixed left-0 top-70 z-100 h-16 w-full bg-#f2f2f2" />
      <board-setting-dialog ref="boardSettingDialogRef" @success="settingSuccess" />
      <export-data-dialog ref="exportDataDialogRef" />
      <download-history-dialog ref="downloadHistoryDialogRef" />
    </div>
  </div>
</template>

<script>
import dayjs from 'dayjs'
import { anyPass, gt, lt, propEq, find } from 'ramda'

import { trackEvent } from '@/common/event'
import { getKuaishouAuth } from '@/services/modules/xhs/auth.js'
import {
  matrixTeamBoardStatistical,
  getOrderTeamOverview, orderListExport
} from '@/services/modules/xhs/matrix-team.js'
import { todayday } from '@/utils/date.js'
import { formatNumber } from '@/utils/tools'

import BoardSettingDialog from './board/board-setting-dialog.vue'
import DownloadHistoryDialog from './board/dowmload-history-dialog.vue'
import ExportDataDialog from './board/export-data-dialog.vue'
import MatrixDatePicker from './board/matrix-date-picker.vue'
import TeamIncomeDetail from './board/team-income-detail.vue'
import TeamOverviewBox from './board/team-overview-box.vue'
import TeamRankBox from './board/team-rank-box.vue'
import TeamUserNodeSelectPopover from './board/team-user-node-select-popover.vue'
import { chanxuanList, boardValObj, chain_ratio, dateList } from './team-enum'

export default {
  components: {
    TeamUserNodeSelectPopover,
    TeamOverviewBox,
    TeamRankBox,
    TeamIncomeDetail,
    MatrixDatePicker,
    BoardSettingDialog,
    ExportDataDialog,
    DownloadHistoryDialog
  },
  provide() {
    return {
      getIsTeam: () => this.isTeam
    }
  },
  data() {
    return {
      exportFlag: false,
      dateList,
      pickerOptions: {
        disabledDate(time) {
          const t = dayjs(time).unix()
          return anyPass([
            lt(dayjs().subtract(0, 'days').unix()),
            gt(dayjs().subtract(90, 'days').unix())
          ])(t)
        }
      },
      dateRange: this.getDefDate(),
      formData: {
        start_date: this.getDefDate()[0],
        end_date: this.getDefDate()[1],
        cx_order_type: 0
      },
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
      douyinFilterList: [],
      isTeam: false,
      personalInfo: {
        name: '',
        avatar: '',
        auth_num: 0,
        author_info: []
      },
      treeInfo: {},
      chanxuanList,
      boardValObj,
      chain_ratio,
      trend: [],
      updateTime: '',
      // 饼图数据 销售额出单构成-类目分布
      channel_distribution2: [],
      // 商品出单构成-渠道分布
      channel_distribution_product: [],
      // 销售额出单构成-渠道分布
      category_distribution2: [],
      // 商品出单构成-类目分布
      category_distribution_product: [],
      // 昨天数据
      yesterdayTrend: [],
      scrollTop: 0,
      unfold: true,
      stopChange: false,
      keepSHowUnfoldBtn: false,
      if_admin: false,
      orderExportInfo: {
        start_date: '',
        end_date: '',
        cx_order_type: 0,
        cx_order_type_name: '全部商品订单',
        id: '',
        filter_type: '',
        filter_type_name: ''
      },
      isSticky: false,
      filterBoxHeight: 0,
      filterBoxOffsetTop: 0
      // 需要多少高度打开折叠，收起顶部折叠
    }
  },
  computed: {
    pureView() {
      let v = this.$route?.query?.pureView
      if (v) {
        v = JSON.parse(v)
      }
      return !!v
    },
    unfoldHeight() {
      return this.pureView ? 70 : 110
    }
  },
  mounted() {
    trackEvent('TeamDataBoard', 'View')
    // 获取筛选框的初始位置和高度
    this.$nextTick(() => {
      const filterBox = document.querySelector('.filter-box')
      this.filterBoxHeight = filterBox.offsetHeight
      this.filterBoxOffsetTop = filterBox.offsetTop
    })
    window.addEventListener('scroll', this.handleScroll)
    this.getTeamTree()
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    formatNumber,
    unfoldChange(keepShow = false) {
      this.stopChange = true
      if (keepShow) {
        this.keepSHowUnfoldBtn = true
      }
      setTimeout(() => {
        this.stopChange = false
        this.keepSHowUnfoldBtn = false
      }, 400)
      this.unfold = !this.unfold
    },
    handleScroll() {
      // 获取滚动容器的滚动位置
      const scrollContainer = this.$refs.scrollContainer
      const scrollTop =
        scrollContainer.scrollTop || window.pageYOffset || document.documentElement.scrollTop
      this.scrollTop = scrollTop
      // 根据滚动位置决定是否启用固定定位
      // 当滚动距离大于筛选框高度时启用固定定位
      // 当滚动回到筛选框高度的一半位置时取消固定定位
      if (this.scrollTop > this.unfoldHeight) {
        this.isSticky = true
      } else if (this.scrollTop < this.unfoldHeight) {
        this.isSticky = false
      }

      if (this.stopChange) return
      if (this.scrollTop > this.unfoldHeight && this.unfold) {
        this.unfoldChange()
      }
      if (this.scrollTop <= this.unfoldHeight && this.unfold === false) {
        this.unfoldChange()
      }
    },
    getDefDate() {
      let dateRang = []
      if (this.$route.query?.start_date) {
        const { start_date, end_date } = this.$route.query
        dateRang = [start_date, end_date]
      } else {
        dateRang = todayday()
      }
      return dateRang
    },
    async getTeamTree() {
      try {
        const {
          data: { data, code }
        } = await getKuaishouAuth()
        if (code === 0) {
          this.base.filter_type = 'team'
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
          this.orderExportInfo.filter_type_name = this.teamInfo.name
          this.getProductStatistical()
        }
      } catch (error) {
        console.log(error)
      }
    },
    userFilterChange(base) {
      this.base = base
      this.getProductStatistical()
    },
    datepick(dateRange, dateName = '') {
      console.log(dateRange)
      this.dateRange = dateName !== '全部' ? dateRange : []
      this.formData = {
        ...this.formData,
        start_date: dateRange[0],
        end_date: dateRange[1]
      }
      this.getProductStatistical()
      trackEvent(
        'IncomeAnalysis',
        'Click',
        'Filter',
        JSON.stringify({
          filter_name: dateName
        })
      )
    },
    chanxuanChange(val) {
      this.formData.cx_order_type = val
      this.getProductStatistical()
      const obj = this.chanxuanList.find(v => v.value == val)
      this.orderExportInfo.cx_order_type_name = obj.name === '全部' ? '全部商品订单' : obj.name
      this.orderExportInfo.cx_order_type = val
      trackEvent(
        'IncomeAnalysis',
        'Click',
        'Filter',
        JSON.stringify({
          filter_name: obj.name
        })
      )
    },
    getFilterParams(base, formData) {
      const { id, filter_type } = base
      const params = {
        ...formData,
        filter_list: [],
        page: 1,
        page_size: 20
      }

      if (id) {
        switch (filter_type) {
          case 'group':
            params.filter_list.push({
              field_name: 'group_id',
              field_value: String(id)
            })
            break
          case 'employee':
            params.filter_list.push(
              {
                field_name: 'user_id',
                field_value: String(id)
              },
              {
                field_name: 'group_id',
                field_value: String(base.group_id)
              }
            )
            break
          case 'tiktok':
            params.filter_list.push({
              field_name: 'author_id',
              field_value: String(id)
            })
            break
        }
      }

      return params.filter_list.length ? params : { ...params, filter_list: undefined }
    },
    async getProductStatistical() {
      const params = this.getFilterParams(this.base, this.formData)
      const func =
        this.base.filter_type === 'tiktok' ? matrixTeamBoardStatistical : getOrderTeamOverview
      const allField = this.base.filter_type === 'tiktok' ? 'overview' : 'all'
      const chainField = this.base.filter_type === 'tiktok' ? 'chain_ratio' : 'chain'
      const {
        data: { data, errCode }
      } = await func(params)
      if (!errCode) {
        if (data[allField] === null) {
          this.boardValObj = boardValObj
        } else {
          this.boardValObj = data[allField]
        }
        // 四个饼图数据
        // 饼图数据 销售额出单构成-类目分布
        this.channel_distribution2 = data.channel_distribution2 ?? []
        // 商品出单构成-渠道分布
        this.channel_distribution_product = data.channel_distribution_product ?? []
        // 销售额出单构成-渠道分布
        this.category_distribution2 = data.category_distribution2 ?? []
        // 商品出单构成-类目分布
        this.category_distribution_product = data.category_distribution_product ?? []
        // 昨天数据
        this.yesterdayTrend = data.yesterday_trend ?? []
        // 环比
        this.chain_ratio = data[chainField] || {}
        this.trend = data.trend || []
        this.updateTime = data?.update_time
          ? dayjs(data?.update_time * 1000).format('YYYY.MM.DD HH:mm')
          : dayjs().format('YYYY.MM.DD HH:mm')
        // 更新echarts图
        this.$nextTick(() => {
          this.$refs.overViewRef.getSaleChart()
        })
      }
    },
    openBoardSettingDialog() {
      this.$refs.boardSettingDialogRef.open()
    },
    settingSuccess() {
      // 刷新网页
      location.reload()
    },
    updPopoverIconTextNum(val, refName) {
      this.$refs[refName].updateIconTextNum(val)
    },
    async exportOrderDate(params) {
      if (this.exportFlag) return
      this.exportFlag = true
      try {
        const res = await orderListExport(params)
        if (res.status === 200) {
          const a = document.createElement('a')
          const blob = new Blob([res.data], { type: 'application/octet-stream' })
          const href = window.URL.createObjectURL(blob) // 创建下载的链接
          a.href = href
          a.download = `订单明细_${dayjs().format('YYYY_MM_DD')}.xlsx`
          document.body.appendChild(a)
          a.click() // 点击下载
          document.body.removeChild(a) // 下载完成移除元素
          window.URL.revokeObjectURL(href) // 释放掉blob对象
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.exportFlag = false
      }
    },
    getDateRangeText() {
      const { start_date, end_date } = this.formData
      if (!start_date || !end_date || start_date.includes('00-00') || end_date.includes('00-00')) {
        return '全部'
      }
      return `${start_date}-${end_date}`
    },
    openDownloadHistoryDialog() {
      this.$refs.downloadHistoryDialogRef.open()
    }
  }
}
</script>

<style lang="scss">
@import '@/style/conf';

.filter-box {
  box-shadow: 0 4px 10px 0 rgb(0 0 0 / 5%);

  &.fixed {
    box-shadow: 0 2px 8px 0 rgb(0 0 0 / 10%);
  }
}
</style>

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
</style>

<style lang="scss">
.team-data-board-popover {
  border-radius: 4px;

  &.el-popper {
    overflow: visible;

    .popper__arrow::after {
      position: relative;
      z-index: 9999;
      display: block !important;
    }
  }
}
</style>
