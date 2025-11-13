import { getUserInfo, useUserStore } from '../stores/user.js'

export default async function ajaxInit() {
  try {
    await getUserInfo()
  } catch (e) {
    // console.log(e)
  } finally {
    useUserStore().setAjaxInit(true)
  }
}
