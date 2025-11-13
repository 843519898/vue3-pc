<template>
  <header-bar :is-white-bg="props.isWhiteBg" />
  <slot />
  <float-menu />
  <footer-bar />
</template>
<script setup>
import FooterBar from '@/components/common/footer-bar/index.vue'
import FloatMenu from '@/views/xhs/components/float-menu/index.vue'
import HeaderBar from '@/views/xhs/components/header-bar/index.vue'
const props = defineProps({
  isWhiteBg: {
    type: Boolean,
    default: true
  }
})
</script>

<style scoped lang="scss"></style>
