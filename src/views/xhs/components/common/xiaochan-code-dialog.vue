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
      <div class="mt-12 text-#1D2129 text-16 font-600 text-center">{{ state.title }}</div>
      <div class="pt-16 flex justify-center">
        <img :src="state.img" class="h-168 w-168" />
      </div>
      <div v-if="state.errMsg" class="mt-16px mb-16px bg-#ff562814 text-#ff5628 text-12px rounded-2 py-8px text-center">
        {{ state.errMsg }}
      </div>
      <div class="text-#86909C text-12 mt-8 text-center">{{ state.desc }}</div>
    </div>
  </el-dialog>
</template>
<script setup>
const state = reactive({
  dialogVisible: false,
  title: '',
  img: '',
  desc: '',
  errMsg: ''
})

const onOpen = (options = {}) => {
  state.title = options.title || '扫码联系蝉小红推品官'
  state.img = options.img || resolveCDN('@cdn?62de7b363dd1')
  state.desc = options.desc || '微信扫码获取帮助'
  state.errMsg = options.errMsg || ''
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
