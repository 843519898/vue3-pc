<template>
  <layout :is-white-bg="false">
    <div class="fixed top-0 left-0 right-0 flex -z-2">
      <div class="flex-1 h-500 bg-left" />
      <div class="flex-1 h-500 bg-right" />
    </div>
    <div class="bg-full fixed top-0 left-0 right-0 bottom-0 flex -z-3" />
    <div class="fixed top-0 w-1200 h-588 left-50% transform -translate-x-50% -z-1">
      <img src="@cdn?7ba496156d60" class="w-610 h-588 absolute right-0 top-0" />
    </div>
    <div
      class="fixed top-0 left-0 right-0 flex overflow-hidden z-100 overflow-hidden transition-all duration-300"
      :class="[state.isScrolled ? 'h-166 opacity-100' : 'h-0 opacity-0']"
    >
      <div class="bg-left h-500 flex-1 transition-all duration-300" />
      <div class="bg-right h-500 flex-1 transition-all duration-300" />
    </div>
    <div>
      <div class="container-width mx-auto">
        <home-search />
        <hot-goods />
        <home-item-list />
      </div>
    </div>
  </layout>
</template>
<script setup>
import Layout from '@/views/kuaishou/components/layout.vue'
import HomeItemList from '@/views/kuaishou/home/components/home-item-list.vue'
import HomeSearch from '@/views/kuaishou/home/components/home-search.vue'
import HotGoods from '@/views/kuaishou/home/components/hot-goods.vue'

const state = reactive({
  isScrolled: false
})

const handleScroll = () => {
  state.isScrolled = window.scrollY > 10
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
.bg-left {
  background: linear-gradient(150deg, #e6eefc, white, white);
}

.bg-right {
  background: linear-gradient(210deg, #fef0e0, white, white);
}

.bg-full {
  background: linear-gradient(180deg, white, white, #f7f7f7);
}

.container-width {
  width: 1200px;
}

@media screen and (width <= 1440px) {
  .container-width {
    width: 964px;
  }
}
</style>
