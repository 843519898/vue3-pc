<template>
  <div
    v-if="isEditStatus"
    :class="[!isAbsolute ? 'fixed' : 'absolute']"
    class="bottom-70 left-50% z-2000 -translate-x-50%"
  >
    <div class="h-52 flex items-center">
      <div class="mr-11 cursor-pointer" @click="closeEdit">
        <img class="h-20 w-20" src="@cdn?279e90838989" alt="" />
      </div>
      <div
        style="box-shadow: 0 0 12px 0 rgb(255 119 82 / 20%)"
        class="relative h-full flex items-center border-1 border-primary rounded-32 border-solid bg-#FFF8F6 pl-22 text-14"
      >
        <div class="mr-20 flex items-center">
          <el-checkbox
            :model-value="isAllSelected"
            :indeterminate="isIndeterminate"
            @change="handleCheckAllChange"
          >
            <div class="font-500 c-#1D2129">全选({{ selectedCount }}/{{ total }})</div>
          </el-checkbox>
          <el-tooltip
            v-model:visible="state.tooltipShow"
            effect="dark"
            :content="`每次最多可选${maxNum}个商品`"
            placement="top"
          >
            <!--            v-show="total === maxNum && limitFlag"-->
            <img
              class="ml-4 h-14 w-14 cursor-pointer relative top-2"
              src="@cdn?aedeefd8ba43"
              alt=""
            />
          </el-tooltip>
        </div>
        <div v-if="showCollect" class="mr-20 cursor-pointer c-#4E5969" @click="cancelCollect">
          取消收藏
        </div>
        <div
          v-if="false"
          class="mr-20 flex cursor-pointer items-center c-primary"
          @click="copyLink"
        >
          <img class="h-14 w-14" src="@cdn?f8e0b7c0ed4e" alt="" />
          <div class="">复制链接</div>
        </div>
        <div
          class="h-full w-132 flex-center cursor-pointer rounded-32 bg-primary c-#fff"
          style="box-shadow: 0 0 12px 0 rgb(255 119 82 / 20%)"
          @click="addShowcase"
        >
          <img class="h-16 w-16" src="@cdn?0308171ddaef" alt="" />
          <div class="ml-4">添加货架</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, watch } from 'vue'

import { ElMessage } from 'element-plus'

const props = defineProps({
  isEditStatus: {
    type: Boolean,
    default: false
  },
  isAbsolute: {
    type: Boolean,
    default: false
  },
  maxNum: {
    type: Number,
    default: 30
  },
  total: {
    type: Number,
    default: 0
  },
  selectedCount: {
    type: Number,
    default: 0
  },
  isAllSelected: {
    type: Boolean,
    default: false
  },
  isIndeterminate: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits([
  'update:isEditStatus',
  'onAddShowcase',
  'checkAll',
  'cancelCollect',
  'copyLink'
])

// 状态管理
const state = reactive({
  tooltipShow: false
})

const showCollect = ref(false)
const limitFlag = computed(() => props.selectedCount >= props.maxNum)

watch(
  () => props.total,
  val => {
    if (val >= props.maxNum) {
      state.tooltipShow = true
    }
  }
)

// 全选/取消全选
const handleCheckAllChange = val => {
  if (val && props.total > props.maxNum) {
    state.tooltipShow = true
    setTimeout(() => {
      state.tooltipShow = false
    }, 3000)
  }
  emit('checkAll', val)
}

// 取消收藏
const cancelCollect = () => {
  emit('cancelCollect')
}

// 复制链接
const copyLink = () => {
  emit('copyLink')
}

// 关闭编辑模式
const closeEdit = () => {
  emit('update:isEditStatus', false)
}

// 添加橱窗
const addShowcase = () => {
  if (props.selectedCount === 0) {
    ElMessage.warning('请选择要添加的商品')
    return
  }
  emit('onAddShowcase')
}

// 暴露方法给父组件
defineExpose({
  closeEdit
})
</script>

<style scoped>
.el-tooltip__trigger:focus-visible {
  outline: none;
}
</style>
