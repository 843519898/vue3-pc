import match from 'babel-plugin-proposal-pattern-matching/match'
import dayjs from 'dayjs'
import { assoc, converge, insert, keys, values, zipWith, isNil } from 'ramda'

import { getQiepianHref } from '@/common/config'

import { getEnv } from '../utils/env'

/*判断字段值是否为空*/
export function isNotData(n) {
  if (n === undefined) {
    return true
  }
  return n == -2147483648
}

export function timeStamp() {
  return Math.floor(new Date().getTime() / 1000)
}

export function isBeforeTime(a, b = timeStamp()) {
  return dayjs(a).isBefore(dayjs(b))
}

export function promiseValidate(form) {
  return new Promise((resolve, reject) => {
    form.validate(resolve)
  })
}

export function promiseValidateField(form, arr) {
  return new Promise((resolve, reject) => {
    form.validateField(arr, err => {
      if (!err) {
        resolve(true)
      } else {
        resolve(false)
      }
    })
  })
}

export function trimAll(num) {
  return typeof num == 'string' ? num.replace(/\s*/g, '') : num.toString().replace(/\s*/g, '')
}

export function formatTellShow(t) {
  let n = trimAll(t)

  if (n.substring(7, 11)) {
    return `${n.substring(0, 3)} ${n.substring(3, 7)} ${n.substring(7, 11)}`
  } else if (n.substring(3, 7)) {
    return `${n.substring(0, 3)} ${n.substring(3, 7)}`
  } else {
    return `${n.substring(0, 3)}`
  }
}

export function getUnixTime(t) {
  return dayjs(t).unix()
}

export function formatUnixTime(t, fmt = 'YYYY-MM-DD HH:mm') {
  return dayjs(t * 1000).format(fmt)
}

export function formatHourMinute(t, fmt = 'HH:mm') {
  return dayjs(t).format(fmt)
}

export function formatTime(t, fmt = 'YYYY-MM-DD HH:mm') {
  return dayjs(t).format(fmt)
}

export function formatShowTime(t, fmt = 'YYYY/MM/DD HH:mm') {
  return dayjs(t).format(fmt)
}

export function tranformTimeNode(t, fmt = 'YYYY-MM-DD HH:mm') {
  return formatTime(dayjs().hour(t), fmt)
}

export function getShowTrackType(t) {
  if (t.track_type == '1') {
    return '即时监控'
  } else {
    if (t.is_mine == 1) {
      return '发文监控'
    } else {
      return '预约监控'
    }
  }
}

export function getShowTrackTime(t) {
  let map = {
    '24h': '24小时',
    '48h': '48小时',
    '72h': '72小时',
    '7d': '7天'
  }
  return map[t]
}

/*根据开始时间和结束时间计算总共几个小时*/
export function getHourLength(start, end) {
  let s = dayjs(start).unix()
  let e = dayjs(end).unix()
  let d = (e - s) / 3600
  return Math.ceil(d)
}

/*根据开始时间和结束时间计算总共几个分钟*/
export function getMinuteLength(start, end) {
  let s = dayjs(start * 1000).unix()
  let e = dayjs(end * 1000).unix()
  let d = (e - s) / 60
  return Math.ceil(d)
}

//将秒数转换为时分秒中文格式
export function formatSeconds(value, isZer = true, showSecond = false, m = true) {
  //m为显示的两种格式，即0′0′′或时分秒
  var time = parseInt(value)
  var second = 0 // 秒
  var minute = 0 // 分
  var hour = 0 // 小时
  var day = 0 // 天
  var result = ''
  if (time == 0) {
    result = isZer ? '--' : m ? 0 : '0′0′′'
  } else {
    if (time > 60) {
      minute = parseInt(time / 60)
      second = parseInt(time % 60)
      if (minute > 60) {
        hour = parseInt(minute / 60)
        minute = parseInt(minute % 60)
      }
      if (hour > 24) {
        day = parseInt(hour / 24)
        hour = parseInt(hour % 24)
      }
    } else {
      second = time
    }
    if (m) {
      if (second > 0 && showSecond) {
        result = '' + parseInt(second) + '秒' + result
      }
      if (minute > 0) {
        result = '' + parseInt(minute) + '分' + result
      }
      if (hour > 0) {
        result = '' + parseInt(hour) + '小时' + result
      }
      if (day > 0) {
        result = '' + parseInt(day) + '天' + result
      }
    } else {
      if (second > 0) {
        result = '' + parseInt(second) + '′′' + result
      }
      if (minute > 0) {
        result = '' + parseInt(minute) + '′' + result
      }
      if (hour > 0) {
        result = '' + parseInt(hour) + ':' + result
      }
    }
  }
  return result
}

