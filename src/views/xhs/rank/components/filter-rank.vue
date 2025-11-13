<template>
  <div class="mt-16 bg-#FFF rounded-20 p-24">
    <RankType :types="curTab" :rank_type="rank_type" class="mb-16"></RankType>
    <xhs-filter-category
      ref="xhsFilterCategoryRef"
      :deep="1"
      @category-product-change="handleCategoryChange"
    />
    <div class="flex items-center mt-12">
      <div class="text-#999999 text-14 ws-nowrap mr-24">佣金筛选</div>
      <xhs-filter-input type="ratio" ref="xhsRatioFilterInputRef" @change="handleRatioChange" />
      <div class="text-#999999 text-14 ws-nowrap ml-24 mr-24">价格筛选</div>
      <xhs-filter-input ref="xhsPriceFilterInputRef" @change="handlePriceChange" />
    </div>
  </div>
</template>

<script setup>
import XhsFilterCategory from '@/views/xhs/components/common/xhs-filter-category.vue'
import XhsFilterInput from '@/views/xhs/components/common/xhs-filter-input.vue'
import RankType from '@/views/xhs/rank/components/rank-type.vue'

defineProps(['curTab', 'rank_type'])

// 组件引用
const xhsFilterCategoryRef = ref()
const xhsPriceFilterInputRef = ref()
const xhsRatioFilterInputRef = ref()

// 定义事件
const emit = defineEmits(['filter-change'])

// 处理分类变化
const handleCategoryChange = () => {
  // 发送筛选事件
  emitFilterChange()
}

// 处理价格变化
const handlePriceChange = () => {
  // 发送筛选事件
  emitFilterChange()
}

// 处理佣金变化
const handleRatioChange = () => {
  // 发送筛选事件
  emitFilterChange()
}

// 发送筛选条件变更事件
const emitFilterChange = () => {
  // 构建筛选参数
  const filterParams = {
    price_min: xhsPriceFilterInputRef.value.state.start ?? '',
    price_max: xhsPriceFilterInputRef.value.state.end ?? '',
    ratio_min: xhsRatioFilterInputRef.value.state.start ?? '',
    ratio_max: xhsRatioFilterInputRef.value.state.end ?? '',
    // cos_min: xhsFilterCosRef.value.state.start ?? '',
    // cos_max: xhsFilterCosRef.value.state.end ?? '',
    cmm_cid: xhsFilterCategoryRef.value.state.category || '',
    cmm_cid_snd: xhsFilterCategoryRef.value.state.innerValue[0] || ''
  }
  // 发送筛选事件
  emit('filter-change', filterParams)
}

// 暴露方法给父组件
defineExpose({})

// 初始化
onMounted(() => {
  // 如有需要，可以在这里添加初始化代码
})
</script>

<style scoped lang="scss"></style>
