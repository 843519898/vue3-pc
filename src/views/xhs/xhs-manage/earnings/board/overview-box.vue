<template>
  <div>
    <div class="flex items-center justify-between border-b-1 border-b-[#f2f3f5] border-b-solid pb-16">
      <div class="text-16 font-500 leading-24 text-#111">数据概览</div>
      <div class="flex">
        <matrix-date-picker :start-date="formData.start_date" :end-date="formData.end_date" @change="datepick" />
        <div class="ml-20">
          <el-date-picker
            v-model="dateRange"
            size="small"
            type="daterange"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            class="search-input w-260"
            align="right"
            value-format="yyyy-MM-dd"
            :picker-options="pickerOptions"
            :clearable="false"
          >
          </el-date-picker>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-5 mt-16 gap-16">
      <div
        v-for="(item, index) in saleInfoList"
        :key="index"
        class="relative border-[0.5px] border-[#f2f3f5] rounded-8 border-solid bg-#f7f8fa"
      >
        <div class="relative p-16">
          <div v-for="(val, idx) in item" :key="val.formatValField">
            <img v-if="val.icon" :src="val.icon" class="absolute right-8 top-8 h-36 w-36" />
            <img v-if="val.icon" src="@cdn?bea83ed733bf" class="absolute right-8 top-52 h-6 w-32" />
            <div class="flex items-center">
              <div class="text-12 c-[#4e5969]">{{ val.name }}</div>
              <el-tooltip v-if="val.explain" effect="dark" :content="val.explain" placement="top">
                <img src="@cdn?adfc597d205d" class="ml-2 h-14 w-14" />
              </el-tooltip>
            </div>
            <div class="mt-2 flex items-center justify-between">
              <div class="num-font text-22 font-600 c-[#1d2129]">
                {{ getSaleVal(val.formatValField, val.noFormat, val.needTwo) }}
              </div>
            </div>
            <div v-if="idx === 0" class="my-16 h-1 w-full bg-[#f2f3f5]"></div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-32">
      <div class="text-16 font-500 leading-24 text-#111">数据趋势</div>
      <div class="items-center mt-16 flex">
        <div
          v-for="(item, index) in chartFilList"
          :key="index"
          class="items-center mr-16 flex cursor-pointer opacity-60"
          :class="{ 'opacity-100! font-500': item.value === chartType }"
          @click="chartTypeChange(item)"
        >
          <div class="h-8 w-8 rounded-full" :style="{ 'background-color': item.color }"></div>
          <div class="ml-4 text-14 text-#666">{{ item.name }}</div>
        </div>
      </div>
      <Echart class="h-343 w-full" :logo-size="{ width: 128, height: 52 }" :option="chartDataOptions" />
    </div>
  </div>
</template>

<script>
import matrixDatePicker from './matrix-date-picker.vue'
import { todayday } from '@/utils/date.js'
import { matrixBoardStatistical, matrixBoardChart } from '@/services/module/matrix-team.js'
import Echart from '@/components/utils/echarts'
import matrixBoardOption from '@/charts-config/pallet/matrix-board'
import { getNumberShow, getMoneyShow } from '@/utils/tools'

import dayjs from 'dayjs'
import { anyPass, gt, lt } from 'ramda'

