<template>
  <div class="flex items-center cursor-pointer relative" @click="onDetail">
    <img
      v-if="props.index === 0"
      src="@cdn?5a028494cb2d"
      class="w-19 h-22 absolute left-6 -top-3"
    />
    <img
      v-if="props.index === 1"
      src="@cdn?4991e6d14995"
      class="w-19 h-22 absolute left-6 -top-3"
    />
    <img
      v-if="props.index === 2"
      src="@cdn?5888519631dc"
      class="w-19 h-22 absolute left-6 -top-3"
    />
    <img :src="solveCdnImgUrlResize(80, props.item.product_cover)" class="w-80 h-80 rounded-4" />
    <div class="ml-8">
      <div class="text-#1D2129 text-14 font-500 ellipsis-1">
        {{ props.item.product_name }}
      </div>
      <div class="text-#1D2129 text-14 font-600 mt-4">
        ￥<span>{{ formatPrice(props.item.activity_price || props.item.price) }}</span>
      </div>
      <div class="flex mt-11">
        <div
          class="px-4 flex items-center h-20 text-primary text-12 border-.5 border-solid border-#FFD9CC rounded-2"
          style="
            background: linear-gradient(
              264.56deg,
              rgb(255 247 241 / 50%) -14.93%,
              rgb(255 224 213 / 50%) 89.95%,
              rgb(255 237 227 / 50%) 89.95%
            );
          "
        >
          <span>蝉选高佣</span>
          <span class="font-600 ml-2">{{ props.item.activity_cos_ratio }}%</span>
        </div>
        <div
          class="px-4 flex items-center h-20 text-primary text-12 border-.5 border-solid border-#FFD9CC rounded-2 ml-4"
          style="
            background: linear-gradient(
              264.56deg,
              rgb(255 247 241 / 50%) -14.93%,
              rgb(255 224 213 / 50%) 89.95%,
              rgb(255 237 227 / 50%) 89.95%
            );
          "
        >
          <span class="text-#1D2129">赚</span>
          <span class="font-600 ml-2">¥{{ props.item.activity_cos_fee }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { openWindow } from '@/router/index.js'
import { formatPrice, solveCdnImgUrlResize } from '@/utils/tools.js'

const props = defineProps({
  item: {
    type: Object,
    default: () => {}
  },
  index: {
    type: Number,
    default: () => 0
  }
})

const onDetail = () => {
  openWindow({ name: 'xhsGoodsDetail', params: { id: props.item.product_id } })
}
</script>

<style scoped lang="scss"></style>
