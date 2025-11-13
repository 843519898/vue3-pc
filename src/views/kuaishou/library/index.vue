<template>
  <layout>
    <div class="bg-#F9F9F9 min-h-calc pb-24">
      <div class="container-width mx-auto pt-16">
        <library-filter-search @search-filter="searchFilter" />
        <library-list ref="libraryListRef" />
      </div>
    </div>
  </layout>
</template>
<script setup>
import Layout from '@/views/kuaishou/components/layout.vue'
import LibraryFilterSearch from '@/views/kuaishou/library/components/library-filter-search.vue'
import LibraryList from '@/views/kuaishou/library/components/library-list.vue'

const state = reactive({})

const libraryListRef = ref()

const searchFilter = searchInfo => {
  libraryListRef.value.searchFilter(searchInfo)
}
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
