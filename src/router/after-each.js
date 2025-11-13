import NProgress from 'nprogress'

import { pushEvent } from '@/common/cmm-trace'
import { setTheme } from '@/style/theme'
import { getChannelId } from '@/utils/channel.js'
export function afterEach(to) {
  NProgress.done()
  // setSEO(to?.meta?.seoInfo?.title, to?.meta?.seoInfo?.description, to?.meta?.seoInfo?.keywords)
  trackPV(to)
  try {
    if (to.meta.dark) {
      setTheme()
    } else {
      setTheme('light')
    }
  } catch (e) {
    console.log(e)
  }
}

function trackPV(to) {
  try {
    const url = to.path
    const parasm = { url }
    const channel_id = getChannelId()
    if (channel_id) parasm.ext = JSON.stringify({ channel_id })
    pushEvent('baidu_pv', parasm)
    // eslint-disable-next-line no-undef
    _hmt && _hmt.push(['_trackPageview', url])
  } catch (e) {
    console.log(e)
  }
}
