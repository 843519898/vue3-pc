<template>
  <layout>
    <div class="bg-#F9F9F9 min-h-calc pb-24">
      <div class="container-width mx-auto pt-16">
        <div>
          <img :src="state.banner.img" class="w-full" alt="" />
        </div>
        <library-list ref="libraryListRef" @export="exportExcel" />
      </div>
      <ConfirmExportDialog ref="ConfirmExportDialogRef" />
    </div>
  </layout>
</template>
<script setup>
import dayjs from 'dayjs'
import { ElMessage } from 'element-plus'

import { getBannerInfo, goodsPageByBannerExport } from '@/services/modules/xhs/column.js'
import { readTextAsync } from '@/utils/tools.js'
import Layout from '@/views/xhs/components/layout.vue'

import ConfirmExportDialog from './components/confirm-export-dialog.vue'
import LibraryList from './components/library-list.vue'

const state = reactive({
  banner: {}
})
const route = useRoute()
const ConfirmExportDialogRef = ref()

const libraryListRef = ref()

const searchFilter = searchInfo => {
  libraryListRef.value.searchFilter(searchInfo)
}

const getBanner = async () => {
  try {
    const {
      data: { data }
    } = await getBannerInfo({
      banner_id: route.params.banner_id
    })
    state.banner = data
  } catch (error) {
    console.error(error)
  }
}

const exportExcel = async params => {
  const ret = await ConfirmExportDialogRef.value.open(
    '导出专题活动商品',
    '将为您导出商品专题的所有商品'
  )
  if (!ret) return
  await exportAllProduct(params)
}

const exportFlag = ref(false)
const exportAllProduct = async params => {
  if (exportFlag.value) return
  exportFlag.value = true
  try {
    const res = await goodsPageByBannerExport(params)
    // const resObj = await readTextAsync(res)
    // if (resObj.code !== 0) {
    //   ElMessage.error(resObj.msg)
    //   ConfirmExportDialogRef.value.onClose()
    //   return
    // }
    if (res.status === 200) {
      const a = document.createElement('a')
      const blob = new Blob([res.data], { type: 'application/octet-stream' })
      const href = window.URL.createObjectURL(blob) // 创建下载的链接
      a.href = href
      a.download = `蝉选${state.banner?.name ?? ''}专题商品_${dayjs().format('YYYY_MM_DD')}.xlsx`
      document.body.appendChild(a)
      a.click() // 点击下载
      document.body.removeChild(a) // 下载完成移除元素
      window.URL.revokeObjectURL(href) // 释放掉blob对象
    }
    ConfirmExportDialogRef.value.onClose()
  } catch (e) {
    console.log(e)
  } finally {
    exportFlag.value = false
  }
}

onMounted(() => {
  getBanner()
})
</script>

<style scoped lang="scss">
.container-width {
  width: 1200px;
}

@media screen and (width <= 1440px) {
  .container-width {
    width: 964px;
  }
}
</style>
