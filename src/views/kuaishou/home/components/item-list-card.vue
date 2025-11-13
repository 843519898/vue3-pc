<template>
  <div class="w-216 flex-shrink-0 h-336 mr-20 mb-20 relative group cursor-pointer">
    <div class="w-216 h-336" @click="goDetail">
      <img
        :src="solveCdnImgUrlResize(200, props.item.cover)"
        class="w-100% h-216 rounded-10 block"
      />
      <div class="text-#1D2129 text-14 font-500 mt-8 ellipsis-2 h-40">
        {{ props.item.title }}
      </div>
      <div class="flex justify-between items-center mt-12">
        <div class="mcds-demibold text-#333333 text-12 font-600">
          ¥{{
            formatPrice(
              props.item.jx_status === 2 ? props.item.activity_price / 100 : props.item.price / 100
            )
          }}
        </div>
        <div class="text-#86909C text-12">
          7日销量: <span class="num-font">{{ getNumberShow(props.item.day7_volume) }}</span>
        </div>
      </div>
      <div class="flex items-center justify-between mt-8">
        <div class="flex items-center">
          <div
            class="w-24 h-24 text-primary bg-#FFEEE8 rounded-4 flex items-center justify-center text-12"
          >
            赚
          </div>
          <div class="font-600 text-12 text-primary relative top-1 ml-4 mcds-demibold">¥</div>
          <div class="font-600 text-16 text-primary mcds-demibold">
            {{
              formatPrice(
                props.item.jx_status === 2
                  ? props.item.activity_cos_fee / 100
                  : props.item.cos_fee / 100
              )
            }}
          </div>
        </div>
        <div
          v-if="props.item.jx_status === 2"
          class="bg-#FFF9F5 h-23 pl-7 pr-7 flex items-center rounded-4 text-primary"
        >
          <span class="text-12">蝉选高佣</span>
          <span class="num-font text-12 ml-2 font-500">{{ props.item.activity_cos_ratio }}%</span>
        </div>
        <div v-else class="bg-#FFF9F5 h-23 pl-7 pr-7 flex items-center rounded-4 text-primary">
          <span class="text-12">公开佣金</span>
          <span class="num-font text-12 ml-2 font-500">{{ props.item.cos_ratio }}%</span>
        </div>
      </div>
    </div>

    <div v-if="props.isEditStatus" class="absolute top-0 left-12 z-11">
      <el-checkbox :model-value="props.isSelected" size="large" @change="handleCheckChange" />
    </div>

    <!-- 悬浮时显示的放大卡片 -->
    <div
      class="opacity-0 group-hover:opacity-100 p-16 absolute left-1/2 -top-16 -translate-x-1/2 w-248 bg-white transition-all duration-500 ease-in-out z-10 scale-100 rounded-24 overflow-hidden group-hover:scale-100"
      style="box-shadow: 0 5px 30px -10px #00000026"
      @mouseenter="onShowCard"
      @click="goDetail"
    >
      <div class="w-216 h-216 relative">
        <img
          :src="solveCdnImgUrlResize(200, props.item.cover)"
          class="w-100% h-216 rounded-10 block"
        />
        <div
          class="absolute top-0 right-0 left-0 bottom-0 rounded-10 flex flex-col justify-end px-8 py-12"
          style="
            background: linear-gradient(0deg, rgb(17 17 17 / 52%) 0%, rgb(17 17 17 / 0%) 44.21%);
          "
        >
          <div class="flex justify-between">
            <el-button class="!border-none" size="small" @click.stop="onShare"> 分享 </el-button>
            <el-button class="!border-none" size="small" @click.stop="onCopy"> 复制链接 </el-button>
            <el-button size="small" type="primary" @click.stop="onAddShelf"> 加货架 </el-button>
          </div>
        </div>
      </div>
      <div class="text-#1D2129 text-14 font-500 mt-8 ellipsis-2 h-40">
        {{ props.item.title }}
      </div>
      <div class="flex justify-between items-center mt-12">
        <div class="mcds-demibold text-#333333 text-12 font-600">
          ¥{{
            formatPrice(
              props.item.jx_status === 2 ? props.item.activity_price / 100 : props.item.price / 100
            )
          }}
        </div>
        <div class="text-#86909C text-12">
          7日销量: <span class="num-font">{{ getNumberShow(props.item.day7_volume) }}</span>
        </div>
      </div>
      <div class="flex items-center justify-between mt-8">
        <div class="flex items-center">
          <div
            class="w-24 h-24 text-primary bg-#FFEEE8 rounded-4 flex items-center justify-center text-12"
          >
            赚
          </div>
          <div class="font-600 text-12 text-primary relative top-1 ml-4 mcds-demibold">¥</div>
          <div class="font-600 text-16 text-primary mcds-demibold">
            {{
              formatPrice(
                props.item.jx_status === 2
                  ? props.item.activity_cos_fee / 100
                  : props.item.cos_fee / 100
              )
            }}
          </div>
        </div>
        <div
          v-if="props.item.jx_status === 2"
          class="bg-#FFF9F5 h-23 pl-7 pr-7 flex items-center rounded-4 text-primary"
        >
          <span class="text-12">蝉选高佣</span>
          <span class="num-font text-12 ml-2 font-500">{{ props.item.activity_cos_ratio }}%</span>
        </div>
        <div v-else class="bg-#FFF9F5 h-23 pl-7 pr-7 flex items-center rounded-4 text-primary">
          <span class="text-12">公开佣金</span>
          <span class="num-font text-12 ml-2 font-500">{{ props.item.cos_ratio }}%</span>
        </div>
      </div>
      <div class="h-.5 bg-#F2F3F5 mt-12 mb-12" />
      <div class="bg-#F7F8FA flex items-center justify-between rounded-8 p-8">
        <!--        <div>-->
        <!--          <div class="text-#1D2129 text-13">-->
        <!--            {{ getNumberShow(props.item.hour2_volume) }}-->
        <!--          </div>-->
        <!--          <div class="text-#86909C text-12 mt-1">2H预估</div>-->
        <!--        </div>-->
        <div>
          <div class="text-#1D2129 text-13">
            {{ getNumberShow(props.item.day7_volume) }}
          </div>
          <div class="text-#86909C text-12 mt-1">7日预估</div>
        </div>
        <div>
          <div class="text-#1D2129 text-13">
            {{ getNumberShow(props.item.day30_volume) }}
          </div>
          <div class="text-#86909C text-12 mt-1">30日预估</div>
        </div>
      </div>
      <div class="flex mt-10 items-center">
        <div class="rounded-full border-1 border-solid border-#E6E6E6 bg-#FFF w-25 h-25">
          <img v-if="state.shop.shop_avatar" :src="state.shop.shop_avatar" class="w-24 h-24" />
          <img
            v-else
            src="https://cdn-static.chanmama.com/sub-module/static-file/e/f/131fa2ded5"
            class="w-24 h-24"
          />
        </div>
        <div class="ml-8 text-#1D2129 text-12">
          {{ state.shop.shop_name }}
        </div>
        <div class="ml-4 text-12 font-600">
          {{ state.shop.expr_score }}
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive } from 'vue'

