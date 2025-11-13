<template>
  <div class="shop-detail rounded-20 bg-#FFF w-282 flex-shrink-0 mr-16 p-16 h-532">
    <!-- 店铺基本信息 -->
    <div class="shop-header flex items-center">
      <div class="shop-avatar w-30 h-30 rounded-full overflow-hidden">
        <img
          v-if="shopInfo.shop_avatar"
          :src="shopInfo.shop_avatar"
          class="w-full h-full object-cover"
        />
        <img
          v-else
          src="https://cdn-static.chanmama.com/sub-module/static-file/e/f/131fa2ded5"
          class="w-full h-full"
        />
      </div>
      <div class="text-14 font-600 ml-10">
        {{ shopInfo.shop_name }}
      </div>
    </div>
    <div class="h-1 bg-#F5F5F5 mt-24 mb-12" />
    <div class="flex items-center">
      <span class="text-#999 text-12">商家体验分</span>
      <span class="text-16 font-semibold text-#333 ml-8">{{ shopInfo.expr_score }}</span>
      <!--      <img src="@cdn?4513460f099b" class="w-14 h-14 ml-8" />-->
    </div>
    <!-- 评分指标 -->
    <div class="flex justify-between mt-12">
      <div>
        <div class="flex items-center">
          <div class="text-16 mcds-demibold text-#333">
            {{ shopInfo.product_desc }}
          </div>
          <!--          <div class="level text-12 text-#FF4B33">高</div>-->
        </div>
        <div class="text-12 text-#999">商品体验</div>
      </div>
      <div>
        <div class="flex items-center">
          <div class="text-16 mcds-demibold">
            {{ shopInfo.product_serv || '2.23' }}
          </div>
          <!--          <div class="level text-12 text-#FF9300">中</div>-->
        </div>
        <div class="text-12 text-#999">售后分</div>
      </div>
      <div class="pr-20">
        <div class="flex items-center">
          <div class="text-16 mcds-demibold">
            {{ shopInfo.product_post || '1.23' }}
          </div>
          <!--          <div class="level text-12 text-#FF4B33">高</div>-->
        </div>
        <div class="text-12 text-#999">物流体验</div>
      </div>
    </div>
    <div class="h-1 bg-#F5F5F5 mt-24 mb-12" />
    <!-- 热销商品 -->
    <div>
      <h3 class="text-16 mb-12 text-#333">热卖商品</h3>
      <div>
        <div
          v-for="item in hotProducts"
          :key="item.product_id"
          class="cursor-pointer mb-12 flex"
          @click="goDetail(item.product_id)"
        >
          <div class="product-image w-72 h-72 rounded-8 overflow-hidden mr-8">
            <img :src="item.product_cover" alt="商品图片" class="w-full h-full object-cover" />
          </div>
          <div class="flex-1">
            <div class="text-12 ellipsis-1">
              {{ item.product_name }}
            </div>
            <div class="mt-4">
              <span class="text-12 mcds-demibold text-#333 font-600">¥</span>
              <span class="text-14 mcds-demibold ml-2">{{ item.price }}</span>
            </div>
            <div class="mt-10 flex items-center">
              <span class="text-12 text-#999">蝉选高佣</span>
              <span class="text-primary text-14 mcds-demibold ml-5">{{ item.cos_ratio }}%</span>
            </div>
            <div class="h-1 bg-#F5F5F5 mt-10" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { take } from 'ramda'

import { openWindow } from '@/router/index.js'
import { getKsShopBestGoods, getKsShopDetail } from '@/services/modules/kuai-shou/shop.js'

const props = defineProps({
  goodsDetail: {
    type: Object,
    default: () => {}
  }
})
const shopInfo = ref({})
const hotProducts = ref([])

watch(
  () => props.goodsDetail,
  val => {
    getShopApi(val)
    getBestGoods(val)
  }
)

const getShopApi = async ({ shop_id }) => {
  try {
    const {
      data: { data }
    } = await getKsShopDetail({
      shop_id: shop_id
    })
    shopInfo.value = data
  } catch (error) {
    console.error('获取店铺信息失败:', error)
  }
}

const getBestGoods = async ({ shop_id }) => {
  try {
    const {
      data: { data }
    } = await getKsShopBestGoods({
      shop_id: shop_id,
      size: 3,
      page: 1
    })
    let list = data.list ?? []
    list = list.filter(item => item.product_id !== props.goodsDetail.product_id)
    hotProducts.value = take(3)(list)
  } catch (error) {
    console.error('获取热销商品失败:', error)
  }
}

const goDetail = product_id => {
  openWindow({ name: 'ksGoodsDetail', params: { id: product_id } })
}
</script>

<style scoped lang="scss"></style>
