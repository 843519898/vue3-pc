import { ref, onMounted, onUnmounted } from 'vue'

import { useUserStore } from '@/stores/user.js'
const token = useUserStore()?.token ?? ''

export function useMixin(callback) {
  // 基础数据
  const page = ref(1)
  const size = ref(10)
  const loading = ref(false)
  const finished = ref(false)

  // 滚动监听函数
  const handleScroll = () => {
    // 获取页面滚动位置
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
    // 获取页面可视区域高度
    const clientHeight = document.documentElement.clientHeight
    // 获取页面总高度
    const scrollHeight = document.documentElement.scrollHeight

    // 判断是否滚动到底部（这里预留400px的距离）
    if (scrollHeight - scrollTop - clientHeight <= 400 && !loading.value && !finished.value) {
      loadMore()
    }
  }

  // 初始化
  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })

  // 组件卸载时移除滚动监听
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  // 加载更多数据的方法
  const loadMore = () => {
    if (loading.value || finished.value) return
    if (typeof callback === 'function') {
      callback()
    }
  }

  return {
    page,
    size,
    loading,
    finished,
    loadMore
  }
}