import copy from 'copy-to-clipboard'

import { trackEvent } from '@/common/event.js'
import { openWindow } from '@/router/index.js'
import { copyLink, getShopDetail } from '@/services/modules/kuai-shou/goods.js'
import { formatPrice, getNumberShow, solveCdnImgUrlResize } from '@/utils/tools.js'

const props = defineProps({
  item: {
    type: Object,
    default: () => ({})
  },
  isEditStatus: {
    type: Boolean,
    default: false
  },
  isSelected: {
    type: Boolean,
    default: false
  },
  categoryTrackEvent: {
    type: String,
    default: 'Home'
  },
  fromIndex: {
    type: String,
    default: ''
  },
  addSource: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['onAddShelf', 'onSelectItem', 'onShare'])

const state = reactive({
  shop: {}
})

const onShowCard = async () => {
  if (state.shop.expr_score) return
  try {
    const {
      data: { data }
    } = await getShopDetail({
      shop_id: props.item.shop_id
    })
    state.shop = data
  } catch (error) {
    console.error(error)
  }
}

const onAddShelf = () => {
  trackEvent(
    props.categoryTrackEvent,
    'Click',
    'AddShowcase',
    JSON.stringify({
      product_id: props.item.product_id
    })
  )
  emit('onAddShelf', props.item)
}

const handleCheckChange = val => {
  emit('onSelectItem', props.item, val)
}

const goDetail = () => {
  trackEvent(
    props.categoryTrackEvent,
    'Click',
    'GoodsDetail',
    JSON.stringify({
      product_id: props.item.product_id
    })
  )
  openWindow({
    name: 'ksGoodsDetail',
    params: { id: props.item.product_id },
    query: { from_index: props.fromIndex }
  })
}

const onShare = () => {
  trackEvent(
    props.categoryTrackEvent,
    'Click',
    'ShareEarn',
    JSON.stringify({
      product_id: props.item.product_id
    })
  )
  emit('onShare', props.item)
}

const onCopy = async () => {
  const { product_id, pre_activity_id, activity_id, detail_url } = props.item
  trackEvent(
    props.categoryTrackEvent,
    'Click',
    'CopyLink',
    JSON.stringify({
      product_id: props.item.product_id
    })
  )
  const params = {
    product: [
      {
        product_id,
        pre_activity_id,
        activity_id,
        product_url: detail_url || ''
      }
    ],
    transfer: {
      add_source: props.addSource,
      from_index: props.fromIndex,
      channel_id: ''
    }
  }
  const {
    data: { data, errCode, errMsg }
  } = await copyLink(params)
  if (errCode !== 0) {
    ElMessage.error(errMsg)
    return
  }
  const productUrl = data?.list[0]?.product_url ?? ''
  if (!productUrl) {
    ElMessage.error('复制失败，商品合作状态变化已不支持复制链接，请尝试加入货架')
    return
  }
  copy(productUrl)
  ElMessage.success('复制成功')
}
</script>

<style scoped lang="scss">
.el-checkbox {
  margin-right: 0;
}
</style>
