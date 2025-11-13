<template>
  <div v-loading="data.isLoadEchart" class="h-full w-full">
    <div ref="chartBoxRef" class="full" />
  </div>
</template>
<script>
import watermark from '@cdn?5b1244336864'
import { mergeDeepLeft } from 'ramda'

export default defineComponent({
  name: 'Echarts',
  props: {
    option: {
      type: Object,
      required: true
    },
    resize: {
      type: Boolean
    }
  },
  emits: ['onClick', 'setOption', 'echartsInit'],
  setup(props, ctx) {
    const data = reactive({
      waitInitResolve: null,
      isInit: false,
      isLoadEchart: false,
      isDestroyed: false,
      resolve: null
    })
    const chart = shallowRef()
    const echarts = shallowRef()
    const chartBoxRef = ref(null)

    onMounted(() => {
      loadEchart()
      setChart()
      bindEvent()
    })

    onBeforeUnmount(() => {
      data.isDestroyed = true
      unBindEvent()
    })

    watch(
      () => props.option,
      () => {
        setChart()
      },
      { deep: true }
    )

    async function loadEchart() {
      try {
        data.isLoadEchart = true
        // 在headless环境下不加载百度图表插件
        if (navigator.webdriver) {
          return
        }
        const [echartsData] = await Promise.all([
          import('echarts/lib/echarts'),
          import('echarts/lib/chart/line'),
          import('echarts/lib/chart/bar'),
          import('echarts/lib/chart/scatter'),
          import('echarts/lib/chart/pie'),
          import('echarts/lib/chart/custom'),
          import('echarts/lib/chart/effectScatter'),
          import('echarts/lib/component/tooltip'),
          import('echarts/lib/component/legend'),
          import('echarts/lib/component/graphic'),
          import('echarts/lib/component/grid'),
          import('echarts/lib/component/axisPointer'),
          import('echarts/lib/component/timeline'),
          import('echarts/lib/component/title'),
          import('echarts/lib/component/markArea'),
          import('echarts/lib/component/markPoint'),
          import('echarts/lib/component/markLine'),
          import('echarts/lib/chart/treemap'),
          import('echarts/lib/component/dataZoom'),
          import('echarts/lib/component/toolbox')
        ])
        // echarts.registerMap('china', china)
        echarts.value = echartsData
        onInit()
      } catch (e) {
        console.log(e)
      } finally {
        data.isLoadEchart = false
      }
    }

    function onInit() {
      data.isInit = true
      if (data.waitInitResolve) {
        data.waitInitResolve(true)
      }
    }

    async function setChart() {
      // let chart
      await waitInit()
      if (data.isDestroyed) {
        return
      }
      if (chart.value == null) {
        chart.value = echarts.value.init(chartBoxRef.value)
        ctx.emit('echartsInit', chart.value)
        // chart.value = chart
      }
      addGraphic(toRaw(props.option))
      chart.value.setOption(toRaw(props.option), true)
      ctx.emit('setOption', chart.value)
      const xData = chart.value?.getOption()?.xAxis?.[0]?.data || []
      if (xData.length > 0) {
        data.resolve(true)
      }
      chart.value.on('click', params => {
        ctx.emit('onClick', params)
      })
    }

    function addGraphic(option) {
      const grid = option.grid instanceof Array ? option.grid[0] : option.grid
      const logo = option.logo || {}

      const left = logo?.left || parseInt(grid?.left || 0)
      const bottom = logo?.bottom || parseInt(grid?.bottom || 0)

      const graphic = {
        type: 'image',
        id: 'logo',
        silent: true,
        left: `${left + 80}px`,
        bottom: `${bottom + 60}px`,
        z: 100,
        cursor: 'auto',
        style: {
          image: option.graphicImg ?? watermark,
          width: 80,
          height: 42,
          option: 1
        }
      }
      if (option) {
        if (option?.graphic) {
          if (Array.isArray(option.graphic)) {
            for (let i = 0; i < option.graphic.length; i++) {
              option.graphic[i] = mergeDeepLeft(option.graphic[i], graphic)
            }
          } else {
            option.graphic = mergeDeepLeft(option.graphic, graphic)
          }
        } else {
          option.graphic = graphic
        }
      }
      return option
    }

    function waitInit() {
      return new Promise(resolve => {
        data.waitInitResolve = resolve
        if (data.isInit) {
          resolve(true)
        }
      })
    }
    function initEnd(params) {
      return new Promise(resolve => {
        data.resolve = resolve
      })
    }
    function windowResize() {
      if (echarts.value) {
        chart.value.resize()
      }
    }

    ctx.expose({ windowResize, initEnd })

    function bindEvent() {
      if (props.resize) {
        window.addEventListener('resize', windowResize)
      }
    }

    function unBindEvent() {
      if (props.resize) {
        window.removeEventListener('resize', windowResize)
      }
    }

    return { data, chartBoxRef }
  }
})
</script>
<style lang="scss">
.full {
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}
</style>
