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
      <div v-for="(item, index) in state.list" :key="index">
        <hot-goods-item :item="item" :index="index" />
      </div>
    </div>
  </div>
</template>
<script setup>
import { take } from 'ramda'

import { getGoodsRank } from '@/services/modules/kuai-shou/goods.js'
import HotGoodsItem from '@/views/kuaishou/home/components/hot-goods-item.vue'
const router = useRouter()
const menuTab = [
  {
    name: '快手新兴榜',
    rank_type: 1
  },
  {
    name: '潜力榜',
    rank_type: 2
  },
  {
    name: '热销榜',
    rank_type: 3
  }
]

const state = reactive({
  current: 0,
  list: [],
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
    bring_type: 0,
    rank_type: menuTab[state.current].rank_type
  })
  state.list = take(3)(data?.list ?? [])
  state.loading = false
}

const onAllRank = () => {
  router.push({ name: 'ksRank', query: { rank_type: 1 } })
}
</script>

<style scoped lang="scss"></style>
