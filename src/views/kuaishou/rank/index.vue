<template>
  <layout>
    <div class="bg-#F9F9F9 min-h-calc pb-24">
      <div class="container-width mx-auto">
        <tabs-top v-model="state.rank_type" @change-tabs="changeTabs" />
        <filter-rank @filter-change="filterChange" />
        <div class="bg-#FFF rounded-20 mt-16 px-16 pb-16">
          <rank-table ref="rankTableRef" :rank_type="state.rank_type" />
        </div>
      </div>
    </div>
  </layout>
</template>

<script setup>
import Layout from '@/views/kuaishou/components/layout.vue'
import FilterRank from '@/views/kuaishou/rank/components/filter-rank.vue'
import RankTable from '@/views/kuaishou/rank/components/rank-table.vue'
import TabsTop from '@/views/kuaishou/rank/components/tabs-top.vue'

const rankTableRef = ref()
const route = useRoute()
const router = useRouter()

const state = reactive({
  rank_type: 1
})

// 从路由参数初始化 rank_type
state.rank_type = Number(route.query.rank_type) || 1

// 切换标签页
const changeTabs = () => {
  // 更新URL，不会触发完整的导航
  router.push({
    query: {
      ...route.query,
      rank_type: state.rank_type
    }
  })

  // 刷新表格数据
  refreshTableData()
}

// 处理筛选条件变化
const filterChange = params => {
  console.log(params, 'params')
  rankTableRef.value.refresh(params)
}

// 刷新表格数据
const refreshTableData = () => {
  if (rankTableRef.value) {
    rankTableRef.value.refresh({
      rank_type: state.rank_type
    })
  }
}

// 监听路由参数变化
watch(
  () => route.query.rank_type,
  newRankType => {
    if (newRankType && Number(newRankType) !== state.rank_type) {
      state.rank_type = Number(newRankType)
      refreshTableData()
    }
  }
)

// 组件挂载时初始化
onMounted(() => {
  refreshTableData()
})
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
