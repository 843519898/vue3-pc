<template>
  <div>
    <div class="border-b-1 border-b-[#f2f3f5] border-b-solid pb-12">
      <div class="text-16 font-500 leading-24 text-#111">数据概况</div>
      <div class="mt-4 text-12 leading-20 text-#86909C">最新更新时间:{{ updateTime }}</div>
    </div>
    <div
      ref="gridBoxRef"
      class="grid-box relative mt-16 overflow-hidden"
      :class="{ 'is-detail': isDetail }"
    >
      <div ref="scrollContainerRef" class="w-full overflow-y-auto pb-12" @scroll="handleScroll">
        <div v-for="(item, index) in boardShowList" :key="index" class="relative not-first:mt-8">
          <div class="flex">
            <div
              v-for="(subItem, subIndex) in item"
              :key="index + subIndex"
              class="justify-between flex-col group sub-item h-106 flex flex flex-shrink-0 cursor-pointer rounded-8 px-12 py-11"
              :class="[
                subItem.small ? 'small' : '',
                chartType === subItem.formatValField ? 'check' : ''
              ]"
              :style="{
                width: subItem.width + 'px',
                marginLeft:
                  subIndex !== 0 ? (subItem.marginLeft ? subItem.marginLeft + 'px' : '8px') : '0px'
              }"
              @click="chartTypeChange(subItem.formatValField)"
              @mouseenter="handleMouseEnter(subItem.formatValField, subItem.name)"
              @mouseleave="handleMouseLeave"
            >
              <!-- 标题 -->
              <div class="items-center flex group-[.small]:mt-4">
                <div
                  class="text-14 leading-22 text-#1D2129 group-[.small]:text-12 group-[.small]:leading-20 group-[.small]:text-#4E5969"
                >
                  {{ subItem.name }}
                </div>

                <el-tooltip
                  v-if="subItem.explain"
                  effect="dark"
                  :content="subItem.explain"
                  placement="top"
                  popper-class="tooltip-width-limit"
                  :open-delay="300"
                >
                  <div
                    v-if="!subItem.hoverIconUrl"
                    class="ml-4 h-12 w-12 cursor-pointer bg-[url(@cdn?26c80c1a713f)] bg-cover bg-no-repeat"
                  />
                  <div
                    v-else
                    :class="`ml-4 h-12 w-12 cursor-pointer bg-[url(@cdn?26c80c1a713f)] bg-cover bg-no-repeat group-hover:bg-[url(@cdn?1473ab29dce2)]`"
                    @click="openInfoDialog"
                  />
                </el-tooltip>
              </div>
              <!-- 值和环比 -->
              <div>
                <div
                  class="num-font text-nowrap text-28 font-800 leading-36 group-[.small]:text-16 group-[.small]:font-500 group-[.small]:leading-28 group-[.small]:text-#1D2129"
                >
                  {{ getSaleVal(subItem.formatValField, subItem.noFormat) }}
                </div>
                <div class="text-nowrap text-12 leading-20 text-#86909C">
                  环比
                  <span
                    v-if="chain_ratio && chain_ratio[subItem.chainField]"
                    class="text-12"
                    :class="[+chain_ratio[subItem.chainField] < 0 ? 'c15B9B0' : 'text-#FF6D6D']"
                    >{{
                      chain_ratio[subItem.chainField] < 0
                        ? chain_ratio[subItem.chainField]
                        : '+' + chain_ratio[subItem.chainField]
                    }}%</span
                  >
                  <span v-else>-</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-show="hasMoreScroll"
        class="gradient-mask pointer-events-none absolute bottom-0 right-0 top-0 w-129"
        :class="{ 'opacity-0': !hasMoreScroll, 'opacity-100': hasMoreScroll }"
      >
        <div class="pointer-events-auto absolute right-10 top-1/2 -translate-y-1/2">
          <div
            class="h-24 w-24 flex cursor-pointer items-center justify-center rounded-full bg-#fff"
            style="box-shadow: 0 0 25px 0 rgb(0 0 0 / 10%)"
            @click="handleScrollToRight"
          >
            <img src="@cdn?d38876fa1f6c" class="h-15 w-15" />
          </div>
        </div>
      </div>
      <div
        v-show="hasScrolledLeft"
        class="gradient-mask-left pointer-events-none absolute bottom-0 left-0 top-0 w-129"
        :class="{ 'opacity-0': !hasScrolledLeft, 'opacity-100': hasScrolledLeft }"
      >
        <div class="pointer-events-auto absolute left-10 top-1/2 -translate-y-1/2">
          <div
            class="h-24 w-24 flex cursor-pointer items-center justify-center rounded-full bg-#fff"
            style="box-shadow: 0 0 25px 0 rgb(0 0 0 / 10%)"
            @click="handleScrollToLeft"
          >
            <img src="@cdn?d38876fa1f6c" class="h-15 w-15 rotate-180" />
          </div>
        </div>
      </div>
    </div>
    <div class="mt-10">
      <Echart
        class="h-335px w-full"
        :logo-size="{ width: 128, height: 52 }"
        :option="chartDataOptions"
      />
    </div>
    <TotalAmountDataInfoDialog ref="totalAmountDataInfoDialogRef" />
  </div>