export function formatHourMinEnText(second) {
  let h = parseInt(second / 3600)
  let min = parseInt((second / 60) % 60)

  let hour_text = h > 0 ? `${h}h ` : ''
  let minute_text = min > 0 ? `${min}min` : ''

  return hour_text + minute_text || 0
}

export function splitNumber(n) {
  if (n < 1000) {
    return n
  } else {
    let s = n.toString()
    return insert(1, ',', s).join('')
  }
}

/*数字转换*/
export function getNumberShow(n) {
  if (n == '-') {
    return '-'
  }
  if (isNotData(n)) {
    return '-'
  }
  if (n < 0) {
    return `-${getNumberShow(-n)}`
  }
  if (n < 10000) {
    return splitNumber(n)
  } else if (n < 100000000) {
    let w = n / 10000
    return `${splitNumber(Math.round(w * 10) / 10)}w`
  } else {
    let w = n / 100000000
    return `${splitNumber(Math.round(w * 100) / 100)}亿`
  }
}

/*百分比转换*/
export function toPercent(point, errStr) {
  try {
    let str = Number(point * 100).toFixed(2)
    str += '%'
    return str
  } catch (e) {
    return errStr
  }
}

/*数字转换 w:保留两位小数*/
export function getNumberShowToFixed(n) {
  if (isNotData(n)) {
    return '-'
  }
  if (n < 0) {
    return `-${getNumberShow(-n)}`
  }
  if (n < 10000) {
    return splitNumber(n)
  } else if (n < 100000000) {
    let w = n / 10000
    return `${splitNumber(Math.round(w * 100) / 100)}w`
  } else {
    let w = n / 100000000
    return `${splitNumber(Math.round(w * 100) / 100)}亿`
  }
}

export function getNumberShowChinese(n) {
  if (n < 0) {
    return `-${getNumberShowChinese(-n)}`
  }
  if (n < 10000) {
    if (n < 1000) {
      return n
    } else {
      let s = n.toString()
      return insert(1, ',', s).join('')
    }
  } else if (n < 100000000) {
    let w = n / 10000
    return `${Math.round(w * 10) / 10}万`
  } else {
    let w = n / 100000000
    return `${Math.round(w * 10) / 10}亿`
  }
}

export function getNumberNoW(n) {
  if (isNotData(n)) {
    return '-'
  }
  if (n < 0) {
    return `-${getNumberNoW(-n)}`
  }
  return (n || 0).toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,')
}

export function formatPrice(num, fixed = 2) {
  if (isNotData(num)) {
    return '-'
  }

  if (typeof num == 'string') {
    let num1 = parseFloat(num)
    if (isNaN(num1)) {
      return num
    } else {
      num = num1
    }
  }
  return num.toFixed(fixed).replace(/\d{1,3}(?=(\d{3})+(\.\d*)?$)/g, '$&,')
}

export function obj2arr(keyName, obj) {
  return converge(zipWith(assoc(keyName)), [keys, values])(obj)
}

/*转换时间单位*/
export function formatRangeTime(t) {
  if (t < 24) {
    return `${t}小时`
  } else {
    return `${Math.round(t / 24)}天`
  }
}

/*分转换成元*/
export function getMoneyShow(t) {
  let money = t / 100
  return money.toFixed(2)
}

/*保留两位小数*/
export function keepTwoFloat(t) {
  if (isNotData(t)) {
    return '-'
  }

  let num = parseFloat(t)
  return num.toFixed(2)
}

// 验证是否有效手机号
export function isValidPhone(phone) {
  const reg = /^1[3-9]\d{9}$/
  return reg.test(phone)
}

/*根据年份计算年龄*/
export function getAgerShow(t) {
  let brYear = parseInt(dayjs(t).format('YYYY'))
  let nowYear = parseInt(dayjs().format('YYYY'))
  let age = nowYear - brYear
  return age
}

