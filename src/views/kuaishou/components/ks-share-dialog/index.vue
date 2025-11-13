<template>
  <el-dialog
    v-model="state.dialogVisible"
    draggable
    header-class="hide-header"
    custom-class="custom-dialog"
    width="646"
    @close="onClose"
  >
    <div class="bg-#FFF rounded-12 py-24 px-16 relative">
      <div class="flex items-center justify-between">
        <div class="text-16 text-#1D2129 font-600">推广链接</div>
        <img
          src="@cdn?a0908b738899"
          class="w-20 h-20 cursor-pointer absolute top-16 right-16"
          @click="onClose"
        />
      </div>
      <div class="mt-20">
        <div class="text-#1D2129 text-16 font-500">
          {{ state.item.title }}
        </div>
        <div class="flex items-center mt-8">
          <div v-if="props.fromPage === 'GoodsDetail'" class="text-14 text-#4E5969">
            【售价】{{
              formatPrice(
                state.item.jx_status === 2 ? state.item.activity_price : state.item.price
              )
            }}元
          </div>
          <div v-else class="text-14 text-#4E5969">
            【售价】{{
              formatPrice(
                state.item.jx_status === 2
                  ? state.item.activity_price / 100
                  : state.item.price / 100
              )
            }}元
          </div>
          <img src="@cdn?294c5a17c552" class="w-16 h-16 ml-16" />
          <div class="text-primary text-14 ml-4 mcds-demibold">
            分享赚佣金{{
              state.item.jx_status === 2 ? state.item.activity_cos_ratio : state.item.cos_ratio
            }}%， 预估收益¥<span v-if="props.fromPage === 'GoodsDetail'">
              {{
                formatPrice(
                  state.item.jx_status === 2 ? state.item.activity_cos_fee : state.item.cos_fee
                )
              }}
            </span>
            <span v-else>
              {{
                formatPrice(
                  state.item.jx_status === 2
                    ? state.item.activity_cos_fee / 100
                    : state.item.cos_fee / 100
                )
              }}
            </span>
          </div>
        </div>
      </div>
      <div class="h-1 bg-#F2F3F5 mt-24" />
      <div class="mt-24 flex">
        <div class="flex items-center">
          <span class="mr-8 text-#4E5969 text-14 ws-nowrap">快手号</span>
          <el-select
            v-model="state.ksValue"
            value-key="author_id"
            filterable
            placeholder="请选择"
            size="large"
            style="width: 207px"
            @change="onChangeAuth"
          >
            <el-option
              v-for="item in state.ksAuth"
              :key="item.author_id"
              :label="item.info.nickname"
              :value="item.author_id"
            />
          </el-select>
        </div>
        <div class="flex items-center ml-24">
          <span class="mr-8 text-#4E5969 text-14 ws-nowrap">推广位</span>
          <el-select
            v-model="state.pid"
            filterable
            placeholder="请选择"
            size="large"
            style="width: 207px"
            @change="onChangePid"
          >
            <el-option
              v-for="item in state.pidList"
              :key="item.cpsPid"
              :label="item.promotionBitName"
              :value="item.cpsPid"
            />
          </el-select>
        </div>
      </div>
      <div v-if="state.linkObj.linkCode" class="flex mt-16">
        <div class="bg-#FAFAFA rounded-8 px-12 py-16 flex-1">
          <div class="text-center text-#1D2129 text-16 font-600">微信推广</div>
          <div class="flex justify-center mt-16">
            <div class="w-220 h-220 relative rounded-8 overflow-hidden">
              <img :src="state.item.cover" class="w-220 h-220 rounded-8" />
              <div
                class="absolute left-0 right-0 h-48 bottom-0 flex items-end justify-center text-#FFF text-14 font-600 pb-8 cursor-pointer hover:text-primary"
                style="
                  background: linear-gradient(180deg, rgb(0 0 0 / 0%) 0%, rgb(0 0 0 / 60%) 63.54%);
                "
                @click="onCopyImage"
              >
                复制图片
              </div>
            </div>
          </div>
          <div class="mt-26 text-#4E5969 text-12 text-center">
            【下单方法】复制这条口令，打开快手APP下单
          </div>
          <div
            class="bg-#F2F3F5 rounded-8 p-8 mt-8 text-#1D2129 text-12 border-0.5 border-solid border-#E5E6EB"
          >
            {{ state.linkObj.linkCode }}
          </div>
          <div class="mt-16 flex justify-center">
            <el-button type="primary" class="!rounded-8 !text-14 !h-36" @click="onCopy">
              复制口令
            </el-button>
          </div>
        </div>
        <div class="bg-#FAFAFA rounded-8 px-12 py-16 flex-1 ml-24">
          <div class="text-center text-#1D2129 text-16 font-600">快手码</div>
          <div class="flex justify-center mt-16">
            <div id="ksLinkMiniImg" class="relative w-200 h-350">
              <img src="@cdn?61430fa12efb" class="w-200" />
              <div class="absolute top-46 left-8 right-8">
                <div>
                  <img :src="state.item.cover" class="w-185 h-185 block" />
                </div>
                <div class="text-12 text-#000 ellipsis-1 mt-8">
                  {{ state.item.title }}
                </div>
                <div
                  v-if="props.fromPage === 'GoodsDetail'"
                  class="text-12 text-primary ellipsis-1 mt-2 mcds-demibold pl-8"
                >
                  ¥{{
                    formatPrice(
                      state.item.jx_status === 2 ? state.item.activity_price : state.item.price
                    )
                  }}
                </div>
                <div v-else class="text-12 text-primary ellipsis-1 mt-2 mcds-demibold pl-8">
                  ¥{{
                    formatPrice(
                      state.item.jx_status === 2
                        ? state.item.activity_price / 100
                        : state.item.price / 100
                    )
                  }}
                </div>
              </div>
              <img
                :src="state.linkObj.posterContent.minaCode"
                class="w-40 absolute bottom-20 right-25"
              />
            </div>
          </div>
          <div class="mt-16 flex justify-center">
            <el-button type="primary" class="!rounded-8 !text-14 !h-36" @click="onKsMiniImg">
              复制快手码
            </el-button>
          </div>
        </div>
      </div>
      <div class="text-#4E5969 text-12 mt-20">
        <div>说明：</div>
        <div class="flex">
          <div class="w-4 h-4 bg-#4E5969 rounded-full mr-8 relative top-6 ml-4" />
          商品链接分享到自己的私域（微信、QQ等），用户可以复制链接并打开
          快手APP购买，但不支持橱窗售卖和和直播售卖
        </div>
        <div class="flex">
          <div class="w-4 h-4 bg-#4E5969 rounded-full mr-8 relative top-6 ml-4" />
          分享后赚取的费用和订单明细，可以在【快手APP-快分销-收益中】查看
        </div>
      </div>
    </div>
    <no-share-dialog ref="noShareDialogRef" />
  </el-dialog>
