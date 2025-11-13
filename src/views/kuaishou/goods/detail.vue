<template>
  <layout>
    <div class="bg-#F9F9F9 min-h-calc pb-24">
      <div class="m-auto w-1200 pt-24">
        <detail-info :goods-detail="goodsDetail" :goods-sku="goodsSku" />
        <div class="mt-16 flex">
          <shop-detail :goods-detail="goodsDetail" />
          <goods-detail :goods-detail="goodsDetail" />
        </div>
      </div>
    </div>
  </layout>
</template>
<script setup>
import { getGoodsDetail, getGoodsDetailSku } from '@/services/modules/kuai-shou/goods.js'
import Layout from '@/views/kuaishou/components/layout.vue'
import DetailInfo from '@/views/kuaishou/goods/components/detail-info.vue'
import GoodsDetail from '@/views/kuaishou/goods/components/goods-detail.vue'
import ShopDetail from '@/views/kuaishou/goods/components/shop-detail.vue'
const route = useRoute()
const product_id = route.params?.id ?? ''
const goodsDetail = ref({})
const goodsSku = ref()

onMounted(() => {
  getDetailGoods()
  getGoodsSku()
})

const getDetailGoods = async () => {
  const {
    data: { data }
  } = await getGoodsDetail({
    product_id: product_id
  })
  goodsDetail.value = data
}

const getGoodsSku = async () => {
  const {
    data: { data }
  } = await getGoodsDetailSku({
    product_id: product_id
  })
  goodsSku.value = data
}
</script>

<style scoped lang="scss"></style>
