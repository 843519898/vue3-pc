<template>
  <div
    class="h-70 flex justify-between items-center pl-32 pr-32 fixed top-0 left-0 right-0 z-1000"
    :class="[props.isWhiteBg ? 'bg-#FFF' : '']"
  >
    <div class="flex items-center flex-1">
      <img src="@cdn?d08afa5e3614" alt="蝉选LOGO" class="w-85 cursor-pointer" @click="onBackHome" />
      <div class="w-1 h-22 bg-#C3CEE4 ml-8 mr-8" />
      <el-popover placement="bottom-end" trigger="hover" popper-class="auto-width-popper">
        <ProductMatrix active-product="蝉选" />
        <template #reference>
          <div class="w-24 h-24 bg-img cursor-pointer" />
        </template>
      </el-popover>
      <div
        class="pr-4 h-34 ml-16 rounded-full mr-66 flex items-center justify-between bg-#F7F8FA"
        style="border: 0.5px solid #fff"
      >
        <div
          class="w-40 h-28 rounded-full flex items-center justify-center cursor-pointer pl-20 pr-10 box-border"
          @click="onKsHome"
        >
          <img src="@cdn?8e0a8228ebc2" class="w-24 relative" />
        </div>
        <div
          class="w-40 h-28 rounded-full flex items-center justify-center cursor-pointer px-20 box-border"
          @click="onToDyHome"
        >
          <img src="@cdn?20a0a7c5767c" class="w-24 relative" />
        </div>
        <div
          class="h-28 bg-#FFF rounded-full flex items-center justify-center cursor-pointer px-10 box-border"
          style="box-shadow: 0 0 6px 0 #c4cdde75"
          @click="onBackHome"
        >
          <img src="@cdn?15247e07276f" class="h-12" />
        </div>
      </div>
      <header-menu />
    </div>
    <div class="flex items-center">
      <el-popover placement="bottom" trigger="hover" popper-class="show-icon-arrow" width="158">
        <div class="flex items-center justify-center pt-12 pb-12 flex-col">
          <img src="@cdn?6bb1c306fc31" class="w-120 h-120" />
          <span class="text-#1D2129 text-12 mt-4">微信扫码 用小程序选品</span>
        </div>
        <template #reference>
          <div
            class="h-32 rounded-full bg-#FEFBF8 flex items-center justify-center pl-12 pr-12 text-primary text-14 cursor-pointer ws-nowrap"
            style="border: 0.5px solid #fff"
          >
            <img src="@cdn?7a84918f1916" class="w-16 h-16 mr-4" />
            <span>使用小程序 随时选品</span>
          </div>
        </template>
      </el-popover>
      <div
        class="ml-16px h-32 rounded-full bg-#FEFBF8 flex items-center justify-center pl-12 pr-12 text-primary text-14 cursor-pointer ws-nowrap"
        style="border: 0.5px solid #fff"
        @click="toEarning"
      >
        <img src="@cdn?c096e3c3b858" class="w-16 h-16 mr-4" />
        <span>收益分析</span>
      </div>
      <div class="ml-16 bg-#FFF7ED w-1px h-16px" />
      <user-info class="ml-16" />
    </div>
  </div>
  <div class="h-70" />
</template>
<script setup>
import { useRoute } from 'vue-router'

import { trackEvent } from '@/common/event'
import { getCxPcUrl } from '@/utils/tools.js'
import HeaderMenu from '@/views/xhs/components/header-bar/header-menu.vue'
import UserInfo from '@/views/xhs/components/header-bar/user-info.vue'

import ProductMatrix from '../../../../../cmm-common-lib/common-layout/product-matrix-section/index.vue'
const route = useRoute()

const router = useRouter()
const props = defineProps({
  isWhiteBg: {
    type: Boolean,
    default: true
  }
})

const toEarning = () => {
  router.push({ name: 'xhsManageEarnings' })
}

const onBackHome = () => {
  router.push({ name: 'xhsHome' })
}

const onKsHome = () => {
  router.push({ name: 'ksHome' })
}

const onToDyHome = () => {
  let location = '首页'
  let link = ''
  switch (route.name) {
    case 'xhsHome':
      location = '首页'
      break
    case 'xhsRank':
      location = '排行榜'
      link = '/rising-rank/cxTop.html'
      break
    case 'xhsLibrary':
      location = '选品库'
      link = '/library'
      break
  }
  trackEvent(
    'ChangePlatform',
    'Click',
    'Change',
    JSON.stringify({
      location: location,
      platform: '抖音'
    })
  )
  window.open(getCxPcUrl() + link)
}
</script>

<style scoped lang="scss">
.bg-left {
  background: linear-gradient(150deg, #e6eefc, white, white);
}

.bg-right {
  background: linear-gradient(210deg, #fef0e0, white, white);
}

.bg-img {
  background: url('~@cdn?1004ea488853') no-repeat;
  background-size: 100% auto;

  &:hover {
    background: url('~@cdn?3a647ef9785c') no-repeat;
    background-size: 100% auto;
  }
}
</style>
