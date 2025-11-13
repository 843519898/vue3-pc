<script setup>
import { openWindow } from '@/router/index.js'
import { getNumberShow } from '@/utils/tools.js'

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

<template>
  <div class="flex items-center">
    <!-- 头像区域 -->
    <div class="relative flex items-center">
      <img
        :src="props.item.author_avatar"
        class="w-80 h-80 rounded-full object-cover"
        alt="主播头像"
      />
      <!-- 排名标签 -->
      <div class="absolute left-1 top-1 min-w-[20px] h-5 flex items-center justify-center rounded">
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
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="flex flex-col gap-2 flex-1 ml-8">
      <!-- 标题和粉丝数 -->
      <div class="flex flex-col gap-1">
        <h3 class="text-[#1D2129] text-16px font-medium break-all">
          {{ props.item.author_name }}
        </h3>
        <div class="flex items-center mt-4">
          <span class="text-12px text-[#4E5969]"
            >粉丝数: {{ getNumberShow(props.item.fans_num) }}</span
          >
        </div>
      </div>

      <!-- 数据指标 -->
      <div class="flex flex-col mt-6">
        <div class="flex items-center gap-2">
          <span class="text-12 text-#86909C mr-2">上榜次数</span>
          <span class="text-12 text-[#4E5969]">
            {{ getNumberShow(props.item.ranking_times) }}次
          </span>
          <div class="w-1px h-12px bg-[#E5E6EB] mx-8px" />
          <span class="text-12 text-#86909C mr-2">带货场次</span>
          <span class="text-12 text-[#4E5969]">
            {{ getNumberShow(props.item.recent_sale_live_count) }}次
          </span>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-12 text-#86909C mr-2">场均销售额</span>
          <span class="text-12 text-[#4E5969]">
            {{ getNumberShow(props.item.sale_amount_avg) }}
          </span>
          <span class="text-12 text-#86909C mr-2 ml-8">近30天</span>
          <span
            class="ml4 fs24"
            :class="props.item.grow_up_rate > 0 ? 'text-#F42727' : 'text-#15b9b0'"
          >
            {{ props.item.grow_up_rate > 0 ? '+' : '' }}{{ props.item.grow_up_rate }}%
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
