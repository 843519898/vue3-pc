<template>
  <layout>
    <div class="min-h-calc bg-#F9F9F9">
      <div class="container-width mx-auto">
        <router-view />
      </div>
    </div>
  </layout>
</template>
<script setup>
import Layout from '@/views/kuaishou/components/layout.vue'
</script>

<style scoped lang="scss">
.container-width {
  width: 1200px;
}

@media screen and (width <= 1440px) {
  .container-width {
    width: 964px;
  }
}
</style>
