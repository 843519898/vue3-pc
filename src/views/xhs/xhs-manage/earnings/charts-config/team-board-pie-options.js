export default function (data) {
  return {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
      position: function (point, params, dom, rect, size) {
        // 自定义提示框位置，这里设置在鼠标位置的右下方
        return [point[0] + 10, point[1] + 10]
      }
    },
    series: [
      {
        name: '访问来源',
        type: 'pie',
        radius: ['50%', '80%'],
        center: ['50%', '50%'],
        data,
        label: {
          show: false // 关闭标注
        },
        emphasis: {
          label: {
            zIndex: 9999
          }
        }
      }
    ]
  }
}
