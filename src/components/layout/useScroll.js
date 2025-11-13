import { ref, onMounted, onUnmounted } from 'vue'

export function useScroll() {
  const hasScrolledY = ref(false)

  const handleScroll = () => {
    hasScrolledY.value = window.scrollY > 0
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return {
    hasScrolledY
  }
}
