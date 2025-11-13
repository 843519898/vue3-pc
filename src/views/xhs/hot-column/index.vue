<template>
  <layout>
    <div class="min-h-calc pb-24 container-width">
      <div>
        <img src="@cdn?e2bd18d5bdc6" class="w-full" alt="" />
      </div>
      <column-list />
    </div>
  </layout>
</template>

<script setup>
import Layout from '@/views/xhs/components/layout.vue'

import ColumnList from './components/column-list.vue'

const state = reactive({})

const libraryListRef = ref()

const searchFilter = searchInfo => {
  libraryListRef.value.searchFilter(searchInfo)
}
</script>

<style scoped lang="scss">
.container-width {
  width: 1200px;
  margin: 0 auto;
}

@media screen and (width <= 1440px) {
  .container-width {
    width: 964px;
  }
}
</style>
