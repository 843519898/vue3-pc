<template>
  <div class="bg-#FFF rounded-12 mt-20">
    <!-- 商品列表 -->
    <div class="goods-list mt20">
      <div v-for="(item, index) in state.goodsList" :key="index" class="goods-item overflow-hidden">
        <div class="text-#fff pl20 pr20 pt22" :class="'header' + ((index + 1) % 6)">
          <div class="items-center justify-between flex">
            <router-link
              :to="{ name: 'hotColumnDetail', params: { banner_id: item.banner.id } }"
              class="text-24 font-600 text-#fff no-underline"
              target="_blank"
              @click.prevent="goDetail(item)"
            >
              {{ item.banner.name }}
            </router-link>
            <div class="items-center text-#fff flex cursor-pointer" @click="onMore(item)">
              更多<img src="@cdn?30a48e1d909f" class="ml3" style="width: 7px; height: 12px" />
            </div>
          </div>
          <div class="text-16 mt8">{{ item.banner.desc }}</div>
        </div>
        <ColumnProductList
          :item="item"
          :source-position="source_position"
          @on-click-item="onClickItem"
          @exposure-list="exposureList"
        />
      </div>
    </div>
    <div v-if="state.goodsList.length === 0 && !loading" class="pt-100 pb-100">
      <no-data-com />
    </div>
    <!-- 加载状态 -->
    <cx-loading v-if="loading" />
    <div v-if="!token" class="flex justify-center pt-12 flex-col items-center pb-30">
      <span class="text-14 text-gray">登录后查看更多内容</span>
      <el-button type="primary" class="mt-12 w-150" @click="onLogin"> 立即登录 </el-button>
    </div>
  </div>
</template>

<script setup>
import { gotoLogin } from '@/common/login.js'
import { useMixin } from '@/mixin/load-more.js'
import { getBannerPage } from '@/services/modules/xhs/column.js'
import { useUserStore } from '@/stores/user.js'
import {
  FROMINDEX_XHS_SELECT_GOODS,
  SOURCE_XHS_BATCH_ADD_SHELF,
  SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN
} from '@/views/xhs/add_source_from_index.js'

import ColumnProductList from './column-product-list.vue'
import { openWindow } from '@/router/index.js'

const route = useRoute()
const router = useRouter()
const token = useUserStore()?.token ?? ''

const state = reactive({
  goodsList: [],
  searchInfo: {},
  add_source: SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN
})

const source_position = ''

const goDetail = () => {
}
const onMore = (item) => {
  openWindow({
    name: 'hotColumnDetail',
    params: { banner_id: item.banner.id }
  })
}
const onClickItem = () => {}
const exposureList = () => {}

// 获取商品列表
const getGoodsList = async () => {
  if (loading.value) return
  loading.value = true
  try {
    const {
      data: {
        data: { list, page_info }
      }
    } = await getBannerPage({
      page: page.value,
      size: size.value
    })
    state.goodsList = [...state.goodsList, ...list]
    if (page_info.total_page <= page.value) {
      finished.value = true
    }
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
    page.value++
  }
}

// 使用 mixin
const { page, size, loading, finished, loadMore } = useMixin(getGoodsList)

const onLogin = () => {
  gotoLogin()
}

onMounted(() => {
  loadMore()
})
</script>

<style scoped lang="scss">
.loading-text,
.finished-text {
  @apply text-center py-4 text-gray-500;
}

.goods-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 18px;

  .goods-item {
    height: 476px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 5px 20px 0 rgb(0 0 0 / 10%);
  }

  .header1 {
    height: 136px;
    background: url('~@cdn?26714e41ac98') no-repeat;
    background-size: 100% auto;
  }

  .header2 {
    height: 136px;
    background: url('~@cdn?781287cccadc') no-repeat;
    background-size: 100% auto;
  }

  .header3 {
    height: 136px;
    background: url('~@cdn?f657e1055eb4') no-repeat;
    background-size: 100% auto;
  }

  .header4 {
    height: 136px;
    background: url('~@cdn?8f97e93474a8') no-repeat;
    background-size: 100% auto;
  }

  .header5 {
    height: 136px;
    background: url('~@cdn?ebdd7f913130') no-repeat;
    background-size: 100% auto;
  }

  .header0 {
    height: 136px;
    background: url('~@cdn?8bc39e972f4d') no-repeat;
    background-size: 100% auto;
  }
}
</style>
