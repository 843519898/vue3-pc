<template>
  <div>
    <div
      class="fixed right-12 top-[calc(50%_+_74px)] z-102 -translate-y-1/2 transition-all"
      :class="[isShowShowBtn ? 'w-72' : 'w-0 overflow-hidden']"
    >
      <div class="absolute -top-54 right-0 z-1">
        <el-popover
          placement="top-start"
          trigger="hover"
          :width="230"
          popper-class="show-icon-arrow"
        >
          <template #reference>
            <img src="@cdn?1793fc9850a3" class="w-72 h-84 cursor-pointer" />
          </template>
          <div class="pt-15 pl-12 pr-12 pb-15">
            <div class="text-primary text-15 font-700">选品上蝉选，选爆品快人一步</div>
            <div class="flex items-center mt-5">
              <img src="@cdn?00cd6661bff2" class="w-12 h-12 mr-2 relative bottom-1" />
              <el-carousel
                height="15px"
                autoplay
                :interval="3000"
                class="w-140"
                indicator-position="none"
                direction="vertical"
              >
                <el-carousel-item v-for="(item, index) in state.recentDataList" :key="index">
                  <div class="flex items-center whitespace-nowrap leading-none text-12">
                    <div class="whitespace-nowrap text-#1D2129">
                      {{ item.text }}
                    </div>
                    <div class="num-font font-700">
                      {{ getNumberShow(item.data) }}
                    </div>
                  </div>
                </el-carousel-item>
              </el-carousel>
            </div>
          </div>
        </el-popover>
      </div>
      <div
        class="relative flex-center-col gap-y-20 whitespace-nowrap rounded-10 bg-#fff py-16 z-1000"
      >
        <el-popover :offset="20" placement="left" trigger="hover">
          <template #reference>
            <div
              class="group relative h-50 w-50 flex-center-col cursor-pointer rounded-8 text-#333 hover:text-primary"
            >
              <div
                :class="[
                  'h-24 w-24 bg-cover bg-[url(@cdn?8407d177a13e)] group-hover:bg-[url(@cdn?821f8e141908)]'
                ]"
              />
              <div class="mt-4 text-12 font-400">我要合作</div>
            </div>
          </template>
          <div
            class="h-114 w-158 flex flex-center flex-col rounded-12 bg-#fff bg-[url(@cdn?8a2ad2aae6cb)] bg-cover p-15 text-#313131"
          >
            <div
              class="w-full flex cursor-pointer items-center p-10 border-b-1 border-b-#f5f5f5 border-b-solid"
              @click="onMerchantJump"
            >
              <span class="mr-5">商家合作</span>
              <img src="@cdn?54316d9176c9" class="w-29 h-16" />
            </div>
            <div class="w-full flex cursor-pointer items-center p-10" @click="onCooperationJump">
              达人、其他合作
            </div>
          </div>
        </el-popover>
        <el-popover placement="left" :offset="80" trigger="hover" popper-class="none-popper">
          <template #reference>
            <div
              class="group relative h-50 w-50 flex-center-col cursor-pointer rounded-8 text-#333 hover:text-primary"
              @click="onJumpBring"
            >
              <div
                :class="[
                  'h-24 w-24 bg-cover bg-[url(@cdn?e0a6a0a37ef1)] group-hover:bg-[url(@cdn?b1f59aa02094)]'
                ]"
              />
              <div class="mt-4 text-12 font-400">玩转蝉选</div>
            </div>
          </template>
          <div
            class="h-90 w-212 flex cursor-pointer bg-[url(@cdn?122efbcdffd3)] bg-cover"
            @click="onJumpBring"
          />
        </el-popover>
        <el-popover width="200" placement="left" trigger="hover">
          <template #reference>
            <div
              class="group relative h-50 w-50 flex-center-col cursor-pointer rounded-8 text-#333 hover:text-primary"
            >
              <div
                :class="[
                  'h-24 w-24 bg-cover bg-[url(@cdn?7e763a0c9701)] group-hover:bg-[url(@cdn?7ef7273b754d)]'
                ]"
              />
              <div class="mt-4 text-12 font-400">联系客服</div>
            </div>
          </template>
          <div class="w-200 flex flex-col items-center pb-12 pt-12">
            <div class="text-16 font-600 text-#333333">扫码联系蝉小红推品官</div>
            <img src="@cdn?62de7b363dd1" class="mt-16 h-140 w-140" />
            <div class="mb-16 mt-16 h-1 w-135 flex-shrink-0 bg-#F2F3F5" />
            <el-button
              class="h-42 w-140 rounded-8 border-none bg-#F2F3F5 text-#4E5969 text-14"
              @click="onJumpFeed"
            >
              投诉与建议
            </el-button>
          </div>
        </el-popover>
        <el-popover width="200" placement="left" trigger="hover">
          <template #reference>
            <div
              class="group relative h-50 w-50 flex-center-col cursor-pointer rounded-8 text-#333 hover:text-primary"
            >
              <div
                :class="[
                  'h-24 w-24 bg-cover bg-[url(@cdn?c0a663d7a4f8)] group-hover:bg-[url(@cdn?5cd90a5b4b75)]'
                ]"
              />
              <div class="mt-4 text-12 font-400">公众号</div>
            </div>
          </template>
          <div className="h-200 flex-center-col items-center bg-#fff bg-cover bg-transparent">
            <img src="@cdn?9b801d59d7e7" alt="" class="h-150 w-150" />
            <div class="mt-10 text-14 text-#111">关注公众号</div>
          </div>
        </el-popover>
        <el-popover width="240" placement="left" trigger="hover">
          <template #reference>
            <div
              class="group relative h-50 w-50 flex-center-col cursor-pointer rounded-8 text-#333 hover:text-primary"
            >
              <div
                :class="[
                  'h-24 w-24 bg-cover bg-[url(@cdn?d422c20a072a)] group-hover:bg-[url(@cdn?36e6690f2a8d)]'
                ]"
              />
              <div class="mt-4 text-12 font-400">APP/小程序</div>
            </div>
          </template>
          <div class="h-160 flex items-center">
            <div class="flex flex-center-col px-8">
              <div class="relative">
                <vue-qrcode
                  :value="getAppInlineH5Url() + '/download'"
                  :width="104"
                  :color="{}"
                  type="image/png"
                />
                <div
                  class="absolute left-1/2 top-1/2 h-25 w-25 bg-[url(@cdn?5ffd3291a96a)] bg-cover -translate-x-1/2 -translate-y-1/2"
                />
              </div>
              <i class="code-logo" />
              <div class="mt-8 text-14 font-400 text-#111">蝉选APP</div>
            </div>
            <div class="flex-center-col">
              <img src="@cdn?1a63a27b7f16" alt="" class="h-104 w-104" />
              <div class="mt-8 text-14 font-400 text-#111">蝉选小程序</div>
            </div>
          </div>
        </el-popover>
        <img
          v-if="isShowShowBtn"
          src="@cdn?21258a2400af"
          class="absolute left-0 top-1/2 h-84 w-8 cursor-pointer -translate-y-1/2"
          @click="showBtnClick(false)"
        />
      </div>

      <div
        v-show="hasScrolledY"
        class="group mt-16 h-72 w-72 flex-center cursor-pointer rounded-10 bg-white"
        :class="[hasScrolledY ? 'opacity-100' : 'opacity-0']"
        @click="scrollToTop"
      >
        <div
          class="h-24 w-24 bg-[url(@cdn?053064cac1d1)] bg-cover group-hover:bg-[url(@cdn?355ed8c28f7c)]"
        />
      </div>
    </div>
    <!--    <img v-if='!isShowShowBtn' src='@cdn?0a831e13f6fb' class='fixed right-0 top-1/2 z-9 h-84 w-8 cursor-pointer'-->
    <!--         @click='showBtnClick(true)' />-->
    <div
      v-if="!isShowShowBtn"
      class="fixed right-0 top-1/2 z-9 h-80 w-40 cursor-pointer overflow-hidden rounded-l-10 bg-white"
    >
      <el-popover placement="left" trigger="hover" popper-class="auto-width-popper">
        <div class="w-200 flex flex-col items-center pb-12 pt-12">
          <div class="text-16 font-600 text-#333333">扫码联系蝉小红推品官</div>
          <img src="@cdn?62de7b363dd1" class="mt-16 h-140 w-140" />
          <div class="mb-16 mt-16 h-1 w-135 flex-shrink-0 bg-#F2F3F5" />
          <el-button
            class="h-42 w-140 rounded-8 border-none bg-#F2F3F5 text-#4E5969"
            @click="onJumpFeed"
          >
            投诉与建议
          </el-button>
        </div>
        <template #reference>
          <div class="h-40 w-40 flex items-center justify-center">
            <img src="@cdn?7e763a0c9701" class="block h-20 w-20" />
          </div>
        </template>
      </el-popover>
      <div
        class="h-40 w-40 flex items-center justify-center bg-#F2F3F5"
        @click="showBtnClick(true)"
      >
        <img src="@cdn?d79abe5d397c" class="block h-12 w-10" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useScroll } from '@/components/layout/useScroll'
