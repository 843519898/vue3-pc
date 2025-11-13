<template>
  <layout>
    <div class="bg-#F9F9F9 min-h-calc pb-24">
      <div class="container-width mx-auto">
        <tabs-top v-model="state.bring_type" :cur-rank="curRank" @change-tabs="changeTabs" />
        <template v-if="state.bring_type == 'author'">
          <filter-author-rank
            ref="filterAuthorRankRef"
            :rank_type="state.rank_type"
            :cur-tab="curTab"
            @filter-change="filterAuthorChange"
          />
        </template>
        <template v-else>
          <filter-rank
            :rank_type="state.rank_type"
            :cur-tab="curTab"
            @filter-change="filterChange"
          />
        </template>
        <div class="bg-#FFF rounded-20 mt-16 px-16 pb-16">
          <template v-if="state.bring_type == 'author'">
            <rank-author-table
              ref="rankTableRef"
              @on-none-data="onNodata"
              :rank-type="state.rank_type"
              :bring_type="state.bring_type"
            />
          </template>
          <template v-else>
            <rank-table
              ref="rankTableRef"
              :rank-type="state.rank_type"
              :bring_type="state.bring_type"
            />
          </template>
        </div>
      </div>
    </div>
  </layout>
</template>

<script setup>
import Layout from '@/views/xhs/components/layout.vue'
import FilterAuthorRank from '@/views/xhs/rank/components/filter-author-rank.vue'
import FilterRank from '@/views/xhs/rank/components/filter-rank.vue'
import RankAuthorTable from '@/views/xhs/rank/components/rank-author-table.vue'
import RankTable from '@/views/xhs/rank/components/rank-table.vue'
import TabsTop from '@/views/xhs/rank/components/tabs-top.vue'

const tabsConfig = {
  0: [
    {
      name: '高佣榜',
      key: '近7天热销高佣商品',
      desc: '高佣榜',
      rank_type: 5,
      bring_type: 0,
      itemText: '7日销量'
    },
    {
      name: '昨日新兴榜',
      key: '昨日热销商品，有爆款潜质',
      desc: '新兴榜',
      rank_type: 1,
      bring_type: 0,
      itemText: '昨日销量'
    },
    {
      name: '3日潜力榜',
      key: '近3天热销商品，有爆款潜质',
      desc: '潜力榜',
      rank_type: 2,
      bring_type: 0,
      itemText: '3日销量'
    },
    {
      name: '7日热销榜',
      key: '近7天热销商品，短期流行风向标',
      desc: '热销榜',
      rank_type: 3,
      bring_type: 0,
      itemText: '7日销量'
    },
    {
      name: '30日好货榜',
      key: '近30天热销的商品，持续高光销量',
      desc: '好货榜',
      rank_type: 4,
      bring_type: 0,
      itemText: '30日销量'
    }
  ],
  1: [
    {
      name: '昨日新兴榜',
      key: '昨日小红书笔记销量最高的商品',
      desc: '笔记榜',
      rank_type: 1,
      bring_type: 1,
      itemText: '昨日销量'
    },
    {
      name: '7日热销榜',
      key: '近7天小红书笔记销量最高的商品',
      desc: '笔记榜',
      rank_type: 3,
      bring_type: 1,
      itemText: '7日销量'
    },
    {
      name: '30日好货榜',
      key: '近30天小红书笔记销量最高的商品',
      desc: '笔记榜',
      rank_type: 4,
      bring_type: 1,
      itemText: '30日销量'
    }
  ],
  3: [
    {
      name: '7日热销榜',
      key: '近7天小红书直播销量最高的商品',
      desc: '直播榜',
      rank_type: 3,
      bring_type: 3,
      itemText: '7日销量'
    },
    {
      name: '30日好货榜',
      key: '近30天小红书直播销量最高的商品',
      desc: '直播榜',
      rank_type: 4,
      bring_type: 3,
      itemText: '30日销量'
    }
  ],
  author: [
    {
      name: '成长榜',
      key: '近30天销售额增长最快的买手',
      desc: '成长榜',
      rank_type: 1,
      bring_type: 0,
      itemText: '7日销量'
    },
    {
      name: '能力榜',
      key: '近30天销售额增长最快的买手',
      desc: '能力榜',
      rank_type: 2,
      bring_type: 0,
      itemText: '7日销量'
    }
  ]
}

const filterAuthorRankRef = ref()
const rankTableRef = ref()
const route = useRoute()
const router = useRouter()

const state = reactive({
  bring_type: 0,
  rank_type: 5
})

const curTab = computed(() => {
  return tabsConfig[state.bring_type]
})
const curRank = computed(() => {
  return curTab.value?.find(v => v.rank_type == state.rank_type)
})

const onNodata = () => {
  filterAuthorRankRef.value.nodata?.()
}

// 切换标签页
const changeTabs = (bring_type) => {
  // 更新URL，不会触发完整的导航
  state.bring_type = bring_type
  state.rank_type = tabsConfig[state.bring_type]?.[0]?.rank_type
  router.push({
    query: {
      ...route.query,
      bring_type: state.bring_type,
      rank_type: state.rank_type
    }
  })
  // 刷新表格数据
  refreshTableData()
}

// 监听路由参数变化
watch(
  () => route.query,
  () => {
    state.bring_type = route.query.bring_type || 0
    state.rank_type = route.query.rank_type || tabsConfig[state.bring_type]?.[0]?.rank_type || 5
    refreshTableData()
  }
)

// 处理筛选条件变化
const filterChange = params => {
  console.log(params, 'params')
  rankTableRef.value.refresh(params)
}

const filterAuthorChange = params => {
  rankTableRef.value.refresh(params)
}

// 刷新表格数据
const refreshTableData = () => {
  if (rankTableRef.value) {
    rankTableRef.value.refresh({
      bring_type: state.bring_type,
      rank_type: state.rank_type
    })
  }
}

// 组件挂载时初始化
onMounted(() => {
  state.bring_type = route.query.bring_type || 0
  state.rank_type = route.query.rank_type || tabsConfig[state.bring_type]?.[0]?.rank_type || 5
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