const minWidth = 767

export function isMobileInMediaSize() {
  return window.screen.width < minWidth
}

/*判断是否是移动端
 * 优先判断UA-如果UA不在移动端列表，那就不是移动端
 * 如果UA在移动端列表，那么进一步判断尺寸
 * */
export function isMobile() {
  if (/iPad/.test(navigator.userAgent)) {
    return false
  }
  if (/(iPhone|iPod|iOS)/i.test(navigator.userAgent) || /(Android)/i.test(navigator.userAgent)) {
    return true
  } else {
    return false
  }
}

/*判断是否是微信浏览器*/
export function isWeixin() {
  //window.navigator.userAgent属性包含了浏览器类型、版本、操作系统类型、浏览器引擎类型等信息，这个属性可以用来判断浏览器类型
  let ua = window.navigator.userAgent.toLowerCase()
  //通过正则表达式匹配ua中是否含有MicroMessenger字符串
  if (ua.match(/MicroMessenger/i) == 'micromessenger') {
    return true
  } else {
    return false
  }
}

/*配合seo用来判断请求是否完成*/
export function ajaxDone() {
  console.log('ajax-done')
}

/*修改title*/
export function changeTitle(t) {
  document.getElementsByTagName('title')[0].innerText = t
}

/*修改description*/
export function changeDescription(t) {
  document.querySelector('meta[name="description"]').setAttribute('content', t)
}

/*修改keywords*/
export function changeKeyWords(t) {
  document.querySelector('meta[name="keywords"]').setAttribute('content', t)
}

/*限制字符串的长度*/
export function limitStrLength(t) {
  if (t.length > 200) {
    let srtLh = t.slice(0, 201)
    return srtLh
  } else {
    return t
  }
}

/*解决抖音号为空的情况*/
export function judgeUniqueId(obj) {
  if (obj.unique_id != '') {
    return obj.unique_id
  } else if (obj.short_id != '') {
    return obj.short_id
  } else {
    return obj.author_id
  }
}

/*判断是否是pc端*/
export function isPc() {
  var ua = navigator.userAgent
  var isWindowsPhone = /(?:Windows Phone)/.test(ua)
  var isSymbian = /(?:SymbianOS)/.test(ua) || isWindowsPhone
  var isAndroid = /(?:Android)/.test(ua)
  var isFireFox = /(?:Firefox)/.test(ua)
  var isChrome = /(?:Chrome|CriOS)/.test(ua)
  var isTablet =
    /(?:iPad|PlayBook)/.test(ua) ||
    (isAndroid && !/(?:Mobile)/.test(ua)) ||
    (isFireFox && /(?:Tablet)/.test(ua))
  var isPhone = /(?:iPhone)/.test(ua) && !isTablet
  var isPcd = !isPhone && !isAndroid && !isSymbian
  return isPcd
}

export function isNotChrome() {
  const ua = navigator.userAgent
  if (/Safari/.test(ua) && !/Chrome/.test(ua)) {
    return true
  }
  const notChrome = [
    'Firefox',
    'Opera',
    'Edge',
    'Edg',
    'Trident',
    'QQBrowser',
    'MetaSr',
    'Maxthon',
    'LBBROWSER',
    '2345Explorer'
  ].some(item => ua.includes(item))
  return notChrome
}

export const isChrome = () => /(?:Chrome|CriOS)/.test(navigator.userAgent)

/*小数取整*/
export function getParseInt(t) {
  var num = parseInt(t)
  return num
}

/*转换率格式化*/
export function getConversionRate(t, isPo = false) {
  if (isNotData(t)) {
    return '-'
  }
  var num = t * 100

  if (num == Infinity) {
    return '-'
  }

  return `${num.toFixed(2)}${isPo ? '%' : ''}`
}

/*奇偶判断*/
export function isEven(num) {
  if (num % 2 == 0) {
    return false
  } else {
    return true
  }
}

/*处理文字超过n时省略*/
export function wordOmit(num, word) {
  let res = ''
  if (word.length > num) {
    res = word.slice(0, num) + '...'
  } else {
    res = word
  }
  return res
}

