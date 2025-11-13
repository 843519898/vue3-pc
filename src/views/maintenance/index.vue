<template>
  <div class="maintenance-page h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-16 720:p-32 1200:p-48">
    <!-- 主容器 -->
    <div class="maintenance-container bg-white rounded-16 shadow-lg max-w-800 w-full p-32 720:p-48 1200:p-64 text-center">
      <!-- 图标区域 -->
      <div class="icon-container mb-32">
        <div class="maintenance-icon w-120 h-120 720:w-160 720:h-160 1200:w-200 1200:h-200 mx-auto bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
          <img src="@cdn?45f5c1eda36b" alt="maintenance" class="w-full h-full">
        </div>
      </div>

      <!-- 标题 -->
      <h1 class="maintenance-title text-28 720:text-36 1200:text-42 font-bold text-gray-800 mb-16 leading-tight">
        {{ maintenanceTitle }}
      </h1>

      <!-- 维护信息 -->
      <div class="maintenance-info mb-32">
        <p class="text-16 720:text-18 1200:text-20 text-gray-600 leading-relaxed mb-16">
          {{ maintenanceMessage }}
        </p>
      </div>

      <!-- 维护状态标识 -->
      <div v-if="isRunning || isUpgrade" class="status-indicators mb-24">
        <div v-if="isRunning" class="inline-flex items-center bg-red-100 text-red-800 px-12 py-6 rounded-full text-14 mr-8 mb-8">
          <div class="w-8 h-8 bg-red-500 rounded-full mr-6 animate-pulse"></div>
          正在维护中
        </div>
        <div v-else-if="isUpgrade" class="inline-flex items-center bg-blue-100 text-blue-800 px-12 py-6 rounded-full text-14 mb-8">
          <div class="w-8 h-8 bg-blue-500 rounded-full mr-6"></div>
          系统计划维护
        </div>
      </div>

      <!-- 预计恢复时间 -->
      <div v-if="showMaintenanceTime" class="recovery-time bg-orange-50 border border-orange-200 rounded-8 p-20 720:p-24 1200:p-28 mb-32">
        <div class="flex items-center justify-center mb-12">
          <svg class="w-20 h-20 720:w-24 720:h-24 text-orange-500 mr-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="text-16 720:text-18 1200:text-20 text-orange-800 font-medium">维护时间</span>
        </div>
        <div class="text-14 720:text-16 1200:text-18 text-orange-700 space-y-4">
          <p v-if="formattedStartTime">开始时间: {{ formattedStartTime }}</p>
          <p v-if="formattedEndTime">预计结束: {{ formattedEndTime }}</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

// 维护信息类型定义
interface MaintenanceInfo {
  running: boolean
  upgrade: boolean
  start_at: string
  end_at: string
  label: string
}

// 响应式数据
const route = useRoute()
const platform = ref<string>('')
const isMini = ref<boolean>(false)
const maintenanceInfo = ref<MaintenanceInfo | null>(null)
const currentTime = ref<number>(Date.now())

// 定时器引用
let timeInterval: NodeJS.Timeout | null = null

// 计算属性
const isRunning = computed(() => maintenanceInfo.value?.running ?? false)
const isUpgrade = computed(() => maintenanceInfo.value?.upgrade ?? false)

const maintenanceTitle = computed(() => {
  if (!maintenanceInfo.value) return '系统维护中'
  if (isRunning.value) {
    return '系统维护中'
  }
  if (isUpgrade.value) {
      return '系统计划维护'
    }
  return '系统维护中'
})

const maintenanceMessage = computed(() => {
  return maintenanceInfo.value?.label || '系统正在维护中，带来不便，敬请谅解'
})

const showMaintenanceTime = computed(() => {
  return maintenanceInfo.value && (maintenanceInfo.value.start_at || maintenanceInfo.value.end_at)
})

const formattedStartTime = computed(() => {
  if (!maintenanceInfo.value?.start_at) return ''
  const timestamp = parseInt(maintenanceInfo.value.start_at) 
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm')
})

const formattedEndTime = computed(() => {
  if (!maintenanceInfo.value?.end_at) return ''
  const timestamp = parseInt(maintenanceInfo.value.end_at) 
  return dayjs(timestamp).format('YYYY-MM-DD HH:mm')
})
 
parseUrlParams()

// 解析URL参数
function parseUrlParams(): void {
  try {
    // 获取平台参数
    platform.value = (route.query.platform as string) || ''
    
    // 获取是否小程序参数
    const miniParam = route.query.isMini as string
    isMini.value = miniParam === '1' || miniParam === 'true'
    
    // 获取维护信息参数
    const maintenanceParam = route.query.maintenanceInfo as string
    if (maintenanceParam) {
      try {
        const decodedParam = decodeURIComponent(maintenanceParam)
        const info = JSON.parse(decodedParam) as MaintenanceInfo
        maintenanceInfo.value = info
      } catch (e) {
        console.error('解析维护信息失败:', e)
        // 如果解析失败，设置默认值
        maintenanceInfo.value = {
          running: true,
          upgrade: false,
          start_at: '',
          end_at: '',
          label: '系统维护中，带来不便，敬请谅解'
        }
      }
    } else {
      // 设置默认维护信息
      maintenanceInfo.value = {
        running: true,
        upgrade: false,
        start_at: '',
        end_at: '',
        label: '系统维护中，带来不便，敬请谅解'
      }
    }
    
    // 根据平台调整页面标题
    if (platform.value) {
      document.title = '系统维护页'
    }
  } catch (error) {
    console.error('解析URL参数失败:', error)
  }
}

 
</script>
