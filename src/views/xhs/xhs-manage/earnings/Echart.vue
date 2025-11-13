<template>
  <div ref="chartRef" class="trend-chart" style="width: 100%; height: 335px" />
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'

import { LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components'
import * as echarts from 'echarts'
import { CanvasRenderer } from 'echarts/renderers'

// 注册必要的ECharts组件
echarts.use([TitleComponent, TooltipComponent, GridComponent, LineChart, CanvasRenderer])

const props = defineProps({
  option: {
    type: Object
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
  if (!chartInstance) return
  chartInstance.setOption(props.option)
}

// 监听窗口大小变化，重新渲染图表
const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize()
  }
}

// 监听数据变化，更新图表
watch(
  () => props.option,
  (nv, ov) => {
    if (nv?.series.length !== ov?.series.length) {
      chartInstance?.clear()
    }
    updateChart()
  },
  { deep: true, immediate: true }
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
