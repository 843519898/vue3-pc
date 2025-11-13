<template>
  <div class="bg-#FFF rounded-20 flex p-24">
    <goods-img :data-info="goodsDetail" :data-sku="props.goodsSku" />
    <div class="ml-16 flex justify-between flex-col flex-1">
      <div>
        <div class="text-#111111 text-16 font-500">
          {{ goodsDetail.title }}
        </div>
        <div class="flex justify-between items-center mt-20">
          <div class="flex items-center">
            <span class="text-#999999 text-12">到手价</span>
            <span class="text-14 ml-8 mcds-demibold">¥</span>
            <span class="mcds-demibold text-18 text-#333333 font-500 relative bottom-2">
              {{ goodsDetail.jx_status === 2 ? goodsDetail.activity_price : goodsDetail.price }}
            </span>
            <span class="text-#999 ml-8 text-12 decoration-line-through"
              >日常价 ¥{{ goodsDetail.price }}</span
            >
            <div
              class="ml-8 cursor-pointer border-1 border-#FFD7CC rounded-4 border-solid pb-1 pl-4 pr-4 pt-1 text-10 text-#FF7752"
              @click="handleOpenPsdialog"
            >
              规格
            </div>
          </div>
          <!--        <div class="flex items-center text-12 text-#333">-->
          <!--          <span class="mr-8 text-#999">类目</span>-->
          <!--          <div class="in-block max-w-118">-->
          <!--            <el-tooltip v-if="lastTwoCategory" class="item mr10" effect="dark" placement="top">-->
          <!--              <div class="ellipsis cursor-pointer">{{ allCategory }}</div>-->
          <!--              <div slot="content">-->
          <!--                <div>{{ allCategory }}</div>-->
          <!--                <div v-if="goodsDetail.special_category != ''" class="mt-5 h-1 w-full bg-#fff"></div>-->
          <!--                <div v-if="goodsDetail.special_category != ''" class="mt-5">{{ goodsDetail.special_category }}</div>-->
          <!--              </div>-->
          <!--            </el-tooltip>-->
          <!--          </div>-->
          <!--        </div>-->
        </div>
        <div class="flex justify-between items-center mt-10">
          <div class="flex items-center">
            <span class="text-#999999 text-12">总销量</span>
            <span class="text-#333 text-12 ml-8">{{ getNumberShow(goodsDetail.sales) }}</span>
            <span class="ml-35 text-#999 text-12"
              >总库存
              <span class="ml-8 text-#333">{{ getNumberShow(goodsDetail.stock_num) }}</span></span
            >
          </div>
          <div class="text-12 text-[#999]">
            活动到期时间
            <span class="ml-4 text-#333">{{ activityInfoText }}</span>
          </div>
        </div>
        <div
          class="flex items-center mt-55 bg-#FFF8F6 rounded-8 border-1 border-#FFECE6 border-solid py-8 px-16"
        >
          <div class="mr-60">
            <div class="text-14 text-#666666">预估每单赚</div>
            <div class="items-end flex mt-4">
              <div class="mcds-demibold text-16 font-600 mr-3 text-#333 relative bottom-2">¥</div>
              <div class="mcds-demibold text-20 font-600 text-#333">
                <template v-if="goodsDetail.jx_status === 2">
                  {{ formatPrice(goodsDetail.activity_cos_fee) }}
                </template>
                <template v-else>
                  {{ formatPrice(goodsDetail.cos_fee) }}
                </template>
              </div>
            </div>
          </div>
          <div v-if="goodsDetail.jx_status === 2" class="mr-60">
            <div class="text-14 text-#ff5628">蝉选高佣</div>
            <div class="items-end flex text-#ff5628 mt-4">
              <div class="mcds-demibold font-600 text-20">
                {{
                  hasPath(['activity_cos_ratio'], goodsDetail)
                    ? goodsDetail.activity_cos_ratio
                    : '--'
                }}
                <span class="text-16">%</span>
              </div>
            </div>
          </div>
          <div v-else class="mr-60">
            <div class="text-14 text-#666">公开佣金</div>
            <div class="items-end flex text-#333">
              <div class="mcds-demibold font-600 text-20">
                {{ hasPath(['cos_ratio'], goodsDetail) ? goodsDetail.cos_ratio : '--'
                }}<span class="text-16">%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex items-center">
        <el-button type="primary" class="!rounded-8 !h-42 !w-114" @click="addUser('shelf')">
          <img src="@cdn?4436c139bb34" class="w-14 h-14" />
          <span class="ml-4 text-14">加入小清单</span>
        </el-button>
        <el-button
          class="!rounded-8 !h-42 !w-124 ml-12 !bg-#F2F3F5 !border-none"
          @click="addUser('selection')"
        >
          加入选品
        </el-button>
        <el-button class="!rounded-8 !h-42 !w-82 ml-12 !bg-#F2F3F5 !border-none" @click="onCopy">
          复制链接
        </el-button>
      </div>
    </div>
    <div class="w-1 bg-#E5E6EB ml-16 mr-16" />
    <div class="flex-shrink-0 w-302">
      <goods-echart-date :goods-detail="goodsDetail" />
    </div>
  </div>
  <product-specifications-dialog
    ref="productSpecificationsDialogRef"
    :data-sku="props.goodsSku"
    :data-info="goodsDetail"
  />
  <add-shelf-dialog
    ref="addShelfDialogRef"
    :add-source="SOURCE_XHS_GOOD_DETAIL"
    :from-index="from_index"
    category-track-event="GoodsDetail"
  />