/*电子邮箱验证*/
export function isEmail(mail) {
  let filter = new RegExp('^([a-zA-Z0-9_\\.\\-])+\\@(([a-zA-Z0-9\\-])+\\.)+([a-zA-Z0-9]{2,4})+$')
  if (filter.test(mail)) {
    return true
  } else {
    return false
  }
}

/*今天和非今天的时间显示*/
export function isUpdateToday(t) {
  let time = ''
  let today = dayjs().startOf('day').unix()
  if (t > today) {
    time = formatSeconds(dayjs().unix() - t) + '前'
  } else {
    time = formatUnixTime(t, 'YYYY.MM.DD')
  }
  return time
}

export function formatDecimal(num, decimal) {
  num = num.toString()
  let index = num.indexOf('.')
  if (index !== -1) {
    num = num.substring(0, decimal + index + 1)
  } else {
    num = num.substring(0)
  }
  return parseFloat(num).toFixed(decimal)
}

export function getRemChartsPx(n) {
  let w = document.documentElement.clientWidth
  return (n / 1920) * w
}

/*身份证号码验证*/
export function isCardId(id) {
  let filter = new RegExp('^(^\\d{15}$)|(^\\d{18}$)|(^\\d{17}(\\d|X|x)$)')
  if (filter.test(id)) {
    return true
  } else {
    return false
  }
}

// Echart 设置字体大小
export function fontSize(res) {
  let docEl = document.documentElement
  let clientWidth =
    window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
  if (!clientWidth) return
  let fontSize = 100 * (clientWidth / 1920)
  return res * fontSize
}

// Echart 设置字体大小
export function fontSize2(res) {
  let docEl = document.documentElement
  let clientWidth =
    window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
  if (!clientWidth) return
  let fontSize = 100 * (clientWidth / 1920)
  return (res * fontSize) / 100
}

export function solveCdnImgUrlResize(w, url) {
  if (!url) {
    return url
  }
  let l = ''
  if (url.indexOf('?') == -1) {
    l = '?'
  } else {
    l = '&'
  }
  return `${url}${l}x-oss-process=image/resize,w_${2 * w}`
}

/*demo触发权限时，弹出绑定抖音号提示弹窗*/
export function reAuthWhenNoPermission() {
  //TODO
  // Vue.prototype.$message.warning({
  //   message: '示例账号，仅做功能样式演示，如需正常使用，请扫码授权抖音号进行体验',
  //   customClass: 'message-override'
  // })
}

/**
 * 颜色转为rgb
 */
export function colorToRgb(sColor) {
  sColor = sColor.toLowerCase()
  const reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/
  // 如果是16进制颜色
  if (sColor && reg.test(sColor)) {
    if (sColor.length === 4) {
      var sColorNew = '#'
      for (var i = 1; i < 4; i += 1) {
        sColorNew += sColor.slice(i, i + 1).concat(sColor.slice(i, i + 1))
      }
      sColor = sColorNew
    }
    //处理六位的颜色值
    var sColorChange = []
    for (let i = 1; i < 7; i += 2) {
      sColorChange.push(parseInt('0x' + sColor.slice(i, i + 2)))
    }
    return sColorChange
  }
  return sColor
}

//JS 获取 URL参数
export function getQueryVariable(variable) {
  let query = window.location.search.substring(1)
  let arr = query.split('&')
  for (let i = 0; i < arr.length; i++) {
    let pair = arr[i].split('=')
    if (pair[0] == variable) {
      return pair[1]
    }
  }
  return ''
}

// 打开切片pc首页
export function openQiepianPC() {
  window.open(getQiepianHref())
}

// 分秒针换算时间
export function sec2Time(s) {
  if (!s) {
    return '--'
  }
  let h
  h = Math.floor(s / 60)
  s = s % 60
  h += ''
  s += ''
  const sf = +s < 10 ? '0' + s.split('.')[0] : s.split('.')[0]
  if (h != 0) {
    return h + '分钟' + sf + '秒'
  } else {
    return sf + '秒'
  }
}