</template>
<script setup>
import copy from 'copy-to-clipboard'
import html2canvas from 'html2canvas'

import { trackEvent } from '@/common/event.js'
import {
  getKsLink,
  getKuaishouAuth,
  getKuaishouPidlist
} from '@/services/modules/kuai-shou/auth.js'
import { formatPrice } from '@/utils/tools.js'
import NoShareDialog from '@/views/kuaishou/components/ks-share-dialog/no-share-dialog.vue'

const props = defineProps({
  fromPage: {
    type: Object,
    default: () => ({})
  },
  addSource: {
    type: String,
    default: () => '10006'
  },
  fromIndex: {
    type: String,
    default: () => '5006'
  }
})

const noShareDialogRef = ref()
const state = reactive({
  dialogVisible: false,
  item: {},
  ksValue: '',
  ksAuth: [],
  pidList: [],
  pid: '',
  linkObj: {}
})

const onOpen = item => {
  getKuaishouList()
  state.item = item
  state.dialogVisible = true
}

const onClose = () => {
  state.dialogVisible = false
  state.ksValue = ''
  state.pid = ''
  state.linkObj = {}
  state.pidList = []
}

// 获取快手授权列表
const getKuaishouList = async () => {
  try {
    const {
      data: { data }
    } = await getKuaishouAuth()
    state.ksAuth = data?.list || []
    for (let i = 0; i < state.ksAuth.length; i++) {
      const pidList = await hasPidApi(state.ksAuth[i].author_id)
      if (pidList.length > 0) {
        state.ksValue = state.ksAuth[i].author_id ?? ''
        state.pidList = pidList ?? []
        state.pid = pidList[0]?.cpsPid ?? ''
        if (state.pid) {
          getLinkApi()
        }
        return
      }
    }
    if (!state.pid) {
      noShareDialogRef.value.onOpen()
    }
  } catch (error) {
    console.error('获取快手授权列表失败:', error)
  }
}