</template>

<script>
import { clone } from 'ramda'

import { todayday } from '@/utils/date'
import { getMoneyShow, formatNumber } from '@/utils/tools'

import { settingGetBoardShowList, boardShowListDetail } from '../team-enum'
import TotalAmountDataInfoDialog from './total-amount-data-info-dialog.vue'
import matrixBoardOption from '../charts-config/area-options'
import yesterdayTodayAreaOptions from '../charts-config/yesterday-today-area-options'
import Echart from '../Echart.vue'
export default {
  components: { Echart, TotalAmountDataInfoDialog },
  props: {
    formData: {
      type: Object
    },
    boardValObj: {
      type: Object
    },
    chain_ratio: {
      type: Object,
      default: () => {}
    },
    trend: {
      type: Array,
      default: () => []
    },
    yesterdayTrend: {
      type: Array,
      default: () => []
    },
    updateTime: {
      type: String
    },
    isDetail: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      chartType: 'total_pay_amount',
      currentChartType: 'total_pay_amount',
      chartLineColor: '#FFA071',
      chartLineName: '总销售额',
      boardShowList: this.isDetail ? boardShowListDetail : settingGetBoardShowList(),
      chartData: [],
      yesterdayChartData: [],
      hasScrolledLeft: false,
      hasMoreScroll: true
    }
  },
  computed: {
    chartDataOptions() {
      let is24hour = false
      // 判断是否24小时制数据
      if (
        this.formData.start_date === this.formData.end_date &&
        !this.formData.start_date.includes('00-00')
      ) {
        is24hour = true
      }
      let isToday =
        JSON.stringify([this.formData.start_date, this.formData.end_date]) ===
        JSON.stringify(todayday())
      if (isToday) {
        return yesterdayTodayAreaOptions(
          this.chartData,
          this.chartLineName,
          this.yesterdayChartData
        )
      }
      return matrixBoardOption(this.chartData, this.chartLineColor, this.chartLineName, is24hour)
    }
  },
  watch: {
    trend: {
      deep: true,
      handler() {
        this.getSaleChart()
      }
    },
    yesterdayTrend: {
      deep: true,
      handler() {
        this.getYesterdaySaleChart()
      }
    }
  },
  mounted() {
    this.checkScroll()
    window.addEventListener('resize', this.checkScroll)
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.checkScroll)
  },
  methods: {
    matrixBoardOption,
    transferChangeType(chartType) {
      const findItem = this.boardShowList.flat().find(i => i.formatValField === chartType)
      return findItem ? findItem.name : ''
    },
    chartTypeChange(value) {
      this.chartType = value
      this.currentChartType = value
      this.chartLineName = this.transferChangeType(value)
      this.getSaleChart()
      this.getYesterdaySaleChart()
    },
    getSaleVal(field, noFormat = false) {
      const fieldVal = this.boardValObj[field]
      if (field === 'refund_ratio') {
        return fieldVal / 100 + '%'
      }
      return noFormat ? fieldVal : formatNumber(Math.floor(fieldVal) / 100)
    },
    getSaleChart() {
      const noTransferField = [
        'efc_order_cnt',
        'order_cnt',
        'refund_order_cnt',
        'efc_order_cnt',
        'refund_ratio'
      ]
      this.chartData = this.trend.map(item => {
        let value = !noTransferField.includes(this.currentChartType)
          ? getMoneyShow(Math.floor(item[this.currentChartType]))
          : item[this.currentChartType]
        if (this.currentChartType === 'refund_ratio') {
          value = value / 100
        }
        return {
          data: value,
          date: item.key
        }
      })
    },
    getYesterdaySaleChart() {
      const noTransferField = [
        'efc_order_cnt',
        'order_cnt',
        'refund_order_cnt',
        'efc_order_cnt',
        'refund_ratio'
      ]
      this.yesterdayChartData = this.yesterdayTrend.map(item => {
        let value = !noTransferField.includes(this.currentChartType)
          ? getMoneyShow(Math.floor(item[this.currentChartType]))
          : item[this.currentChartType]
        if (this.currentChartType === 'refund_ratio') {
          value = value / 100
        }
        return {
          data: value,
          date: item.key
        }
      })
    },
    // 滚动判断是否显示快捷滚动按钮
    handleScroll(e) {
      const element = e.target
      this.hasMoreScroll = element.scrollWidth - element.scrollLeft - element.clientWidth > 1
      this.hasScrolledLeft = element.scrollLeft > 0
    },
    checkScroll() {
      const element = this.$refs.scrollContainerRef
      if (element) {
        this.hasMoreScroll = element.scrollWidth - element.clientWidth > 0
        this.hasScrolledLeft = element.scrollLeft > 0
      }
    },
    handleScrollToRight() {
      const element = this.$refs.scrollContainerRef
      if (element) {
        const maxScroll = element.scrollWidth - element.clientWidth
        // const newScrollPosition = Math.min(element.scrollLeft + 100, maxScroll)
        const newScrollPosition = maxScroll
        element.scrollTo({
          left: newScrollPosition,
          behavior: 'smooth'
        })
      }
    },
    handleScrollToLeft() {
      const element = this.$refs.scrollContainerRef
      if (element) {
        element.scrollTo({
          left: 0,
          behavior: 'smooth'
        })
      }
    },
    handleMouseEnter(field) {
      // 更新图表类型和名称
      this.currentChartType = field

      // 更新图表数据
      this.getSaleChart()
      this.getYesterdaySaleChart()
    },
    handleMouseLeave() {
      // 恢复保存的值
      this.currentChartType = clone(this.chartType)

      // 更新图表数据
      this.getSaleChart()
      this.getYesterdaySaleChart()
    },
    openInfoDialog() {
      this.$refs.totalAmountDataInfoDialogRef.open()
    }
  }
}
</script>

