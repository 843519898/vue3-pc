<template>
  <el-dialog
    v-model:visible="visible"
    width="352px"
    :close-on-click-modal="false"
    :show-close="false"
    :title="null"
    class="team-export-data-dialog"
    @close="handleClose"
  >
    <div class="mb-6 flex items-center justify-between">
      <div class="flex items-center">
        <img src="@cdn?c8b660dca2dd" class="h-20 w-20" alt="" />
        <div class="ml-8 text-16 font-500 text-#1D2129">导出数据</div>
      </div>
      <img src="@cdn?42a7b6c34b29" class="h-16 w-16 cursor-pointer" alt="" @click="handleClose" />
    </div>

    <div class="mt-14 pl-29">
      <div class="text-14 leading-22 text-#1D2129">
        准备以下数据预计耗时30分钟，完成后将您可在<span class="text-primary"
          >「收益看板」-「下载记录」</span
        >查看进度并下载。
      </div>
      <div class="mt-20">
        <div class="flex items-center">
          <div class="w-60 text-center text-14 leading-22 text-#1D2129">范围</div>
          <div
            class="flex flex-1 items-center rounded-2 bg-#F2F3F5 py-5 pl-12 text-14 leading-22 text-#C9CDD4"
          >
            {{ infoData.filter_type_name }}
          </div>
        </div>
        <div class="mt-20 flex items-center">
          <div class="w-60 text-center text-14 leading-22 text-#1D2129">时间</div>
          <div
            class="flex flex-1 items-center rounded-2 bg-#F2F3F5 py-5 pl-12 text-14 leading-22 text-#C9CDD4"
          >
            {{ getDateRangeText }}
          </div>
        </div>
        <div class="mt-20 flex items-center">
          <div class="w-60 text-center text-14 leading-22 text-#1D2129">数据</div>
          <div
            class="flex flex-1 items-center rounded-2 bg-#F2F3F5 py-5 pl-12 text-14 leading-22 text-#C9CDD4"
          >
            订单列表
          </div>
        </div>
        <div class="mt-20 flex items-center">
          <div class="w-60 text-center text-14 leading-22 text-#1D2129">商品</div>
          <div
            class="flex flex-1 items-center rounded-2 bg-#F2F3F5 py-5 pl-12 text-14 leading-22 text-#C9CDD4"
          >
            {{
              infoData.cx_order_type_name === '全部' ? '全部商品订单' : infoData.cx_order_type_name
            }}
          </div>
        </div>
      </div>
    </div>

    <div class="mt-20 flex justify-end">
      <el-button size="mini" class="w-60 border-none bg-#F2F3F5" @click="handleClose"
        >取消</el-button
      >
      <el-button type="primary" class="w-84" :loading="loading" size="mini" @click="handleConfirm"
        >确定导出</el-button
      >
    </div>
    <export-prompt-dialog ref="exportPromptDialogRef" />
  </el-dialog>
</template>

<script>
import { createDownloadRecord } from '@/services/modules/xhs/matrix-team.js'

import ExportPromptDialog from './export-prompt-dialog.vue'

export default {
  name: 'ExportDataDialog',
  components: {
    ExportPromptDialog
  },
  data() {
    return {
      visible: false,
      loading: false,
      resolvePromise: null,
      rejectPromise: null,
      infoData: {},
      formData: {}
    }
  },

  computed: {
    getDateRangeText() {
      const { start_date, end_date } = this.infoData
      if (!start_date || !end_date || start_date.includes('00-00') || end_date.includes('00-00')) {
        return '全部'
      }
      return `${start_date} - ${end_date}`
    }
  },

  methods: {
    // 打开弹窗的方法
    open(infoData, formData) {
      this.infoData = { ...infoData }
      this.formData = { ...formData }
      console.log({ formData })
      this.visible = true
    },

    handleClose() {
      this.visible = false
      this.rejectPromise?.('用户取消操作')
      this.resetData()
    },

    async handleConfirm() {
      if (this.getDateRangeText === '全部') {
        this.$refs.exportPromptDialogRef.open()
        return
      }

      // 检查日期范围
      const { start_date, end_date } = this.infoData
      if (start_date && end_date) {
        const startDate = new Date(start_date)
        const endDate = new Date(end_date)
        const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))

        if (daysDiff > 90) {
          this.$refs.exportPromptDialogRef.open()
          return
        }
      }

      this.loading = true
      try {
        const {
          data: { code, msg }
        } = await createDownloadRecord(this.formData)
        if (!code) {
          this.resolvePromise?.()
          this.visible = false
          this.resetData()
          this.handleClose()
          this.$emit('success')
        } else {
          this.$message.error(msg)
        }
      } catch (error) {
        console.error(error)
        this.rejectPromise?.(error)
      } finally {
        this.loading = false
      }
    },

    resetData() {
      this.resolvePromise = null
      this.rejectPromise = null
    }
  }
}
</script>

<style lang="scss">
.team-export-data-dialog {
  .el-dialog {
    border-radius: 8px;

    .el-dialog__header {
      display: none;
    }

    .el-dialog__body {
      padding: 16px;
    }

    .el-dialog__footer {
      padding: 20px;
      border-top: 1px solid #e5e6eb;
    }

    // 自定义按钮样式
    .el-button {
      height: 32px;
      padding: 0 16px;
    }

    // 自定义内容区域最大高度，超出显示滚动条
    .el-dialog__body {
      max-height: 70vh;
      overflow-y: auto;
    }
  }
}

.team-group-input {
  .el-input {
    font-size: 14px !important;
  }

  input {
    background: #f2f3f5;
    border: none !important;
  }

  .el-input__icon {
    color: #4e5969;
  }

  .el-input-group__append {
    background-color: #f2f3f5 !important;
    border: none !important;
  }

  .el-textarea__inner {
    font-size: 14px !important;
    background-color: #f2f3f5 !important;
    border: none !important;
  }

  .el-tag {
    height: 24px;
    color: #1d2129;
    background-color: #fff;
    border: 1px solid #e5e6eb;
    border-radius: 2px;
  }
}
</style>
