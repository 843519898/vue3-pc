<template>
  <el-dialog
    v-model="state.dialogVisible"
    draggable
    header-class="hide-header"
    custom-class="custom-dialog"
    width="352"
    @close="onClose"
  >
    <div class="bg-#FFF rounded-12 py-24 px-16 relative">
      <div class="flex items-center justify-between">
        <div class="text-16 text-#1D2129 font-600">推广链接</div>
        <img src="@cdn?60118683e03d" class="w-16 h-16 cursor-pointer" @click="onClose" />
      </div>
      <div class="mt-14 text-14">
        当前抖音号中无可用推广位，请先在
        <span class="text-primary">「个人中心」-「快手号管理」</span>中创建。
      </div>
      <div class="flex justify-end items-center mt-32">
        <el-button class="!bg-#F2F3F5 !border-none !text-#4E5969 !font-400" @click="onClose">
          我知道了
        </el-button>
        <el-button type="primary" class="!font-400" @click="onCreate"> 去创建 </el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script setup>
const router = useRouter()

const state = reactive({
  dialogVisible: false,
  item: {},
  xhsValue: '',
  xhsAuth: [],
  pidList: [],
  pid: '',
  linkObj: {}
})

const onOpen = () => {
  state.dialogVisible = true
}

const onClose = () => {
  state.dialogVisible = false
}

const onCreate = () => {
  router.push({ name: 'xhsAuth' })
}

defineExpose({
  onOpen
})
</script>

<style scoped lang="scss">
::v-deep(.el-select) {
  .el-select__wrapper {
    border-radius: 8px !important;
  }
}
</style>
