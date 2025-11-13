/* eslint-disable */
// 引入 echarts 核心模块
import * as echarts from 'echarts/core'

// 引入图表类型，根据需要添加
import { BarChart, LineChart, PieChart, ScatterChart, EffectScatterChart, CustomChart } from 'echarts/charts'

// 引入提示框、标题、直角坐标系、数据集、内置数据转换器等组件
import { TitleComponent, TooltipComponent, GridComponent, DatasetComponent, TransformComponent, LegendComponent, ToolboxComponent, DataZoomComponent, GraphicComponent, MarkAreaComponent, MarkPointComponent, MarkLineComponent } from 'echarts/components'

// 引入 Canvas 渲染器
import { CanvasRenderer } from 'echarts/renderers'

// 注册必需的组件
echarts.use([
  BarChart,
  LineChart,
  PieChart,
  ScatterChart,
  EffectScatterChart,
  CustomChart,
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  LegendComponent,
  ToolboxComponent,
  DataZoomComponent,
  GraphicComponent,
  MarkAreaComponent,
  MarkPointComponent,
  MarkLineComponent,
  CanvasRenderer
])

export default echarts
