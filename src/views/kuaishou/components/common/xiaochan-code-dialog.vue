<template>
  <el-dialog
    v-model="state.dialogVisible"
    draggable
    append-to-body
    header-class="hide-header"
    custom-class="custom-dialog"
    width="316"
    @close="handleDialogClose"
  >
    <div class="bg-#FFF rounded-12 p-16 pb-48">
      <div class="flex justify-end">
        <img src="@cdn?099468d357cd" class="w-20 h-20 cursor-pointer" @click="handleDialogClose" />
      </div>
      <div class="mt-12 text-#1D2129 text-16 font-600 text-center">联系小蝉同学</div>
      <div class="pt-16 flex justify-center">
        <img src="@cdn?b3d133566df4" class="h-168 w-168" />
      </div>
      <div class="text-#86909C text-12 mt-8 text-center">微信扫码获取帮助</div>
    </div>
  </el-dialog>
</template>
<script setup>
const state = reactive({
  dialogVisible: false
})

const onOpen = () => {
  state.dialogVisible = true
}

const handleDialogClose = () => {
  state.dialogVisible = false
}

defineExpose({
  onOpen
})
</script>

<style scoped lang="scss"></style>
