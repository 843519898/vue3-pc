<template>
  <el-dialog
    v-model="state.dialogVisible"
    draggable
    header-class="hide-header"
    custom-class="custom-dialog"
    title="Tips"
    width="800"
  >
    <div class="bg-#F7F8FA rounded-20 p-16">
      <div class="flex items-center justify-between">
        <div class="text-16 text-#333 font-600">商品添加结果</div>
        <img src="@cdn?d9c22a5f1d60" class="w-20 h-20 cursor-pointer" @click="onClose" />
      </div>
      <div class="bg-#FFF mt-16 rounded-8 max-h-400 overflow-y-auto">
        <div v-for="(item, index) in state.list" :key="index" class="p-16">
          <div class="flex items-center justify-between">
            <div class="flex">
              <img
                :src="solveCdnImgUrlResize(56, item.product_cover)"
                class="w-56 h-56 rounded-4"
              />
              <div class="ml-8 flex flex-col justify-between">
                <div class="text-14 text-#333 font-500 ellipsis-1">
                  {{ item.product_name }}
                </div>
                <div class="flex mt-4">
                  <div
                    v-if="isSuccessNum(item.Account)"
                    class="rounded-full h-26 px-8 flex items-center"
                    style="
                      background: linear-gradient(90deg, #e1fae3 0%, rgb(225 250 227 / 0%) 100%);
                    "
                  >
                    <img src="@cdn?dbe5331803a8" class="w-14 h-14" />
                    <span class="ml-4 font-500 text-12 text-#1D2129"
                      >添加成功：{{ isSuccessNum(item.Account) }}个账号</span
                    >
                  </div>
                  <div
                    class="rounded-full h-26 px-8 ml-8 flex items-center"
                    style="
                      background: linear-gradient(90deg, #ffece8 0%, rgb(255 236 232 / 0%) 100%);
                    "
                  >
                    <img src="@cdn?be6a36d37cd5" class="w-14 h-14" />
                    <span class="ml-4 font-500 text-12 text-#1D2129"
                      >添加失败：{{ isErrorNum(item.Account) }}个账号</span
                    >
                  </div>
                </div>
              </div>
            </div>
            <div class="flex items-center cursor-pointer" @click="toggleExpand(index)">
              <span>{{ state.expandedItems[index] ? '收起' : '展开' }}</span>
              <img
                src="@cdn?181b474f2a0d"
                class="w-12 h-12 ml-4 rotate-icon"
                :class="{ active: !state.expandedItems[index] }"
              />
            </div>
          </div>
          <div v-show="state.expandedItems[index]">
            <el-table :data="filterSuccess(item.Account)" style="width: 100%" class="mt-16">
              <el-table-column prop="account_name" label="达人货架" width="180">
                <template #default="scope">
                  <div class="flex items-center">
                    <img :src="scope.row.account_cover" class="w-32 h-32 rounded-full" />
                    <span class="text-12 text-#1D2129 font-500 ml-8">{{
                      scope.row.account_name
                    }}</span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="err_msg" label="失败原因">
                <template #default="scope">
                  <span class="text-12 text-#4E5969">{{ scope.row.err_msg }}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <div
        v-if="state.filteredItemList.length > 0"
        class="bg-#FFF rounded-8 mt-12 h-88 flex items-center justify-between px-16"
      >
        <div class="flex items-center">
          <div v-for="(item, index) in take(5)(state.filteredItemList)" :key="index">
            <img :src="item.product_cover || item.cover" class="w-56 h-56 rounded-4 mr-4" />
          </div>
          <div v-if="isFilteredItemListLength > 5" class="text-#4E5969 text-14 font-500 ml-4">
            等{{ isFilteredItemListLength }}+商品
          </div>
        </div>
        <div
          class="rounded-full h-26 px-8 flex items-center"
          style="background: linear-gradient(90deg, #e1fae3 0%, rgb(225 250 227 / 0%) 100%)"
        >
          <img src="@cdn?dbe5331803a8" class="w-14 h-14" />
          <span class="ml-4 font-500 text-12 text-#1D2129"
            >添加成功：{{ state.list[0]?.Account?.length ?? 0 }}个账号</span
          >
        </div>
      </div>
      <div class="flex items-center justify-center pt-32">
        <el-button
          class="!bg-transparent !border-primary !rounded-8 !w-148"
          size="large"
          @click="onCode"
        >
          <div class="flex items-center">
            <img src="@cdn?c2ca4c0318c7" class="w-14 h-14 mr-4" />
            <span class="text-primary text-14">联系客服</span>
          </div>
        </el-button>
        <el-button class="!rounded-8 !w-148" type="primary" size="large" @click="onClose">
          返回选品
        </el-button>
      </div>
    </div>
    <xiaochan-code-dialog ref="xiaochanCodeDialogRef" />
  </el-dialog>
</template>
<script setup>
import { take } from 'ramda'

import { solveCdnImgUrlResize } from '@/utils/tools.js'
import XiaochanCodeDialog from '@/views/kuaishou/components/common/xiaochan-code-dialog.vue'

const xiaochanCodeDialogRef = ref()
const state = reactive({
  dialogVisible: false,
  list: [],
  filteredItemList: [],
  expandedItems: {} // 用于存储每个项目的展开状态
})

const onOpen = (list, itemList) => {
  // 过滤掉已经在 list 中的商品
  state.filteredItemList = itemList.filter(
    item => !list?.some(listItem => listItem.product_id === item.product_id)
  )
  state.list = list ?? []
  state.dialogVisible = true
  state.expandedItems = {
    0: true
  }
}

const onClose = () => {
  state.dialogVisible = false
}

const isSuccessNum = Account => {
  return Account.filter(item => item.status === 0).length
}

const isErrorNum = Account => {
  return Account.filter(item => item.status !== 0).length
}

const filterSuccess = Account => {
  return Account.filter(item => item.status !== 0)
}

const isFilteredItemListLength = computed(() => {
  return state.filteredItemList.length - 5
})

const toggleExpand = index => {
  state.expandedItems[index] = !state.expandedItems[index]
}

const onCode = () => {
  xiaochanCodeDialogRef.value.onOpen()
}

defineExpose({
  onOpen
})
</script>

<style scoped lang="scss">
.custom-dialog {
  :deep(.el-dialog__header) {
    display: none;
  }
}

.rotate-icon {
  transition: transform 0.3s ease;
}

.rotate-icon.active {
  transform: rotate(180deg);
}
</style>