// 删除url中某个参数,并跳转
export function funcUrlDel(name) {
  var loca = window.location
  var baseUrl = loca.origin + loca.pathname + '?'
  var query = loca.search.substr(1)
  if (query.indexOf(name) > -1) {
    var obj = {}
    var arr = query.split('&')
    for (var i = 0; i < arr.length; i++) {
      arr[i] = arr[i].split('=')
      obj[arr[i][0]] = arr[i][1]
    }
    delete obj[name]
    var url =
      baseUrl +
      JSON.stringify(obj)
        // eslint-disable-next-line no-useless-escape
        .replace(/[\"\{\}]/g, '')
        // eslint-disable-next-line no-useless-escape
        .replace(/\:/g, '=')
        // eslint-disable-next-line no-useless-escape
        .replace(/\,/g, '&')
    return url
  }
}

// kb 转换 mb
export function kbToMb(k) {
  if (!k) return '-'
  let mb = k / 1024
  if (mb > 1) {
    mb = mb.toFixed(1)
    mb = parseFloat(mb)
    return splitNumber(mb) + 'Mb'
  } else {
    return splitNumber(k) + 'Kb'
  }
}

/**
 * 压缩图片
 *@param img 被压缩的img对象
 * @param type 压缩后转换的文件类型
 * @param mx 触发压缩的图片最大宽度限制
 * @param mh 触发压缩的图片最大高度限制
 */
export function compressImg(img, type, mx, mh) {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    const { width: originWidth, height: originHeight } = img
    // 最大尺寸限制
    const maxWidth = mx
    const maxHeight = mh
    // 目标尺寸
    let targetWidth = originWidth
    let targetHeight = originHeight
    if (originWidth > maxWidth || originHeight > maxHeight) {
      if (originWidth / originHeight > 1) {
        //  宽图片
        targetWidth = maxWidth
        targetHeight = Math.round(maxWidth * (originHeight / originWidth))
      } else {
        // 高图片
        targetHeight = maxHeight
        targetWidth = Math.round(maxHeight * (originWidth / originHeight))
      }
    }
    canvas.width = targetWidth
    canvas.height = targetHeight
    context.clearRect(0, 0, targetWidth, targetHeight)
    // 图片绘制
    context.drawImage(img, 0, 0, targetWidth, targetHeight)
    canvas.toBlob(function (blob) {
      resolve(blob)
    }, type || 'image/png')
  })
}

// 压缩前将file转换成img对象
export function readImg(file) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const reader = new FileReader()
    reader.onload = function (e) {
      img.src = e.target.result
    }
    reader.onerror = function (e) {
      reject(e)
    }
    reader.readAsDataURL(file)
    img.onload = function () {
      resolve(img)
    }
    img.onerror = function (e) {
      reject(e)
    }
  })
}

/**
 * 格式化分钱为单位的金额
 *
 * @param {*} mail
 * @returns
 */
export function formatPenny(pennyNum) {
  if (isNil(pennyNum)) return '-'
  return formatNumber(Math.round(pennyNum) / 100)
}

/**
 * 大数字转换 将数字分段显示，每三位用逗号隔开
 * @param num 数字值
 */
export function formatNumber(num, precision, separator) {
  let parts
  // 判断是否为数字
  if (!isNaN(parseFloat(num)) && isFinite(num)) {
    // 把类似 .5, 5. 之类的数据转化成0.5, 5, 为数据精度处理做准, 至于为什么
    // 不在判断中直接写 if (!isNaN(num = parseFloat(num)) && isFinite(num))
    // 是因为parseFloat有一个奇怪的精度问题, 比如 parseFloat(12312312.1234567119)
    // 的值变成了 12312312.123456713
    num = Number(num)
    // 处理小数点位数
    num = (typeof precision !== 'undefined' ? num.toFixed(precision) : num).toString()
    // 分离数字的小数部分和整数部分
    parts = num.split('.')
    // 整数部分加[separator]分隔, 借用一个著名的正则表达式
    parts[0] = parts[0].toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1' + (separator || ','))

    return parts.join('.')
  }
  return NaN
}

export function debounce(func, delay = 1000, immediate = false) {
  //闭包
  let timer = null
  //不能用箭头函数
  return function () {
    if (timer) {
      clearTimeout(timer)
    }
    if (immediate && !timer) {
      func.apply(this, arguments)
    }
    timer = setTimeout(() => {
      func.apply(this, arguments)
    }, delay)
  }
}