</template>
<script setup>
import copy from 'copy-to-clipboard'
import dayjs from 'dayjs'
import { hasPath } from 'ramda'

import { trackEvent } from '@/common/event.js'
import { formatPrice, getNumberShow } from '@/utils/tools.js'
import { SOURCE_XHS_GOOD_DETAIL } from '@/views/xhs/add_source_from_index.js'
import AddShelfDialog from '@/views/xhs/components/add-shelf-dialog/index.vue'
import GoodsEchartDate from '@/views/xhs/goods/components/goods-echart-date.vue'
import GoodsImg from '@/views/xhs/goods/components/goods-img.vue'
import ProductSpecificationsDialog from '@/views/xhs/goods/components/product-specifications-dialog.vue'

const productSpecificationsDialogRef = ref()
const addShelfDialogRef = ref()
const props = defineProps({
  goodsDetail: {
    type: Object,
    default: () => {}
  },
  goodsSku: {
    type: Object,
    default: () => {}
  }
})
const route = useRoute()
const from_index = route.query?.from_index ?? '5006'

const goodsDetail = computed(() => {
  return props.goodsDetail
})

const handleOpenPsdialog = () => {
  productSpecificationsDialogRef.value.open()
}

const activityInfoText = computed(() => {
  if (goodsDetail.value.promotion_end_time) {
    const howDayGo = dayjs(goodsDetail.value.promotion_end_time).diff(dayjs(), 'day')
    return `${goodsDetail.value.promotion_end_time}，剩余${howDayGo + 1}天`
  } else {
    return ''
  }
})

const onCopy = async () => {
  // const { product_id, plan_id, plan_type } = props.goodsDetail
  // const productUrl = `https://pgy.xiaohongshu.com/microapp/selection/product-detail?itemId=${product_id}&planId=${plan_id}&planType=${plan_type}`
  copy(window.location.href)
  ElMessage.success('复制成功')
}

const addUser = type => {
  addShelfDialogRef.value?.onOpen(
    [
      {
        ...goodsDetail.value,
        sku_first: {
          sku_id_str: props.goodsSku.sku_first.sku_id_str
        }
      }
    ],
    type
  )
  trackEvent(
    'GoodsDetail',
    'Click',
    'AddShowcase',
    JSON.stringify({
      product_id: props.goodsDetail.product_id
    })
  )
}
</script>

<style scoped lang="scss"></style>
