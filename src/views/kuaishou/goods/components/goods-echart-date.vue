<template>
  <div class="flex-1">
    <div class="items-center justify-between flex">
      <div class="items-center text-16 font-500 text-#333 flex">
        <div>数据分析</div>
      </div>
      <div class="items-center flex">
        <div
          v-for="(item, index) in dayList"
          :key="item"
          class="items-center flex"
          @click="onClick(item, index)"
        >
          <div
            class="text-14 cursor-pointer"
            :class="[
              index !== dayList.length - 1 ? 'mr-12' : '',
              state.dayType === state.dayTypeList[index] ? 'text-primary' : 'text-#333'
            ]"
          >
            {{ item }}日
          </div>
          <div v-if="index !== dayList.length - 1" class="short-line mr-12" />
        </div>
      </div>
    </div>

    <!-- 数据概览卡片 -->
    <div class="data-overview flex rounded-12 bg-#F7F9FA p-4 h-68 mt-16">
      <div
        class="overview-card flex flex-col items-center justify-center"
        :class="{ active: currentMetric === 'volume' }"
        @click="switchMetric('volume')"
      >
        <div
          class="text-18 mcds-demibold"
          :class="[currentMetric === 'volume' ? 'text-primary' : '']"
        >
          {{ getNumberShow(overviewData.volume) }}
        </div>
        <div class="text-12 text-#666" :class="[currentMetric === 'volume' ? 'text-primary' : '']">
          商品销量
        </div>
      </div>
      <div
        class="overview-card flex flex-col items-center justify-center relative"
        :class="{ active: currentMetric === 'kolNum' }"
        @click="switchMetric('kolNum')"
      >
        <div
          class="text-18 mcds-demibold"
          :class="[currentMetric === 'kolNum' ? 'text-primary' : '']"
        >
          {{ getNumberShow(overviewData.kolNum) }}
        </div>
        <div class="text-12 text-#666" :class="[currentMetric === 'kolNum' ? 'text-primary' : '']">
          推广达人数
        </div>
        <img src="@cdn?0e22b0ed4af7" class="w-28 h-18 absolute -top-2 -right-2" />
      </div>
      <div
        class="overview-card flex flex-col items-center justify-center"
        :class="{ active: currentMetric === 'orderRate' }"
        @click="switchMetric('orderRate')"
      >
        <div
          class="text-18 mcds-demibold"
          :class="[currentMetric === 'orderRate' ? 'text-primary' : '']"
        >
          {{ overviewData.orderRate }}%
        </div>
        <div
          class="text-12 text-#666"
          :class="[currentMetric === 'orderRate' ? 'text-primary' : '']"
        >
          转化率
        </div>
      </div>
    </div>

    <!-- 折线图 -->
    <div>
      <div class="mt-16 text-14">
        {{ chartTitle }}
      </div>
      <div ref="chartRef" class="w-full h-200" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, watch } from 'vue'

import { getGoodsOverview } from '@/services/modules/kuai-shou/goods.js'
import echarts from '@/utils/echarts'
import { getNumberShow } from '@/utils/tools.js'

const props = defineProps({
  goodsDetail: {
    type: Object,
    default: () => {}
  }
})

const dayList = [7, 30]
const chartRef = ref(null)
let myChart = null

const state = reactive({
  dayType: 3,
  dayTypeList: [2, 3],
  buttonIndex: 1,
  dateTime: {}
})

const currentMetric = ref('volume') // 当前选中的指标

const metricConfig = {
  volume: {
    title: '商品销量趋势',
    key: 'volume',
    format: val => val
  },
  kolNum: {
    title: '推广达人数趋势',
    key: 'kol_num',
    format: val => val
  },
  orderRate: {
    title: '转化率趋势',
    key: 'order_rate',
    format: val => Number(val).toFixed(2)
  }
}

const chartTitle = computed(() => {
  return metricConfig[currentMetric.value].title
})

const overviewData = reactive({
  volume: 0,
  kolNum: 0,
  orderRate: 0
})

let chartData = reactive({
  dailyData: []
})