export function downloadImgCanvas(url, fileName) {
  const image = new Image()
  // 解决跨域 Canvas 污染问题
  image.setAttribute('crossOrigin', 'anonymous')
  image.onload = function () {
    const canvas = document.createElement('canvas')
    canvas.width = image.width
    canvas.height = image.height

    const context = canvas.getContext('2d')
    context.drawImage(image, 0, 0, image.width, image.height)
    const url = canvas.toDataURL('image/png')

    // 生成一个a元素
    const a = document.createElement('a')
    // 创建一个单击事件
    const event = new MouseEvent('click')

    // 将a的download属性设置为我们想要下载的图片名称，若name不存在则使用‘下载图片名称’作为默认名称
    a.download = fileName
    // 将生成的URL设置为a.href属性
    a.href = url

    // 触发a的单击事件
    a.dispatchEvent(event)
  }

  image.src = url

  // // 创建一个新的 'a' 元素，然后模拟点击它来下载图片
  // const link = document.createElement('a')
  // link.href = url
  // link.setAttribute('download', `${ fileName ?? '海报' }.jpg`) // 设置下载的文件名
  // document.body.appendChild(link)
  // link.click()
  // document.body.removeChild(link)
}

export function getCxPcUrl() {
  switch (getEnv()) {
    case 'dev':
      return 'https://cmm-jingxuan-test.cds8.cn'
    case 'test':
      return 'https://cmm-jingxuan-test.cds8.cn'
    case 'stage':
      return 'https://cmm-jingxuan-stage.cds8.cn'
    case 'prod':
      return 'https://chanxuan.com'
    default:
      return 'https://chanxuan.com'
  }
}

export function getCmmCdsUrl() {
  const ENV = getEnv()
  return match(ENV)(
    (v = 'dev') => 'https://cmm-cas-test.cds8.cn',
    (v = 'test') => 'https://cmm-cas-test.cds8.cn',
    (v = 'stage') => 'https://cmm-cas-stage.cds8.cn',
    (v = 'prod') => 'https://passport.chanmama.com',
    _ => ''
  )
}

/*获取蝉妈妈地址*/
export function getCMMAddress() {
  const ENV = getEnv()
  return match(ENV)(
    (v = 'dev') => 'https://sv-test.cds8.cn',
    (v = 'test') => 'https://sv-test.cds8.cn',
    (v = 'stage') => 'https://sv-stage.cds8.cn',
    (v = 'prod') => 'https://www.chanmama.com',
    _ => ''
  )
}

/*获取蝉妈妈m站地址*/
export function getCMMWapAddress() {
  const ENV = getEnv()
  return match(ENV)(
    (v = 'dev') => 'https://sv-test-m.cds8.cn/#/h5',
    (v = 'test') => 'https://sv-test-m.cds8.cn/#/h5',
    (v = 'stage') => 'https://sv-stage-m.cds8.cn/h5',
    (v = 'prod') => 'https://m.chanmama.com/h5',
    _ => ''
  )
}

/*获取抖客地址*/
export function getDKAddress() {
  const ENV = getEnv()
  return match(ENV)(
    (v = 'dev') => 'https://cmm-dk-test.cds8.cn',
    (v = 'test') => 'https://cmm-dk-test.cds8.cn',
    (v = 'stage') => 'https://cmm-dk-stage.cds8.cn',
    (v = 'prod') => 'https://douke.chanxuan.com',
    _ => ''
  )
}

/*获取蝉选切片地址*/
export function getCXQiepianAddress() {
  const ENV = getEnv()
  return match(ENV)(
    (v = 'dev') => 'https://cx-qiepian-test.cds8.cn',
    (v = 'test') => 'https://cx-qiepian-test.cds8.cn',
    (v = 'stage') => 'https://cx-qiepian-stage.cds8.cn',
    (v = 'prod') => 'https://qiepian.chanxuan.com',
    _ => ''
  )
}

export function getAppInlineH5Url() {
  switch (getEnv()) {
    case 'dev':
      return 'https://cx-h5app-test.cds8.cn'
    case 'test':
      return 'https://cx-h5app-test.cds8.cn'
    case 'stage':
      return 'https://cx-h5app-stage.cds8.cn'
    case 'prod':
      return 'https://h5app.chanxuan.com'
    default:
      return 'https://h5app.chanxuan.com'
  }
}

