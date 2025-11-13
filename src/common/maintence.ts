import { getJXAddress } from '@/common/config'
import { getBaseUrl } from '@/utils/request'

export const getMaintenceInfo = async () => {
    const url = getBaseUrl(0) + '/api/system-upgrade'
    const res = await fetch(url, {
        headers: {
            'x-platform-id': '10058'
        }
    })
    const resData = await res.json()
    if (resData.running) {
        window.location.href = `${getJXAddress()}/pc/maintenance?&isMini=0&maintenanceInfo=${encodeURIComponent(JSON.stringify(resData))}`
    }
}

// 只在非维护页面执行检查
if (!window.location.pathname.includes('/maintenance')) {
    getMaintenceInfo()
}