const getEchartDate = async () => {
  if (!props.goodsDetail?.product_id || !props.goodsDetail?.shop_id) {
    return
  }

  const {
    data: { data }
  } = await getGoodsOverview({
    product_id: props.goodsDetail.product_id,
    shop_id: props.goodsDetail.shop_id,
    start_date: state.dateTime.start_date,
    end_date: state.dateTime.end_date
  })

  if (data) {
    // 更新概览数据
    overviewData.volume = data.dy_overview.total_volume
    overviewData.kolNum = data.dy_overview.kol_num
    overviewData.orderRate = Number(data.dy_overview.order_rate).toFixed(0)

    // 保存图表数据
    chartData.dailyData = data.daily_data
    // 更新图表
    updateChart()
  }
}

const switchMetric = metric => {
  currentMetric.value = metric
  updateChart()
}

const updateChart = () => {
  if (!myChart || !chartData.dailyData.length) return

  const config = metricConfig[currentMetric.value]
  const xData = chartData.dailyData.map(item => {
    // 格式化日期 20250128 -> 01-28
    const dateStr = item.date
    return `${dateStr.slice(4, 6)}-${dateStr.slice(6, 8)}`
  })
  const yData = chartData.dailyData.map(item => config.format(item[config.key]))

  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: params => {
        const data = params[0]
        return `${data.name}<br/>${config.title.slice(0, -2)}: ${data.value}`
      }
    },
    grid: {
      top: '10%',
      left: '0%',
      right: '4%',
      bottom: '0%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: xData,
      axisLine: {
        lineStyle: {
          color: '#E5E6EB'
        }
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: false
      },
      splitLine: {
        lineStyle: {
          color: '#E5E6EB',
          type: 'dashed'
        }
      }
    },
    series: [
      {
        data: yData,
        type: 'line',
        smooth: true,
        itemStyle: {
          color: '#FF7752'
        },
        lineStyle: {
          color: '#FF7752'
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 0,
                color: 'rgba(255, 119, 82, 0.3)'
              },
              {
                offset: 1,
                color: 'rgba(255, 119, 82, 0)'
              }
            ]
          }
        }
      }
    ]
  }

  myChart.setOption(option)
}

const currentDay = computed(() => {
  return dayList[state.buttonIndex]
})

const onClick = (val, index) => {
  state.dateTime = {
    start_date: lastNDay(val)[0],
    end_date: lastNDay(val)[1],
    day: val
  }
  state.dayType = state.dayTypeList[index]
  state.buttonIndex = index
  getEchartDate()
}

// 获取前N天的日期范围
const lastNDay = n => {
  const end = new Date()

  // 将结束日期往前推1天
  end.setTime(end.getTime() - 3600 * 1000 * 24 * 1)

  // 开始日期是从结束日期往前推 (n-1) 天，这样可以保证开始到结束正好是n天
  const start = new Date(end.getTime() - 3600 * 1000 * 24 * (n - 1))

  return [start.toISOString().split('T')[0], end.toISOString().split('T')[0]]
}

onMounted(() => {
  if (chartRef.value) {
    myChart = echarts.init(chartRef.value)
  }
})

watch(
  () => props.goodsDetail,
  newVal => {
    if (newVal && newVal.product_id && newVal.shop_id) {
      // 初始化时默认设置时间范围 (默认选中dayList[1]，即30日)
      const defaultIndex = 1
      const defaultDay = dayList[defaultIndex]

      state.dateTime = {
        start_date: lastNDay(defaultDay)[0],
        end_date: lastNDay(defaultDay)[1],
        day: defaultDay
      }
      state.dayType = state.dayTypeList[defaultIndex]
      state.buttonIndex = defaultIndex

      getEchartDate()
    }
  },
  { immediate: true }
)
</script>

<style scoped lang="scss">
.data-overview {
  .overview-card {
    flex: 1;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background: #f5f5f5;
    }

    &.active {
      border-radius: 10px;
      background: #fff;
    }
  }
}

.short-line {
  width: 1px;
  height: 12px;
  background: #e5e6eb;
}
</style>
