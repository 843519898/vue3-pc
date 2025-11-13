<template>
  <div class="mt-16 bg-#FFF rounded-20 p-24">
    <ks-filter-category
      ref="ksFilterCategoryRef"
      :deep="1"
      @category-product-change="handleCategoryChange"
    />
    <div class="flex items-center mt-24">
      <!--      <div class="text-#999999 text-14 ws-nowrap mr-24">佣金筛选</div>-->
      <!--      <ks-filter-cos ref="ksFilterCosRef" @change="handleCosChange"></ks-filter-cos>-->
      <div class="text-#999999 text-14 ws-nowrap mr-24">价格筛选</div>
      <ks-filter-input ref="ksFilterInputRef" @change="handlePriceChange" />
    </div>
  </div>
</template>

<script setup>
import KsFilterCategory from '@/views/kuaishou/components/common/ks-filter-category.vue'
import KsFilterInput from '@/views/kuaishou/components/common/ks-filter-input.vue'
// import KsFilterCos from "@/views/kuaishou/components/common/ks-filter-cos.vue";

// 组件引用
const ksFilterCategoryRef = ref()
// const ksFilterCosRef = ref();
const ksFilterInputRef = ref()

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

// 发送筛选条件变更事件
const emitFilterChange = () => {
  // 构建筛选参数
  const filterParams = {
    price_min: ksFilterInputRef.value.state.start ?? '',
    price_max: ksFilterInputRef.value.state.end ?? '',
    // cos_min: ksFilterCosRef.value.state.start ?? '',
    // cos_max: ksFilterCosRef.value.state.end ?? '',
    bring_type: 0,
    cmm_cid: ksFilterCategoryRef.value.state.category || '',
    cmm_cid_snd: ksFilterCategoryRef.value.state.innerValue[0] || ''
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
