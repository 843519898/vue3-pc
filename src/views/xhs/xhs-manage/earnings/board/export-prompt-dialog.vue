<template>
  <el-dialog
    class="export-prompt-dialog"
    :visible.sync="visible"
    :show-close="true"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    width="352px"
    append-to-body
  >
    <div class="dialog-content">
      <div class="warning-header">
        <img src="@cdn?c8b660dca2dd" class="h-20 w-20" alt="" />
        <span class="text-16 font-500 text-#1D2129">导出数据</span>
      </div>

      <div class="warning-message mt-14 pl-29">蝉选仅支持导出近90天数据，请调整时间范围后重试。</div>

      <div class="dialog-footer">
        <el-button type="primary" class="confirm-button" @click="handleConfirm">确定</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: 'ExportPromptDialog',
  data() {
    return {
      visible: false
    }
  },
  methods: {
    handleConfirm() {
      this.visible = false
      this.$emit('confirm')
    },
    open() {
      this.visible = true
    }
  }
}
</script>

<style lang="scss">
.export-prompt-dialog {
  .el-dialog {
    border-radius: 8px;

    .el-dialog__header {
      display: none;
    }

    .el-dialog__body {
      padding: 16px;
    }
    // 自定义按钮样式
    .el-button {
      height: 32px;
      padding: 0 16px;
    }

    .dialog-content {
      .warning-header {
        display: flex;
        align-items: center;
        gap: 8px;

        .title {
          font-size: 16px;
          font-weight: 500;
          color: #1f2329;
        }
      }

      .warning-message {
        font-size: 14px;
        line-height: 1.5;
        color: #4e5969;
      }

      .dialog-footer {
        display: flex;
        justify-content: flex-end;
        margin-top: 24px;

        .confirm-button {
          min-width: 80px;
        }
      }
    }
  }
}
</style>
