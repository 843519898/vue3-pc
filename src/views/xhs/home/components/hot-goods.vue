<template>
  <div
    v-loading="state.loading"
    class="h-168 rounded-12 px-16 py-22"
    style="background: rgb(255 255 255 / 50%)"
  >
    <div class="flex justify-between">
      <div class="flex text-#1D2129 text-14 font-600">
        <div
          v-for="(item, index) in menuTab"
          :key="index"
          class="mr-20 cursor-pointer relative"
          :class="[state.current === index ? 'text-16 font-600' : '']"
          @click="onClickItem(item, index)"
        >
          {{ item.name }}
          <img
            v-if="state.current === index"
            src="@cdn?363f787a5f63"
            class="w-5 absolute -right-4 bottom-0"
          />
        </div>
      </div>
      <div class="flex items-center cursor-pointer" @click="onAllRank">
        <div class="text-#4E5969 text-12">全部榜单</div>
        <img src="@cdn?c540f99c6c6d" class="w-14 h-14" />
      </div>
    </div>
    <no-data-com v-if="state.list.length === 0 && !state.loading" />
    <div v-else class="grid grid-cols-3 gap-32 mt-20">
      <template v-if="menuTab[state.current].bring_type === 'author'">
        <div v-for="(item, index) in state.authorList" :key="index">
          <hot-author-item :item="item" :index="index" />
        </div>
      </template>
      <template v-else>
        <div v-for="(item, index) in state.list" :key="index">
          <hot-goods-item :item="item" :index="index" />
        </div>
      </template>
    </div>
  </div>
</template>
<script setup>
import dayjs from 'dayjs'
import weekday from 'dayjs/plugin/weekday'
dayjs.extend(weekday)
import { take } from 'ramda'

import { getAuthorRank } from '@/services/modules/xhs/author.js'
import { getGoodsRank } from '@/services/modules/xhs/goods.js'
import { generateWeekList } from '@/views/xhs/generateWeekList.js'
import HotAuthorItem from '@/views/xhs/home/components/hot-author-item.vue'
import HotGoodsItem from '@/views/xhs/home/components/hot-goods-item.vue'

const router = useRouter()
const menuTab = [
  {
    name: '小红书商品榜',
    bring_type: 0,
    rank_type: 5
  },
  {
    name: '笔记榜',
    bring_type: 1,
    rank_type: 1
  },
  {
    name: '直播',
    bring_type: 3,
    rank_type: 3
  },
  {
    name: '买手',
    bring_type: 'author'
  }
]

const initValueWeekDate = dayjs().subtract(1, 'week').weekday(7).format('YYYYMMDD')

const state = reactive({
  current: 0,
  weekList: generateWeekList(),
  list: [],
  day: initValueWeekDate,
  authorList: [],
  loading: false
})

onMounted(() => {
  getApiList()
})

const onClickItem = (item, index) => {
  state.current = index
  getApiList()
}

const getApiList = async () => {
  if (menuTab[state.current].bring_type === 'author') {
    getAuthorList()
  } else {
    getGoodsList()
  }
}

const getGoodsList = async () => {
  state.loading = true
  const {
    data: { data, errCode, errMsg }
  } = await getGoodsRank({
    page: 1,
    size: 10,
    total_count: 0,
    total_page: 1,
    price_min: '',
    price_max: '',
    cmm_cid: 0,
    cmm_cid_snd: 0,
    cmm_cid_third: 0,
    bring_type: menuTab[state.current].bring_type,
    rank_type: menuTab[state.current].rank_type
  })
  state.list = take(3)(data?.list ?? [])
  state.loading = false
}

const getAuthorList = async () => {
  state.loading = true
  const {
    data: { data, errCode, errMsg }
  } = await getAuthorRank({
    page: 1,
    size: 10,
    total_count: 0,
    total_page: 1,
    rank_type: 1,
    category: '全部',
    date_type: 1,
    day: state.day
  })
  state.authorList = take(3)(data?.list ?? [])
  state.loading = false

  if (data.list.length === 0 && state.day === initValueWeekDate) {
    state.day = state.weekList[0][1].value
    if (state.day !== initValueWeekDate) {
      getAuthorList()
    }
  }
}

const onAllRank = () => {
  router.push({
    name: 'xhsRank',
    query: {
      bring_type: menuTab[state.current].bring_type,
      rank_type: menuTab[state.current].rank_type
    }
  })
}
</script>

<style scoped lang="scss"></style>
