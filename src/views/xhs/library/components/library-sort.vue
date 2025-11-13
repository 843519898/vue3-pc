<template>
  <div
    class="rounded-12 flex items-center justify-between pt-18 pl-20 pb-18 pr-20 sticky top-70 z-110 bg-#FFF"
  >
    <div class="flex items-center">
      <div
        v-for="(item, index) in short_list_library"
        :key="index"
        class="mr-24 text-#4E5969 text-13 cursor-pointer"
        :class="[searchInfo.sort_column === item.sort_column ? 'text-primary' : '']"
        @click="onClickSort(item)"
      >
        <span>{{ item.name }}</span>
        <el-icon v-if="item.sort_column !== 'base_score'" class="ml-6">
          <CaretBottom
            color="#C9CDD4"
            class="text-12"
            :class="[searchInfo.sort_column === item.sort_column ? 'text-primary' : '']"
          />
        </el-icon>
      </div>
    </div>
    <div class="flex items-center">
<!--      <div-->
<!--        v-if="false"-->
<!--        class="w-36 h-36 bg-#F7F8FA rounded-8 flex items-center justify-center ml-40 cursor-pointer"-->
<!--      >-->
<!--        <img src="@cdn?4c7658640592" class="w-18 h-18" />-->
<!--      </div>-->
<!--      <div-->
<!--        class="w-102 h-36 bg-#F7F8FA rounded-8 flex items-center justify-center ml-16 cursor-pointer text-#4E5969 text-14"-->
<!--        @click="onEdit"-->
<!--      >-->
<!--        <span>{{ props.isEditStatus ? '退出批量' : '批量加货架' }}</span>-->
<!--      </div>-->
    </div>
  </div>
</template>
<script setup>
import { CaretBottom } from '@element-plus/icons-vue'

import { short_list_library } from '@/views/xhs/components/common/product-select.js'

const emit = defineEmits(['searchFilter', 'onEditGoods'])

const props = defineProps({
  isEditStatus: {
    type: Boolean,
    default: false
  }
})

const searchInfo = reactive({
  sort_column: 'base_score',
  order_by: 'desc'
})

const getFilterParams = () => {
  return searchInfo
}

const onClickSort = item => {
  searchInfo.sort_column = item?.sort_column
  emit('searchFilter')
}

const onEdit = () => {
  emit('onEditGoods')
}

defineExpose({
  getFilterParams
})
</script>

<style scoped lang="scss"></style>
