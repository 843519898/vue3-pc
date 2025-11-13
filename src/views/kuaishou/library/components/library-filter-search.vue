<template>
  <div class="bg-#FFF rounded-20 p-24">
    <div class="flex items-center justify-center">
      <div
        class="px-10 h-32 flex items-center justify-center text-13 text-#1D2129 font-600 cursor-pointer"
        @click="onjumpCx"
      >
        抖音选品
      </div>
      <div
        class="bg-primary rounded-full px-10 h-32 flex items-center justify-center text-13 text-#FFF font-600 ml-16 cursor-pointer"
      >
        快手选品
      </div>
      <div
        class="px-10 h-32 flex items-center justify-center text-13 text-#1D2129 font-600 cursor-pointer ml-16"
        @click="onjumpXhs"
      >
        小红书选品
      </div>
    </div>
    <div class="flex flex-col items-center mt-16 mb-24">
      <div
        class="rounded-full w-640 border-2 border-solid border-#FF4906 h-48 bg-#FFF flex items-center justify-between pr-2 pl-4"
      >
        <el-input
          v-model="state.keyword"
          placeholder="请输入商品名称、商品ID或链接"
          @change="getFirstPage"
        />
        <div
          class="rounded-full w-60 h-40 bg-#FF4906 flex items-center justify-center cursor-pointer"
          @click="getFirstPage"
        >
          <img src="@cdn?9b4b2e84b9d5" class="w-24 h-24" />
        </div>
      </div>
    </div>
    <ks-filter-category ref="ksFilterCategoryRef" @category-product-change="getFirstPage" />
    <div class="flex items-center mt-16">
      <div class="text-#999999 text-14 ws-nowrap">带货信息</div>
      <custom-select-box
        v-model="searchInfo.activity_price"
        :list="priceQuickFilter"
        cell="元"
        name="价格"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
      <custom-select-box
        v-model="searchInfo.cos_ratio"
        :list="cosRatioQuickFilter"
        cell="%"
        name="佣金率"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
      <custom-select-box
        v-model="searchInfo.volume"
        :list="volumeQuickFilter"
        cell=""
        name="7日销量"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
      <custom-select-box
        v-model="searchInfo.author_count"
        :list="authorCountMinFilter"
        cell=""
        name="7日关联达人"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
      <custom-select-box
        v-model="searchInfo.pv_count"
        :list="pv_count_list"
        cell=""
        name="7日浏览量"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
    </div>
    <div class="flex items-center mt-16">
      <div class="text-#999999 text-14 ws-nowrap">商品信息</div>
      <custom-select-box
        v-model="searchInfo.shop_score"
        :list="shop_score_list"
        cell=""
        name="商家体验分"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
    </div>
    <div class="mt-16 h-1 bg-#F2F3F5" />
    <div class="flex items-center mt-16">
      <div class="text-#999999 text-14 ws-nowrap mr-24 w-50">已选</div>
      <div
        v-for="(key, index) in state.selectQueryList"
        :key="index"
        class="px-10 bg-#F7F8FA h-28 flex items-center rounded-4 text-12 text-#4E5969 mr-10"
      >
        <span>{{ key.name }}：</span>
        <span>{{ key.value }}</span>
        <img
          src="@cdn?93e8318e4eea"
          class="w-12 h-12 ml-8 cursor-pointer"
          @click="onClear(key, index)"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import { onMounted, watch } from 'vue'

import { useRoute, useRouter } from 'vue-router'

import { openWindow } from '@/router/index.js'
import { getCxPcUrl } from '@/utils/tools.js'
import CustomSelectBox from '@/views/kuaishou/components/common/custom-select.vue'
import KsFilterCategory from '@/views/kuaishou/components/common/ks-filter-category.vue'
import {
  authorCountMinFilter,
  cosRatioQuickFilter,
  priceQuickFilter,
  pv_count_list,
  shop_score_list,
  volumeQuickFilter
} from '@/views/kuaishou/components/common/product-select.js'
const route = useRoute()
const router = useRouter()
const emit = defineEmits(['searchFilter'])
const ksFilterCategoryRef = ref()
const state = reactive({
  keyword: '',
  selectQueryList: []
})
const keyObj = {
  activity_price: '价格',
  cos_ratio: '佣金率',
  volume: '7日销量',
  author_count: '7日关联达人',
  pv_count: '7日浏览量',
  shop_score: '商家体验分'
}

const searchInfo = reactive({
  activity_price: '',
  cos_ratio: '',
  volume: '',
  author_count: '',
  pv_count: '',
  shop_score: ''
})

