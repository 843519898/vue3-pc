<template>
  <div class="mt-16 bg-#FFF rounded-20 p-24">
    <RankType :types="curTab" :rank_type="rank_type" class="mb-16" />
    <xhs-filter-category
      ref="xhsFilterCategoryRef"
      :deep="1"
      @category-product-change="handleCategoryChange"
    />
    <div class="flex items-center mt-8">
      <div class="text-#999999 text-14 ws-nowrap mr-24">周期</div>
      <el-select v-model="day" placeholder="Select" style="width: 210px" @change="emitFilterChange">
        <el-option
          v-for="item in weekList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </div>
  </div>
</template>

<script setup>
import XhsFilterCategory from '@/views/xhs/components/common/xhs-author-filter-category.vue'
import { generateWeekList } from '@/views/xhs/generateWeekList.js'
import RankType from '@/views/xhs/rank/components/rank-type.vue'

defineProps(['curTab', 'rank_type'])

// 组件引用
const xhsFilterCategoryRef = ref()

const weekList = generateWeekList()[0]
const day = ref(weekList[0].value)

// 定义事件
const emit = defineEmits(['filter-change'])

// 处理分类变化
const handleCategoryChange = () => {
  // 发送筛选事件
  emitFilterChange()
}

// 发送筛选条件变更事件
const emitFilterChange = () => {
  // 构建筛选参数
  const filterParams = {
    day: day.value,
    category: xhsFilterCategoryRef.value.state.category || ''
  }
  // 发送筛选事件
  emit('filter-change', filterParams)
}

const nodataFirst = ref(0)
const nodata = () => {
  if (nodataFirst.value === 0 && day.value === weekList[0].value) {
    day.value = weekList[1].value
    nodataFirst.value += 1
    emitFilterChange()
  }
}

// 暴露方法给父组件
defineExpose({
  nodata
})

// 初始化
onMounted(() => {
  // 如有需要，可以在这里添加初始化代码
})
</script>

<style scoped lang="scss"></style>
