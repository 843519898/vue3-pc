<template>
  <div ref="chartRef" class="trend-chart" :style="{ width: width + 'px', height: height + 'px' }" />
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

import { LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components'
import * as echarts from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'

// 注册必要的ECharts组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, LineChart, CanvasRenderer])

const props = defineProps({
  // 销量数据数组 [{date: "20250127", volume: 813}, ...]
  dailyData: {
    type: Array,
    default: () => []
  },
  // 图表宽度
  width: {
    type: Number,
    default: 180
  },
  // 图表高度
  height: {
    type: Number,
    default: 50
  },
  // 趋势线颜色
  lineColor: {
    type: String,
    default: '#FF5628'
  }
})

const chartRef = ref(null)
let chartInstance = null

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return

  // 销毁已存在的图表实例
  if (chartInstance) {
    chartInstance.dispose()
  }

  // 创建新的图表实例
  chartInstance = echarts.init(chartRef.value)
  updateChart()
}

// 更新图表数据
const updateChart = () => {
  if (!chartInstance || !props.dailyData || !props.dailyData.length) return

  // 准备图表数据
  const dates = []
  const values = []

  // 按日期升序排序
  const sortedData = [...props.dailyData].sort((a, b) => {
    return (
      new Date(a.date.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3')) -
      new Date(b.date.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3'))
    )
  })

  sortedData.forEach(item => {
    // 格式化日期 20250127 -> 01-27
    const formattedDate = item.date.substring(4, 6) + '-' + item.date.substring(6, 8)
    dates.push(formattedDate)
    values.push(item.volume)
  })

  // 设置图表配置
  const option = {
    grid: {
      top: 5,
      right: 5,
      bottom: 5,
      left: 5,
      containLabel: false
    },
    xAxis: {
      type: 'category',
      data: dates,
      show: false
    },
    yAxis: {
      type: 'value',
      show: false
    },
    // tooltip: {
    //   trigger: 'axis',
    //   formatter: function(params) {
    //     const data = params[0];
    //     return `${data.name}<br/>销量: ${data.value}`;
    //   }
    // },
    series: [
      {
        data: values,
        type: 'line',
        smooth: true,
        symbol: 'none',
        lineStyle: {
          color: props.lineColor,
          width: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: props.lineColor + '50' // 半透明色
            },
            {
              offset: 1,
              color: props.lineColor + '05' // 几乎透明
            }
          ])
        }
      }
    ]
  }

  chartInstance.setOption(option)
}

// 监听窗口大小变化，重新渲染图表
const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize()
  }
}

// 监听数据变化，更新图表
watch(
  () => props.dailyData,
  () => {
    updateChart()
  },
  { deep: true }
)

// 生命周期钩子
onMounted(() => {
  initChart()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose()
    chartInstance = null
  }
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.trend-chart {
  width: 100%;
  height: 100%;
}
</style>
