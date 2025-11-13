<template>
  <el-dialog
    :visible.sync="visible"
    width="552px"
    :close-on-click-modal="false"
    :show-close="false"
    :title="null"
    class="team-download-history-dialog"
    @close="handleClose"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <div class="text-16 font-500 text-#1D2129">数据下载</div>
      </div>
      <img src="@cdn?42a7b6c34b29" class="h-16 w-16 cursor-pointer" alt="" @click="handleClose" />
    </div>

    <div class="mt-8 text-12 leading-20 text-#86909C">
      请求下载的数据将保留7天，请在有效期内下载。请注意，订单状态会变动，部分统计可能与平台计算结果不完全一致。
    </div>
    <div class="mb-10 mt-16 bg-#E5E6EB h-1!"></div>
    <div
      ref="scrollContainer"
      v-loading="loading"
      class="scroll-container mt-8 h-full max-h-600 min-h-400 overflow-y-auto"
      @scroll="handleScroll"
    >
      <div class="px-12">
        <div
          v-for="item in downloadRecordList"
          :key="item.id"
          class="relative flex items-center justify-between py-16"
          style="border-bottom: 1px solid #f2f3f5"
        >
          <div class="flex flex-1 items-center">
            <img
              src="@cdn?b4cf47f93849"
              class="h-28 w-28 shrink-0"
              :class="isExpired(item.expired_time) ? 'opacity-60' : ''"
            />
            <div class="ml-8">
              <div
                class="ellipsis-1 flex-1 cursor-pointer text-14 leading-22"
                :class="isExpired(item.expired_time) ? 'text-#C9CDD4' : 'text-#1D2129'"
              >
                {{ item.task_name }}
              </div>
              <div class="mt-2">
                <div
                  v-if="item.status === 2"
                  class="text-12"
                  :class="isExpired(item.expired_time) ? 'text-#C9CDD4' : 'text-#86909C'"
                >
                  过期时间：{{ item.expired_time }}
                </div>
                <div
                  v-else
                  class="text-12"
                  :class="isExpired(item.expired_time) ? 'text-#C9CDD4' : 'text-#86909C'"
                >
                  请求时间：{{ item.created_at }}
                </div>
              </div>
            </div>
          </div>
          <div class="min-w-120 flex shrink-0 items-center justify-end">
            <div v-if="isExpired(item.expired_time)" class="text-12 text-#C9CDD4">已过期</div>
            <div v-else-if="item.status === 0" class="flex items-center">
              <img src="@cdn?65d6b4fe4068" class="loading-spin mr-4 h-14 w-14" alt="" />
              <span class="text-12 text-#86909C">准备中</span>
            </div>
            <div
              v-else-if="item.status === 2"
              class="download-btn flex cursor-pointer items-center justify-center"
              @click="handleDownload(item)"
            >
              <img src="@cdn?2dd10654ee1c" class="mr-4 h-14 w-14" alt="" />
              下载
            </div>
            <div v-else-if="item.status === 3" class="text-12 text-#F53F3F">请求失败，请重新导出</div>
          </div>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { createDownloadRecord, getDownloadRecordList } from '@/services/modules/xhs/matrix-team.js'
import { copyToClip } from '@/utils/tools'

export default {
  name: 'ExportDataDialog',
  data() {
    return {
      visible: false,
      loading: false,
      resolvePromise: null,
      rejectPromise: null,
      formData: {
        biz_type: 1,
        download_type: 2,
        page: 1,
        size: 10
      },
      total: 0,
      downloadRecordList: [],
      hasMore: true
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
    open() {
      this.visible = true
      this.getDownloadRecordList()
    },

    async getDownloadRecordList(isLoadMore = false) {
      if (!isLoadMore) {
        this.formData.page = 1
        this.downloadRecordList = []
      }

      try {
        this.loading = true
        const {
          data: { code, msg, data }
        } = await getDownloadRecordList(this.formData)
        if (!code) {
          const list = data?.list || []
          this.downloadRecordList = isLoadMore ? [...this.downloadRecordList, ...list] : list
          this.total = data?.page_info?.total_count || 0
          this.hasMore = this.downloadRecordList.length < this.total
        } else {
          this.$message.error(msg)
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    handleScroll(e) {
      if (this.loading) return
      const { scrollHeight, scrollTop, clientHeight } = e.target

      // 控制顶部阴影
      if (scrollTop > 0) {
        e.target.classList.add('show-top-shadow')
      } else {
        e.target.classList.remove('show-top-shadow')
      }

      // 控制底部阴影
      if (scrollHeight - scrollTop - clientHeight > 1) {
        e.target.classList.add('show-bottom-shadow')
      } else {
        e.target.classList.remove('show-bottom-shadow')
      }

      // 距离底部20px时触发加载
      if (scrollHeight - scrollTop - clientHeight < 20 && !this.loading && this.hasMore) {
        this.formData.page += 1
        this.getDownloadRecordList(true)
      }
    },

    handleClose() {
      this.visible = false
      this.rejectPromise?.('用户取消操作')
      this.resetData()
    },

    async handleConfirm() {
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
    },

    isExpired(expired_time) {
      const currentTime = new Date().getTime()
      const expiredTime = new Date(expired_time).getTime()
      return currentTime > expiredTime
    },

    handleDownload(item) {
      window.open(item.download_url, '_blank')
    },
    handleCopy(url) {
      copyToClip(url)
      this.$message.success('复制成功')
    }
  }
}
</script>

<style lang="scss">
.team-download-history-dialog {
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

    // 自定义内容区域最大高度，超出显示滚动条
    // .el-dialog__body {
    //   max-height: 70vh;
    //   overflow-y: auto;
    // }
  }

  .loading-spin {
    animation: rotate 1.5s infinite;
    animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1);
  }

  @keyframes rotate {
    0% {
      transform: rotate(0deg);
    }
    // 80% {
    //   transform: rotate(360deg);
    // }
    100% {
      transform: rotate(360deg);
    }
  }

  .download-btn {
    padding: 4px 12px !important;
    color: #4e5969;
    background-color: #f2f3f5;
    border: 1px solid #f2f3f5;
    border-radius: 8px;
    user-select: none;

    &:hover {
      opacity: 0.6;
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