<style lang="scss">
.tooltip-width-limit {
  max-width: 280px !important;
  word-break: break-all;
}

.grid-box {
  .check {
    // background: linear-gradient(to right, rgba(255, 132, 104, 0.12), #e4e4ff);
    position: relative;
    overflow: hidden;
    box-shadow: inset 0 0 1px #f2f3f5;

    &::before {
      position: absolute;
      top: -135px;
      left: -221px;
      width: 362px;
      height: 399px;
      pointer-events: none;
      background-color: #ff8368;
      border-radius: 50%;
      content: ' ';
      opacity: 0.12;
      filter: blur(75px);
    }

    &::after {
      position: absolute;
      top: 121px;
      left: 267px;
      width: 112px;
      height: 113px;
      pointer-events: none;
      background-color: #e4f4ff;
      border-radius: 50%;
      content: ' ';
      filter: blur(100px);
    }

    &.small {
      &::before {
        position: absolute;
        top: -135px;
        left: -228px;
        width: 315px;
        height: 399px;
        pointer-events: none;
        background-color: #ff8368;
        border-radius: 50%;
        content: ' ';
        opacity: 0.12;
        filter: blur(75px);
      }
    }
  }

  .sub-item:not(.check) {
    &:hover {
      background: #fafafa;
      box-shadow: inset 0 0 0.5px #f2f3f5;
    }
  }

  .w-full {
    scrollbar-width: none; // Firefox
    -ms-overflow-style: none; // IE and Edge

    &::-webkit-scrollbar {
      display: none; // Chrome, Safari, Opera
    }
  }

  &.has-more-scroll {
    // 可以在这里添加有更多内容时的样式
    // 比如添加阴影提示等
    &::after {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 24px;
      pointer-events: none;
      background: linear-gradient(to right, transparent, rgb(0 0 0 / 5%));
      content: '';
    }
  }
}

.gradient-mask {
  background: linear-gradient(90deg, rgb(255 255 255 / 0%) 0%, #fff 83.14%);
  transition: all 0.5s ease;
}

.gradient-mask-left {
  background: linear-gradient(270deg, rgb(255 255 255 / 0%) 0%, #fff 83.14%);
  transition: all 0.5s ease;
}
</style>
