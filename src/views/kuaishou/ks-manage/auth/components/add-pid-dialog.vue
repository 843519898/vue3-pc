<template>
  <el-dialog
    v-model="state.dialogVisible"
    draggable
    header-class="hide-header"
    custom-class="custom-dialog"
    title="Tips"
    width="352"
    @close="onClose"
  >
    <div class="p-16 bg-#FFF rounded-8">
      <div class="flex items-center justify-between mb-14">
        <span class="text-#1D2129 text-16 font-500">添加推广位</span>
        <img src="@cdn?60118683e03d" class="w-16 h-16 cursor-pointer" @click="onClose" />
      </div>
      <el-form
        ref="ruleFormRef"
        style="max-width: 600px"
        :model="ruleForm"
        :rules="rules"
        label-width="auto"
        status-icon
      >
        <el-form-item label="推广位名称" prop="promotionBitName">
          <el-input v-model="ruleForm.promotionBitName" />
        </el-form-item>
      </el-form>
      <div class="flex items-center justify-end mt-32">
        <el-button class="!bg-#F2F3F5 !border-none" @click="onClose"> 取消 </el-button>
        <el-button type="primary" @click="onSubmit"> 确定 </el-button>
      </div>
    </div>
  </el-dialog>
</template>
<script setup>
import { addKsPid, editKsPid } from '@/services/modules/kuai-shou/auth.js'

const emit = defineEmits(['ok'])
const state = reactive({
  dialogVisible: false,
  item: {},
  isDetailObj: {}
})

const ruleForm = reactive({
  promotionBitName: ''
})

const rules = reactive({
  promotionBitName: [{ required: true, message: '请输入推广位名称', trigger: 'blur' }]
})

const ruleFormRef = ref()

const onOpen = (item, row) => {
  state.item = item
  if (row) {
    ruleForm.promotionBitName = row.promotionBitName
    state.isDetailObj = row
  }
  state.dialogVisible = true
}

const onClose = () => {
  state.dialogVisible = false
  ruleForm.promotionBitName = ''
}

const onSubmit = async () => {
  ruleFormRef.value.validate(async valid => {
    if (valid) {
      if (!state.isDetailObj?.cpsPid) {
        const {
          data: { code, errMsg }
        } = await addKsPid({
          openId: state.item.author_id,
          promotionBitName: ruleForm.promotionBitName
        })
        if (code !== 0) {
          ElMessage.error(errMsg)
          setTimeout(() => {
            window.open(
              'https://at4tln277g.feishu.cn/docx/LIRRdhUuqoB6dhxmmmmcqPq5nHd?from=from_copylink'
            )
          }, 1000)
          return
        }
        emit('ok')
        ElMessage.success('添加成功')
        onClose()
      } else {
        const {
          data: { code, errMsg }
        } = await editKsPid({
          openId: state.item.author_id,
          cpsPid: state.isDetailObj.cpsPid,
          promotionBitName: ruleForm.promotionBitName
        })
        if (code !== 0) {
          ElMessage.error(errMsg)
          return
        }
        emit('ok')
        ElMessage.success('编辑成功')
        onClose()
      }
    }
  })
}

defineExpose({
  onOpen
})
</script>

<style scoped lang="scss"></style>
