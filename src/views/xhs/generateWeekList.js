import dayjs from 'dayjs'
import weekday from 'dayjs/plugin/weekday'
dayjs.extend(weekday)

export function generateWeekList() {
  try {
    // 获取当前日期所在周的上一周的周一作为结束日期
    const endDate = dayjs().startOf('week').subtract(1, 'day')
    const startDate = endDate.subtract(3, 'month')
    const weeks = [[]]
    let currentDate = startDate

    while (currentDate.isBefore(endDate) || currentDate.isSame(endDate, 'day')) {
      // 获取当前日期所在的周一
      const weekStart = currentDate.startOf('week').add(1, 'day')
      // 获取当前日期所在的周日
      const weekEnd = weekStart.add(6, 'day')

      const weekInfo = {
        label: `${weekStart.format('YYYY-MM-DD')}至${weekEnd.format('YYYY-MM-DD')}`,
        value: weekEnd.format('YYYYMMDD')
      }

      weeks[0].push(weekInfo)

      // 移动到下一周
      currentDate = weekStart.add(1, 'week')
    }

    // 倒序排列，最新的周在最前面
    weeks[0].reverse()

    return weeks
  } catch (error) {
    console.log('🚀 ~ generateWeekList ~ error:', error)
  }
}
