<template>
  <el-dialog
    v-model="dialogVisible"
    append-to-body
    width="400px"
    class="confirm-ui-dialog"
    @close="onClose"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <img class="mr-8 h-20 w-20" src="@cdn?54830f1e83d7" alt="" />
        <div class="text-16 font-500 c-#1D2129">{{ title }}</div>
      </div>
    </div>
    <div class="mt-14 pl-28 text-14 c-#4E5969">{{ content }}</div>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          :loading="loading"
          class="h-32 w-60 flex-center"
          type="primary"
          @click="onOk"
        >{{ buttonMsg }}</el-button
        >
        <el-button class="mr-10 h-32 w-60 flex-center" @click="onClose">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script>
export default {
  name: 'ConfirmDialog',
  props: {
    buttonMsg: {
      type: String,
      default: () => {
        return '导出'
      }
    }
  },
  data() {
    return {
      dialogVisible: false,
      title: '',
      content: '',
      resolve: null,
      loading: false
    }
  },
  methods: {
    onClose() {
      this.dialogVisible = false
      this.loading = false
      this?.resolve(false)
    },
    onOk() {
      this.loading = true
      this?.resolve(true)
    },
    open(title, content) {
      this.dialogVisible = true
      this.title = title
      this.content = content
      return new Promise((resolve, reject) => {
        this.resolve = resolve
      })
    }
  }
}
</script>

<style lang="scss">
.confirm-ui-dialog {
  &::v-deep {
    .el-dialog {
      border-radius: 4px;

      .el-dialog__header {
        display: none;
      }

      .el-dialog__body {
        padding: 16px;
      }

      .el-dialog__footer {
        padding: 16px;

        .dialog-footer {
          display: flex;
          flex-direction: row-reverse;
        }

        .el-button {
          padding: 0;
          border-radius: 8px;
        }
      }
    }
  }
}
</style>
