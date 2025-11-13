import dayjs from 'dayjs'

/***
 * 今天
 * @returns {*[]}
 */
export function todayday() {
  let start = dayjs().format('YYYY-MM-DD')
  let end = dayjs().format('YYYY-MM-DD')
  return [start, end]
}

/***
 * 昨天
 * @returns {*[]}
 */
export function yesterday() {
  let start = dayjs().subtract(1, 'days').format('YYYY-MM-DD')
  let end = dayjs().subtract(1, 'days').format('YYYY-MM-DD')
  return [start, end]
}

/***
 *
 * @param n 最近n天
 * @param today 是否包含今天
 * @returns {*[]}
 */
export function lastNDay(n, today = false, first = true) {
  let end = dayjs()
    .subtract(today ? 0 : 1, 'days')
    .format('YYYY-MM-DD')
  let start = dayjs()
    .add(first ? 0 : 1, 'days')
    .subtract(n, 'days')
    .format('YYYY-MM-DD')
  return [start, end]
}

/***
 *
 * @param n 第n天的第1秒
 * @returns {*[]}
 */
export function startDaySecond(n) {
  let start = dayjs(n).hour(0).minute(0).second(0)
  return start
}

/***
 *
 * @param n 第n天的最后1秒
 * @returns {*[]}
 */
export function endDaySecond(n) {
  let end = dayjs(n).hour(23).minute(59).second(59)
  return end
}

/***
 *
 * @param 返回的是时间戳
 * @param n 最近n天
 * @param today 是否包含今天
 * @returns {*[]}
 */
export function lastNDayStamp() {
  let [start, end] = lastNDay(...arguments)
  return [startDaySecond(start), endDaySecond(end)]
}

/***
 *
 * @param n 未来近n天
 * @param today 是否包含今天
 * @returns {*[]}
 */
export function featureNDay(n) {
  let end = dayjs().add(n, 'day').format('YYYY-MM-DD HH:mm:ss')
  let start = dayjs().format('YYYY-MM-DD HH:mm:ss')
  return [start, end]
}