import { getRecentStats } from '@/services/modules/config.js'
import { gls, sls } from '@/utils/storage'
import { getAppInlineH5Url, getCxPcUrl, getNumberShow } from '@/utils/tools.js'

const router = useRouter()
const route = useRoute()
const qrcode = ref('')

const state = reactive({
  recentDataList: [
    { text: '近1小时出单达人', data: 0 },
    { text: '近1小时出单数', data: 0 }
  ]
})

const isShowShowBtn = ref(gls('isShowSideBar') === '1')
onMounted(() => {
  getGuestData()
  if (gls('isShowSideBar') === null) {
    isShowShowBtn.value = true
  }
})
const { hasScrolledY } = useScroll()

const getGuestData = async () => {
  try {
    const {
      data: { data: data2, errCode: errCode2 }
    } = await getRecentStats()
    if (errCode2 === 0) {
      state.recentDataList[0].data = data2.order_count ?? 0
      state.recentDataList[1].data = data2.author_count ?? 0
    }
  } catch (e) {
    console.log(e)
  }
}

const onMerchantJump = () => {
  window.open(`${getCxPcUrl()}/merchant/home`)
}

const onCooperationJump = () => {
  window.open(`${getCxPcUrl()}/other/cooperation.html`)
}

const showBtnClick = v => {
  isShowShowBtn.value = v
  sls('isShowSideBar', v ? '1' : '0')
}

const scrollToTop = () => {
  const duration = 300
  const start = window.pageYOffset
  const startTime = performance.now()

  function animate(currentTime) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)

    // easeInOutQuad 缓动函数
    const easeProgress =
      progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2

    window.scrollTo(0, start * (1 - easeProgress))

    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  requestAnimationFrame(animate)
}

const onJumpFeed = () => {
  window.open(`${getCxPcUrl()}/other/feedback.html?fromPage=cxSidebar`)
}

const onJumpBring = () => {
  window.open(`${getCxPcUrl()}/bring/goods`)
}

defineExpose({})
</script>
