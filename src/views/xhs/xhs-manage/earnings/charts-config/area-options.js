import * as echarts from 'echarts/core'
import { map, sort, ascend, uniq, includes, evolve, forEach } from 'ramda'

import { formatNumber, getNumberShow } from '@/utils/tools'

export default function (data = [], color = '#73A0FA', name = '', is24hour = false) {
  // const date = data |> map(data.date) |> map(formatUnixTime(_, 'MM/DD'))
  const date = []
  const count1 = []
  const typeName = name
  data.forEach(item => {
    count1.push(item.data)
    let time = formatDate(item.date)
    // 24小时制 不足位补:00
    if (is24hour && time.length === 2) {
      time = time + ':00'
    }
    if (time === '23:00' && is24hour) {
      time = ''
    }
    date.push(time)
  })
  return {
    grid: {
      left: '5%',
      right: '5%',
      top: '10%',
      bottom: '10%'
    },
    tooltip: {
      trigger: 'axis',
      formatter: function (params, indexr) {
        let res = params[0].name === '' && is24hour ? '23:00' : params[0].name
        const index = params[0].dataIndex
        for (let i = 0; i < params.length; i++) {
          res +=
            '<br>' + params[i].marker + params[i].seriesName + ': ' + formatNumber(params[i].data)
        }
        return res
      }
    },
    color: ['#CC97FF', '#88DB36', '#60BFFF', '#FF7C89'],
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: date,
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#999',
        fontSize: 12,
        showMaxLabel: true,
        showMinLabel: true
      },
      axisLine: {
        lineStyle: {
          color: '#E8EBF1',
          type: 'solid'
        }
      }
    },
    yAxis: [
      {
        nameTextStyle: {
          color: '#999',
          fontWeight: '400',
          padding: [0, 0, 0, 0]
        },
        minInterval: 1,
        type: 'value',
        axisLabel: {
          formatter: getNumberShow,
          color: '#999',
          fontSize: 12
        },
        axisTick: {
          show: false
        },
        axisLine: {
          lineStyle: {
            color: '#E8EBF1'
          }
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#E8EBF1'
          }
        }
      }
    ],
    series: [
      {
        name: typeName,
        itemStyle: {
          color: color,
          opacity: data.length > 1 ? 0 : 1
        },
        data: count1,
        type: 'line',
        smooth: true,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: '#FFE2D4'
            },
            {
              offset: 1,
              color: 'rgba(255, 255, 255, 1)'
            }
          ])
        }
      }
    ]
  }
}

function formatDate(val) {
  return val.replace(/^(\d{4})(\d{2})(\d{2})$/, '$2/$3')
}
