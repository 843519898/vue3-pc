import * as echarts from 'echarts/core'
import { it, _ } from 'partial-application.macro'
import { map, sort, ascend, uniq, includes, evolve, forEach } from 'ramda'

import { formatNumber, getNumberShow } from '@/utils/tools'

export default function (data = [], name = '', yesterdayData = []) {
  // const date = data |> map(data.date) |> map(formatUnixTime(_, 'MM/DD'))
  const date = []
  const count1 = []
  const count2 = []
  const typeName = name
  data.forEach(item => {
    count1.push(item.data)
  })
  yesterdayData.forEach(item => {
    count2.push(item.data)
    let time = formatDate(item.date)
    // 24小时制 不足位补:00
    if (time.length === 2) {
      time = time + ':00'
    }
    if (time === '23:00') {
      time = ''
    }
    date.push(time)
  })
  const minAll1 = []
  const min1 = sort(ascend(it), count1)
  minAll1.push(min1[0])
  return {
    grid: {
      left: '5%',
      right: '5%',
      top: '10%',
      bottom: '15%'
    },
    legend: {
      show: true,
      bottom: '0%',
      left: 'center',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 26,
      icon: 'circle',
      textStyle: {
        color: '#4E5969',
        fontSize: 14
      }
    },
    tooltip: {
      trigger: 'axis',
      formatter: function (params, indexr) {
        let res = params[0].name === '' ? '23:00' : params[0].name + ' ' + name
        const index = params[0].dataIndex
        for (let i = 0; i < params.length; i++) {
          res +=
            '<br>' + params[i].marker + params[i].seriesName + ': ' + formatNumber(params[i].data)
        }
        return res
      }
    },
    color: ['#FFA071', '#7FD2B9'],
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
        // min: minAll1[0],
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
        name: '昨天',
        symbol: 'none',
        itemStyle: {
          color: '#7FD2B9'
        },
        data: count2,
        type: 'line',
        smooth: true,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: 'rgba(127, 210, 185, 0.3)'
            },
            {
              offset: 1,
              color: 'rgba(255, 255, 255, 1)'
            }
          ])
        }
      },
      {
        name: '今天',
        symbol: 'none',
        itemStyle: {
          color: '#FFA071'
        },
        data: count1,
        type: 'line',
        smooth: true,
        legendSelectable: false,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: 'rgba(255, 160, 113, 0.3)'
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
