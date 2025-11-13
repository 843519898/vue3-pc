<template>
  <el-dialog
    v-model="state.dialogVisible"
    draggable
    header-class="hide-header"
    custom-class="custom-dialog"
    width="300"
    @close="handleDialogClose"
  >
    <div class="bg-white rounded-20 p-16">
      <div class="flex items-center justify-between mb-4">
        <div class="text-16 text-#333 font-600">小红书APP扫码授权</div>
        <img src="@cdn?d9c22a5f1d60" class="w-20 h-20 cursor-pointer" @click="onClose" />
      </div>
      <div class="text-center text-12 text-#86909C mt-12">
        请使用最新版本小红书APP，扫码便于成功授权
      </div>

      <div class="relative w-150 h-150 mx-auto mt-12">
        <img
          v-if="state.code_base_64 && !state.isExpired"
          :src="`data:image/png;base64,${state.code_base_64}`"
          class="w-full h-full object-contain"
          alt="授权二维码"
        />
        <div
          v-if="state.isExpired || !state.code_base_64"
          class="absolute inset-0 flex items-center justify-center bg-gray-100 rounded"
        >
          <img
            src="https://cdn-static.chanmama.com/sub-module/static-file/4/5/d269a3220f"
            class="w-46 h-46 cursor-pointer"
            @click="refreshQrCode"
          />
        </div>
      </div>

      <div v-if="!state.isExpired" class="text-center mt-12 text-14">
        二维码有效期：{{ state.countdown }}秒
      </div>
      <div v-else class="text-center mt-12 text-14">二维码已过期，请点击刷新</div>
      <div class="text-12 text-#4E5969 text-center mt-12">授权后您可以</div>
      <div class="bg-#f9f9f9 p-12 rounded-12 mt-12">
        <div class="flex">
          <img
            src="https://cdn-static.chanmama.com/sub-module/static-file/8/1/39ed31aefd"
            class="w-16 h-16"
          />
          <span class="text-12 text-#4E5969 ml-8">解锁海量专属高佣商品，轻松添加到您的选品</span>
        </div>
        <div class="flex mt-14">
          <img
            src="https://cdn-static.chanmama.com/sub-module/static-file/8/1/39ed31aefd"
            class="w-16 h-16"
          />
          <span class="text-12 text-#4E5969 ml-8">轻松查看账号带货收益</span>
        </div>
        <div class="flex mt-14">
          <img
            src="https://cdn-static.chanmama.com/sub-module/static-file/8/1/39ed31aefd"
            class="w-16 h-16"
          />
          <span class="text-12 text-#4E5969 ml-8">同步账号基础信息</span>
        </div>
      </div>
    </div>
    <xiaochan-code-dialog ref="xiaochanCodeDialogRef" />
  </el-dialog>
</template>

<script setup>
import XiaochanCodeDialog from '@/views/xhs/components/common/xiaochan-code-dialog.vue'

import { ElMessage } from 'element-plus'

import NoDataCom from '@/components/common/no-data-com.vue'
import {
  getKuaishouAuth,
  getKuaishouCode,
  getKuaishouAuthCheck
} from '@/services/modules/xhs/auth.js'

const xiaochanCodeDialogRef = ref()
const emit = defineEmits(['ok'])
const state = reactive({
  dialogVisible: false,
  code_base_64: '',
  stateText: '',
  countdown: 60,
  isExpired: false,
  isError: false,
  timerId: null,
  checkAuthTimer: null
})

// 获取快手授权二维码
const getKuaishouLink = async () => {
  try {
    const {
      data: { data }
    } = await getKuaishouCode()
    state.code_base_64 = data.code_base_64
    state.stateText = data.state
    startCountdown()
    startAuthCheck()
  } catch (error) {
    ElMessage.error('获取授权二维码失败，请重试')
  }
}

// 开始倒计时
const startCountdown = () => {
  state.countdown = 60
  state.isExpired = false
  state.isError = false
  clearInterval(state.timerId)
  state.timerId = setInterval(() => {
    if (state.countdown > 0) {
      state.countdown--
    } else {
      state.isExpired = true
      clearInterval(state.timerId)
      clearInterval(state.checkAuthTimer)
    }
  }, 1000)
}

// 开始授权检查
const startAuthCheck = () => {
  clearInterval(state.checkAuthTimer)
  state.checkAuthTimer = setInterval(async () => {
    try {
      const {
        data: { data, errCode, errMsg }
      } = await getKuaishouAuthCheck({
        state: state.stateText
      })
      if (errCode !== 0) {
        state.isError = true
        ElMessage.error({
          message: errMsg,
          duration: 3000
        })
        clearInterval(state.checkAuthTimer)
        xiaochanCodeDialogRef.value.onOpen({
          title: '蝉小红推品官',
          img: resolveCDN('@cdn?62de7b363dd1'),
          desc: '微信扫码联系专属客服',
          errMsg: errMsg === '用户未入驻小红书平台' ? '未开通买手合作无法授权' : errMsg || ''
        })
      } else if (data?.result) {
        ElMessage.success('授权成功')
        clearInterval(state.checkAuthTimer)
        emit('ok')
        onClose()
      }
    } catch (error) {
      console.error('检查授权状态失败:', error)
    }
  }, 1000)
}

// 刷新二维码
const refreshQrCode = () => {
  getKuaishouLink()
}

// 打开弹窗
const onOpen = () => {
  state.dialogVisible = true
  state.isError = false
  getKuaishouLink()
}

// 关闭弹窗
const onClose = () => {
  state.dialogVisible = false
  clearInterval(state.timerId)
  clearInterval(state.checkAuthTimer)
  state.code_base_64 = ''
  state.isExpired = false
  state.isError = false
}

// 处理弹窗关闭
const handleDialogClose = () => {
  clearInterval(state.timerId)
  clearInterval(state.checkAuthTimer)
}

// 组件卸载时清理定时器
onUnmounted(() => {
  clearInterval(state.timerId)
  clearInterval(state.checkAuthTimer)
})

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
</style>