export default {
  components: { matrixDatePicker, Echart },
  props: {
    base: {
      type: Object
    }
  },
  data() {
    return {
      dateRange: todayday(),
      formData: {
        start_date: todayday()[0],
        end_date: todayday()[1]
      },
      chartType: 'total_sales',
      chartLineColor: '#73A0FA',
      chartLineName: '总成交金额',
      total_sales: 0,
      effective_sales: 0,
      total_orders: 0,
      effective_orders: 0,
      total_estimated_commission: 0,
      effective_commission: 0,
      total_effective_commission: 0,
      effective_settle_commission: 0,
      refund_orders: 0,
      refund_rate: '-',
      saleInfoList: [
        [
          {
            name: '总成交金额',
            formatValField: 'total_sales',
            icon: require('@cdn?84d2b2ed0cb8'),
            explain: '在周期内产出付款订单的总支付金额',
            needTwo: true
          },
          {
            name: '有效成交金额',
            formatValField: 'effective_sales',
            explain: '在周期内支付订单排除已退款订单的总支付金额',
            needTwo: true
          }
        ],
        [
          {
            name: '成交订单',
            formatValField: 'total_orders',
            explain: '在筛选周期内支付订单总数',
            icon: require('@cdn?33397b35f655')
          },
          { name: '有效订单', formatValField: 'effective_orders' }
        ],
        [
          {
            name: '总佣金',
            formatValField: 'total_estimated_commission',
            icon: require('@cdn?39598152d9ad'),
            explain: '在周期内支付订单产出的佣金，未扣除了抖音平台的10%服务费和机构分成',
            needTwo: true
          },
          { name: '有效佣金', formatValField: 'total_effective_commission', needTwo: true }
        ],
        [
          {
            name: '有效佣金(扣)',
            formatValField: 'effective_commission',
            icon: require('@cdn?d4339096ad85'),
            explain: '在周期内支付且未退款的订单达人可获得的佣金，已扣除了抖音平台的10%服务费',
            needTwo: true
          },
          {
            name: '结算佣金(扣)',
            formatValField: 'effective_settle_commission',
            explain: '在周期内完成结算的订单达人可获得佣金，已扣除了抖音平台的10%服务费',
            needTwo: true
          }
        ],
        [
          { name: '退款订单', formatValField: 'refund_orders', icon: require('@cdn?f90b9db06216') },
          { name: '退款率', formatValField: 'refund_rate', noFormat: true }
        ]
      ],
      chartFilList: [
        { name: '总成交金额', color: '#73A0FA', value: 'total_sales' },
        { name: '有效成交金额', color: '#FFA071', value: 'effective_sales' },
        { name: '有效订单', color: '#7FD2B9', value: 'effective_orders' },
        { name: '有效佣金', color: '#FFC580', value: 'total_effective_commission' },
        { name: '有效佣金(扣)', color: '#F388A3', value: 'effective_commission' }
      ],
      chartData: [],
      pickerOptions: {
        disabledDate(time) {
          const t = dayjs(time).unix()
          return anyPass([lt(dayjs().subtract(0, 'days').unix()), gt(dayjs().subtract(90, 'days').unix())])(t)
        }
      }
    }
  },
  computed: {
    chartDataOptions() {
      let is24hour = false
      // 判断是否24小时制数据
      if (this.dateRange.length > 1) {
        is24hour = this.dateRange.every((i) => i === this.dateRange[0])
      }
      return matrixBoardOption(this.chartData, this.chartLineColor, this.chartLineName, is24hour)
    }
  },
  watch: {
    dateRange: {
      deep: true,
      handler(val) {
        if (val && val.length > 1) {
          this.formData.start_date = val[0]
          this.formData.end_date = val[1]
        } else {
          this.formData.start_date = ''
          this.formData.end_date = ''
        }
        this.getProductStatistical()
        this.getSaleChart()
      }
    },
    base: {
      deep: true,
      handler(val, oldVal) {
        this.getProductStatistical()
        this.getSaleChart()
      }
    }
  },
  methods: {
    matrixBoardOption,
    async chartTypeChange(item) {
      this.chartType = item.value
      this.chartLineColor = item.color
      this.chartLineName = item.name
      await this.getSaleChart()
    },
    getSaleVal(field, noFormat = false, needTwo = false) {
      return noFormat
        ? this[field]
        : needTwo
          ? getNumberShow(parseFloat(this[field]).toFixed(2))
          : getNumberShow(parseFloat(this[field]))
    },
    datepick(dateRange) {
      this.dateRange = dateRange
    },
    async getProductStatistical() {
      const {
        data: { data, errCode, errMsg }
      } = await matrixBoardStatistical({
        base: {
          ...this.base
        },
        ...this.formData
      })
      if (!errCode) {
        for (let key in data) {
          this[key] = data[key]
        }
      }
    },
    async getSaleChart() {
      const {
        data: { data, errCode }
      } = await matrixBoardChart({
        base: {
          ...this.base
        },
        ...this.formData,
        type: this.chartType
      })
      if (!errCode) {
        if (this.chartType != 'effective_orders') {
          this.chartData = data?.map((item) => {
            return {
              ...item,
              data: getMoneyShow(item.data)
            }
          })
        } else {
          this.chartData = data
        }
      } else {
        this.chartData = []
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.search-input {
  &::v-deep {
    .el-input__inner {
      padding: 0 30px 0 15px;
      background: #f2f3f5;
    }

    .el-range-input {
      background: #f2f3f5;
    }
  }

  &.el-input__inner {
    background: #f2f3f5 !important;
    border: none;
  }
}
</style>
