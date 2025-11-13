<template>
  <div class="sticky top-70 z-10080">
    <div
      class="flex flex-col items-center transition-all duration-300"
      :class="[state.isScrolled ? 'h-96' : 'pt-25 pb-25 h-165']"
    >
      <img
        src="@cdn?6105f62c4762"
        class="w-386 transition-all duration-300"
        :class="{ 'opacity-0 -translate-y-full': state.isScrolled }"
      />
      <img
        src="@cdn?974a9ce29157"
        class="w-132 absolute bottom-28 left-22 transition-all duration-300"
        :class="{ 'opacity-0 translate-y-full': !state.isScrolled }"
      />
      <div
        class="rounded-full w-640 border-2 border-solid border-#FF4906 h-48 bg-#FFF flex items-center justify-between pr-2 pl-4 absolute left-50% bottom-25 transform -translate-x-1/2"
      >
        <el-input
          v-model="state.keyword"
          placeholder="请输入商品名称、商品ID或链接"
          @change="onSearch"
        />
        <div
          class="rounded-full w-60 h-40 bg-#FF4906 flex items-center justify-center cursor-pointer"
          @click="onSearch"
        >
          <img src="@cdn?9b4b2e84b9d5" class="w-24 h-24" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive, onMounted, onUnmounted } from 'vue'
const router = useRouter()

const state = reactive({
  keyword: '',
  isScrolled: false
})

const handleScroll = () => {
  state.isScrolled = window.scrollY > 10
}

const onSearch = () => {
  router.push({ name: 'ksLibrary', query: { keyword: state.keyword } })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
::v-deep(.el-input) {
  .el-input__wrapper {
    box-shadow: none !important;
  }
}

.bg-left {
  background: linear-gradient(150deg, #e6eefc, white, white);
}

.bg-right {
  background: linear-gradient(210deg, #fef0e0, white, white);
}
</style>