// 从URL参数加载搜索条件
const loadSearchParamsFromRoute = () => {
  // 加载关键词
  if (route.query.keyword) {
    state.keyword = route.query.keyword
  }

  // 加载searchInfo中的参数
  Object.keys(searchInfo).forEach(key => {
    if (route.query[key]) {
      searchInfo[key] = route.query[key]
    }
  })

  // 如果有分类参数，则需要设置分类
  if (route.query.category_id && ksFilterCategoryRef.value) {
    // 使用我们添加的setCategoryFromRoute方法来设置分类
    ksFilterCategoryRef.value.setCategoryFromRoute(route.query.category_id)
  }

  // 初始化已选查询列表
  initSelectQuery()
}

const onjumpXhs = () => {
  openWindow({ name: 'xhsLibrary' })
}

// 更新路由参数
const updateRouteParams = () => {
  const queryParams = {
    ...route.query // 保留其他参数
  }

  // 添加关键词
  if (state.keyword) {
    queryParams.keyword = state.keyword
  } else {
    delete queryParams.keyword
  }

  // 添加searchInfo参数
  Object.keys(searchInfo).forEach(key => {
    if (searchInfo[key]) {
      queryParams[key] = searchInfo[key]
    } else {
      delete queryParams[key]
    }
  })

  // 添加分类参数
  const categoryId = ksFilterCategoryRef.value.state.innerValue.join('-')
  const fullCategoryId = `${ksFilterCategoryRef.value.state.category}${categoryId ? '-' + categoryId : ''}`
  if (fullCategoryId) {
    queryParams.category_id = fullCategoryId

    const categoryName = ksFilterCategoryRef.value.getInnerText().join('-')
    if (categoryName) {
      queryParams.category_name = categoryName
    }
  } else {
    delete queryParams.category_id
    delete queryParams.category_name
  }

  // 更新路由，使用replace避免在历史记录中创建新条目
  router.replace({
    query: queryParams
  })
}

// 每个值的改动都要触发一下该函数
const initSelectQuery = () => {
  state.selectQueryList = []
  const arr = ksFilterCategoryRef.value?.getInnerText() ?? []

  // 添加关键词到selectQueryList
  if (state.keyword) {
    state.selectQueryList.push({
      name: '关键词',
      value: state.keyword
    })
  }

  // 添加searchInfo参数到selectQueryList
  for (const key in searchInfo) {
    if (searchInfo[key]) {
      state.selectQueryList.push({
        name: keyObj[key],
        value: searchInfo[key]
      })
    }
  }

  // 添加分类到selectQueryList
  if (arr.length > 0) {
    state.selectQueryList.unshift({
      name: '分类',
      value: arr.join('-')
    })
  }
}

const onjumpCx = () => {
  window.open(`${getCxPcUrl()}/library`)
}

const getFirstPage = () => {
  initSelectQuery()
  const categoryId = ksFilterCategoryRef.value.state.innerValue.join('-')
  const searchParams = {
    ...searchInfo,
    category_id: `${ksFilterCategoryRef.value.state.category}${categoryId ? '-' + categoryId : ''}`,
    category_name: ksFilterCategoryRef.value.getInnerText().join('-'),
    search_str: state.keyword
  }

  // 更新路由参数
  updateRouteParams()

  // 触发搜索
  emit('searchFilter', searchParams)
}

const onClear = (key, index) => {
  state.selectQueryList.splice(index, 1)

  // 判断清除的是哪个条件
  if (key.name === '分类') {
    // 清除分类
    if (
      ksFilterCategoryRef.value &&
      typeof ksFilterCategoryRef.value.clearCategory === 'function'
    ) {
      ksFilterCategoryRef.value.clearCategory()
    }
  } else if (key.name === '关键词' || key.name.includes('搜索词')) {
    // 清除关键词
    state.keyword = ''
  } else {
    // 清除searchInfo中的对应字段
    const searchInfoKey = Object.keys(keyObj).find(k => keyObj[k] === key.name)
    if (searchInfoKey) {
      searchInfo[searchInfoKey] = ''
    }
  }

  // 更新路由和触发搜索
  getFirstPage()
}

// 监听路由变化
watch(
  () => route.query,
  newQuery => {
    // 仅当路由发生变化但不是由组件内部触发的变化时（如用户点击浏览器后退按钮）
    loadSearchParamsFromRoute()
  },
  { deep: true }
)

// 组件挂载时从URL加载搜索条件
onMounted(() => {
  // 等待nextTick确保ksFilterCategoryRef已经挂载
  nextTick(() => {
    loadSearchParamsFromRoute()
  })
})
</script>

<style scoped lang="scss">
::v-deep(.el-input) {
  .el-input__wrapper {
    box-shadow: none !important;
  }
}
</style>