const hasPidApi = async (author_id = '') => {
  const {
    data: { data }
  } = await getKuaishouPidlist({
    openId: author_id,
    page: 1,
    size: 40
  })
  return data?.list ?? []
}

const getPidApi = async () => {
  const {
    data: { data }
  } = await getKuaishouPidlist({
    openId: state.ksValue,
    page: 1,
    size: 40
  })
  state.pidList = data?.list ?? []
  state.pid = state.pidList[0]?.cpsPid ?? ''
  if (state.pid) {
    getLinkApi()
  }
}

const getLinkApi = async () => {
  const {
    data: { data }
  } = await getKsLink({
    openId: state.ksValue,
    linkType: 101,
    linkCarrierId: state.item.product_id,
    comments: 'ks',
    cpsPid: state.pid,
    genPoster: true,
    activityId: state.item.pre_activity_id,
    secondActivityId: state.item.activity_id,
    transfer: {
      add_source: props.addSource,
      from_index: props.fromIndex,
      channel_id: ''
    }
  })
  state.linkObj = data
}

const onChangeAuth = () => {
  getPidApi()
}

const onChangePid = () => {
  getLinkApi()
}

const onKsMiniImg = async () => {
  try {
    trackEvent(
      'ShareEarnPopup',
      'Click',
      'CopyKSCode',
      JSON.stringify({
        product_id: state.item.product_id
      })
    )
    const element = document.querySelector('#ksLinkMiniImg')
    if (!element) {
      ElMessage.error('未找到快手码元素')
      return
    }

    const canvas = await html2canvas(element, {
      useCORS: true,
      backgroundColor: '#FAFAFA',
      scale: 2
    })

    canvas.toBlob(async blob => {
      try {
        const clipboardItem = new ClipboardItem({
          [blob.type]: blob
        })
        await navigator.clipboard.write([clipboardItem])
        ElMessage.success('快手码已复制到剪贴板')
      } catch (error) {
        console.error('复制快手码失败:', error)
        ElMessage.error('复制快手码失败')
      }
    })
  } catch (error) {
    console.error('生成快手码图片失败:', error)
    ElMessage.error('生成快手码图片失败')
  }
}

const onCopy = () => {
  trackEvent(
    'ShareEarnPopup',
    'Click',
    'CopyCode',
    JSON.stringify({
      product_id: state.item.product_id
    })
  )
  copy(state.linkObj.linkCode)
  ElMessage.success('复制成功')
}

const onCopyImage = () => {
  trackEvent(
    'ShareEarnPopup',
    'Click',
    'CopyPicture',
    JSON.stringify({
      product_id: state.item.product_id
    })
  )
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => {
    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)
    canvas.toBlob(async blob => {
      try {
        const clipboardItem = new ClipboardItem({
          [blob.type]: blob
        })
        await navigator.clipboard.write([clipboardItem])
        ElMessage.success('图片复制成功')
      } catch (error) {
        console.error('复制图片失败:', error)
        ElMessage.error('复制图片失败')
      }
    })
  }
  img.onerror = () => {
    ElMessage.error('图片加载失败')
  }
  // 添加时间戳来避免缓存问题
  img.src = `${state.item.cover}?t=${Date.now()}`
}

defineExpose({
  onOpen
})
</script>

<style scoped lang="scss">
::v-deep(.el-select) {
  .el-select__wrapper {
    border-radius: 8px !important;
  }
}
</style>