export function getyunyingquanUrl() {
  switch (getEnv()) {
    case 'dev':
      return 'https://cmm-jingxuan-test.cds8.cn/yunyingquan'
    case 'test':
      return 'https://cmm-jingxuan-test.cds8.cn/yunyingquan'
    case 'stage':
      return 'https://yunyingquan.chanxuan.com'
    case 'prod':
      return 'https://yunyingquan.chanxuan.com'
    default:
      return 'https://yunyingquan.chanxuan.com'
  }
}
export function getChanjianHomeHref() {
  let host = ''
  switch (getEnv()) {
    case 'dev':
      host = 'https://ck-clip-test.cds8.cn'
      break

    case 'test':
      host = 'https://ck-clip-test.cds8.cn'
      break

    case 'stage':
      host = 'https://ck-clip-stage.cds8.cn'
      break

    case 'prod':
      host = 'https://www.chanjian.cc'
      break
  }
  return host
}

export function getChanjianRecordToolHomeHref() {
  let host = ''
  switch (getEnv()) {
    case 'dev':
      host = 'https://cx-clip-tool-dev.cds8.cn'
      break

    case 'test':
      host = 'https://cx-clip-tool-dev.cds8.cn'
      break

    case 'stage':
      host = 'https://ck-clip-stage.cds8.cn'
      break

    case 'prod':
      host = 'https://tool.chanjian.cc'
      break
  }
  return host
}

export function getUrlParams(url) {
  const Params = {}
  if (url.indexOf('?') > 0) {
    //判断是否有qurey
    const parmas = url.slice(url.indexOf('?') + 1) //截取出query
    const paramlists = parmas.split('&') //分割键值对
    for (const param of paramlists) {
      const a = param.split('=')
      Object.assign(Params, { [a[0]]: decodeURI(a[1]) }) //将键值对封装成对象
    }
  }
  return Params
}
export function readTextAsync(res) {
  return new Promise((resolve) => {
    const file = new FileReader()
    file.readAsText(res.data, 'utf-8')
    file.onload = function () {
      try {
        const obj = JSON.parse(file.result)
        resolve(obj)
      } catch (e) {
        resolve({ code: 0 })
        console.log(e)
      }
    }
  })
}
// 链接传参
export function urlAddParameter(url, key, val) {
  if (url.includes('?')) {
    // 原本有参数，拼接
    return `${url}& ${key}=${val} `
  } else {
    // 没有参数直接拼接
    return `${url}?${key}=${val} `
  }
}
/**
 * 新增参数到URL中
 * @params url 要添加的地址
 * @params setName 增加字段名称
 * @params setVal 增加字段值
 * @params isReplaceOldField 如锅已有参数是否替换已有参数，默认不替换
 */
export function setUrlParams(url, setName, setVal, isReplaceOldField = false) {
  if (getUrlParams(url, setName)) {
    if (isReplaceOldField) {
      return urlAddParameter(url, setName, setVal)
    } else {
      return url
    }
  } else {
    return urlAddParameter(url, setName, setVal)
  }
}

// 复制文字到粘贴板
export const copyToClip = (content) => {
  const aux = document.createElement('input')
  aux.setAttribute('value', content)
  document.body.appendChild(aux)
  aux.select()
  document.execCommand('copy')
  document.body.removeChild(aux)
}

export function bigNumFormat(num, decimalNum = 1) {
  if (isNil(num)) return ''
  const forNum = num - 0
  if (forNum >= 10000) {
    if (forNum < 100000000) {
      return `${splitNumber(Math.floor(forNum / 10000))}${getDecimal(forNum / 10000, decimalNum)} w`
    } else {
      return `${splitNumber(Math.floor(forNum / 100000000))}${getDecimal(forNum / 100000000, decimalNum)} 亿`
    }
  } else {
    return splitNumber(forNum)
  }
}

/**
 * 判断元素是否在可视范围内
 *
 * @param el - 要查询的元素
 * @return { Booleam } true 表示在范围内，false 不在范围内
 */
export function isElementInViewport(el) {
  const rect = el.getBoundingClientRect()

  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  )
}