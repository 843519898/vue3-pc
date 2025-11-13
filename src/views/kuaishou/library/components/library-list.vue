<template>
  <div class="bg-#FFF rounded-12 mt-20">
    <library-sort
      ref="librarySortRef"
      :is-edit-status="state.isEditStatus"
      @search-filter="searchFilter"
      @on-edit-goods="onEditGoods"
    />
    <div class="flex flex-wrap pl-20">
      <!-- 商品列表 -->
      <div v-for="(item, index) in state.goodsList" :key="index">
        <item-list-card
          :item="item"
          :is-edit-status="state.isEditStatus"
          :is-selected="state.selectedItems.has(item)"
          :from-index="from_index_5007"
          :add-source="add_source_10021"
          category-track-event="Library"
          @on-add-shelf="onAddShelf"
          @on-select-item="onSelectItem"
          @on-share="onShare"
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
    <add-shelf-dialog
      ref="addShelfDialogRef"
      :add-source="state.add_source"
      :from-index="from_index_5007"
      category-track-event="Library"
    />
    <mutiple-select-popup
      ref="batchAdditionBottomDialogRef"
      v-model:is-edit-status="state.isEditStatus"
      :total="take(30)(state.goodsList).length"
      :selected-count="state.selectedItems.size"
      :is-all-selected="isAllSelected"
      :is-indeterminate="isIndeterminate"
      @check-all="handleCheckAll"
      @on-add-showcase="onBatchAddShowcase"
    />
    <ks-share-dialog
      ref="ksShareDialogRef"
      :add-source="add_source_10009"
      :from-index="from_index_5007"
    />
  </div>
</template>

<script setup>
import { take } from 'ramda'

import { trackEvent } from '@/common/event.js'
import { gotoLogin } from '@/common/login.js'
import { useMixin } from '@/mixin/load-more.js'
import { getGoodsPage } from '@/services/modules/kuai-shou/goods.js'
import { useUserStore } from '@/stores/user.js'
import {
  add_source_10008,
  add_source_10009,
  add_source_10020,
  add_source_10021,
  from_index_5007
} from '@/views/kuaishou/add_source_from_index.js'
import AddShelfDialog from '@/views/kuaishou/components/add-shelf-dialog/index.vue'
import KsShareDialog from '@/views/kuaishou/components/ks-share-dialog/index.vue'
import ItemListCard from '@/views/kuaishou/home/components/item-list-card.vue'
import MutipleSelectPopup from '@/views/kuaishou/home/components/mutiple-select-popup.vue'
import LibrarySort from '@/views/kuaishou/library/components/library-sort.vue'

const route = useRoute()
const token = useUserStore()?.token ?? ''

const state = reactive({
  goodsList: [],
  isEditStatus: false,
  selectedItems: new Set(),
  searchInfo: {},
  add_source: add_source_10020
})

// 从URL路由参数中获取搜索条件
const getSearchInfoFromRoute = () => {
  const searchInfo = {}
  const validParams = [
    'keyword',
    'activity_price',
    'cos_ratio',
    'volume',
    'author_count',
    'pv_count',
    'shop_score',
    'category_id',
    'category_name'
  ]

  // 遍历路由query参数
  Object.keys(route.query).forEach(key => {
    if (validParams.includes(key)) {
      searchInfo[key] = route.query[key]
    }
  })

  // 特殊处理search_str参数（关键词）
  if (route.query.keyword) {
    searchInfo.search_str = route.query.keyword
  }

  return searchInfo
}

const librarySortRef = ref()
const addShelfDialogRef = ref()
const batchAdditionBottomDialogRef = ref()
const ksShareDialogRef = ref()

// 计算属性
const isAllSelected = computed(() => {
  return state.selectedItems.size === take(30)(state.goodsList).length && state.goodsList.length > 0
})

const isIndeterminate = computed(() => {
  return state.selectedItems.size > 0 && state.selectedItems.size < take(30)(state.goodsList).length
})

// 获取商品列表
const getGoodsList = async () => {
  if (loading.value) return
  loading.value = true
  const params = librarySortRef.value?.getFilterParams() || {}
  try {
    const {
      data: {
        data: { list, page_info }
      }
    } = await getGoodsPage({
      sort_column: 'base_score',
      order_by: 'desc',
      page: page.value,
      size: size.value,
      ...params,
      ...state.searchInfo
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

// 搜索过滤
const searchFilter = searchInfo => {
  if (searchInfo) {
    state.searchInfo = searchInfo
  }
  onResetData()
}

// 重置数据
const onResetData = () => {
  state.goodsList = []
  state.selectedItems.clear()
  page.value = 1
  finished.value = false
  loadMore()
}

// 添加到货架
const onAddShelf = items => {
  if (!Array.isArray(items)) {
    items = [items]
  }
  state.add_source = add_source_10020
  addShelfDialogRef.value?.onOpen(items)
  trackEvent('Library', 'Click', 'BatchAddShowcase')
}

// 编辑模式切换
const onEditGoods = () => {
  state.isEditStatus = !state.isEditStatus
  if (!state.isEditStatus) {
    state.selectedItems.clear()
    batchAdditionBottomDialogRef.value?.closeEdit()
  }
}

// 全选/取消全选
const handleCheckAll = checked => {
  if (checked) {
    state.selectedItems = new Set(take(30)(state.goodsList))
  } else {
    state.selectedItems.clear()
  }
  return true
}

// 选择单个商品
const onSelectItem = (item, checked) => {
  if (checked) {
    if (state.selectedItems.size >= 50) {
      ElMessage.warning('最多只能选择50个商品')
      return false
    }
    state.selectedItems.add(item)
  } else {
    state.selectedItems.delete(item)
  }
  return true
}

// 批量添加到橱窗
const onBatchAddShowcase = () => {
  if (state.selectedItems.size === 0) {
    ElMessage.warning('请选择要添加的商品')
    return
  }
  state.add_source = add_source_10008
  onAddShelf(Array.from(state.selectedItems))
}

const onShare = item => {
  ksShareDialogRef.value.onOpen(item)
}

const onLogin = () => {
  gotoLogin()
}

onMounted(() => {
  // 从路由获取搜索条件
  state.searchInfo = getSearchInfoFromRoute()

  // 开始加载列表数据
  loadMore()
})

// 提供给子组件的方法
defineExpose({
  onResetData,
  searchFilter
})
</script>

<style scoped lang="scss">
.goods-list {
  @apply p-4;
}

.loading-text,
.finished-text {
  @apply text-center py-4 text-gray-500;
}
</style>
