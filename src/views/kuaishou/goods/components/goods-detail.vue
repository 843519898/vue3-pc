<template>
  <div class="rounded-20 bg-#FFF flex-1 py-24 px-16">
    <div class="flex items-center">
      <div class="bg-#FF5110 w-4 h-14 rounded-full" />
      <span class="text-#333 text-16 font-500 ml-8">商品保障</span>
    </div>
    <div class="mt-16 bg-#F7F9FA rounded-12 p-12 flex items-center">
      <img src="@cdn?1f61215bc2f5" class="w-28 h-28" />
      <span class="ml-12 text-#333 text-14">{{ state.detail.send_text }}</span>
    </div>
    <el-divider content-position="center"> 商品详情 </el-divider>
    <div class="flex flex-col">
      <img
        v-for="(item, index) in state.detail.desc_imgs"
        :key="index"
        :src="item"
        class="w-full block"
      />
    </div>
  </div>
</template>
<script setup>
import { getGoodsDesc } from '@/services/modules/kuai-shou/goods.js'

const props = defineProps({
  goodsDetail: {
    type: Object,
    default: () => {}
  }
})

const state = reactive({
  detail: {}
})

watch(
  () => props.goodsDetail,
  val => {
    getDescDetail(val)
  }
)

const getDescDetail = async ({ product_id }) => {
  const {
    data: { data }
  } = await getGoodsDesc({
    product_id: product_id
  })
  state.detail = data
}
</script>
<style scoped lang="scss">
::v-deep .el-divider__text {
  color: #86909c;
}
</style>
