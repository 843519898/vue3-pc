<template>
  <div
    class="flex items-center justify-between pt-18 pl-20 pb-18 pr-20 z-110 sticky top-164 bg-#FFF"
  >
    <div class="flex items-center">
      <select-five-category
        :category_id="searchInfo.category_id"
        hide-select
        :options="state.fiveCategorylist"
        @on-select="onSelectCategory"
      />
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
        name="月销量"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
      <custom-select-box
        v-model="searchInfo.author_count"
        :list="authorCountMinFilter"
        cell=""
        name="30日合作买手"
        is-auto-width
        custom-style="ml-24"
        :class="{ 'disabled-box': disableRangBoolean }"
        @select-change="getFirstPage"
      />
      <custom-select-box
        v-model="searchInfo.shop_score"
        :list="shop_score_list"
        cell=""
        name="店铺分"
        is-auto-width
        custom-style="ml-24"
        @select-change="getFirstPage"
      />
      <custom-select-box
        v-model="searchInfo.pv_count"
        :list="pv_count_list"
        cell=""
        name="30日浏览量"
        is-auto-width
        custom-style="ml-24"
        :class="{ 'disabled-box': disableRangBoolean }"
        @select-change="getFirstPage"
      />
    </div>
    <div class="flex items-center">
      <custom-select-box
        v-model="searchInfo.short_index"
        :list="short_list"
        hide-filter
        cell=""
        name="综合排序"
        is-auto-width
        custom-style="ml-24"
        @select-change="getSerchShort"
      />
      <!--      <div-->
      <!--        v-if="false"-->
      <!--        class="w-36 h-36 bg-#F7F8FA rounded-8 flex items-center justify-center ml-40 cursor-pointer"-->
      <!--      >-->
      <!--        <img src="@cdn?4c7658640592" class="w-18 h-18" />-->
      <!--      </div>-->
      <!--      <div-->
      <!--        class="w-102 h-36 bg-#F7F8FA rounded-8 flex items-center justify-center ml-16 cursor-pointer text-#4E5969 text-14"-->
      <!--        @click="onEdit"-->
      <!--      >-->
      <!--        <span>{{ props.isEditStatus ? '退出批量' : '批量加货架' }}</span>-->
      <!--      </div>-->
    </div>
  </div>
</template>
<script setup>
import { pluck, join } from 'ramda'

import { productCategoryList } from '@/services/modules/common.js'
import { productXhsCategoryList } from '@/services/modules/xhs/goods.js'
import CustomSelectBox from '@/views/xhs/components/common/custom-select.vue'
import {
  authorCountMinFilter,
  cosRatioQuickFilter,
  priceQuickFilter,
  volumeQuickFilter,
  shop_score_list,
  pv_count_list,
  short_list
} from '@/views/xhs/components/common/product-select.js'
import SelectFiveCategory from '@/views/xhs/components/common/select-five-category.vue'

const emit = defineEmits(['searchFilter', 'onEditGoods'])

const props = defineProps({
  isEditStatus: {
    type: Boolean,
    default: false
  }
})

const searchInfo = reactive({
  category_id: '',
  category_name: '',
  activity_price: '',
  cos_ratio: '',
  volume: '',
  author_count: '',
  shop_score: '',
  pv_count: '',
  short_index: ''
})

const state = reactive({
  fiveCategorylist: [],
  selectCategory: []
})

const disableRangBoolean = ref(false)

onMounted(() => {
  getType5()
})

const getType5 = async () => {
  try {
    const {
      data: { data, errCode }
    } = await productXhsCategoryList({
      search_str: '',
      deep: 4,
      sort: ''
    })
    state.fiveCategorylist = data
  } catch (e) {
    console.log(e)
  }
}

const getFirstPage = () => {
  emit('searchFilter', searchInfo)
}

const getSerchShort = () => {
  searchInfo.sort_column = short_list[searchInfo.short_index]?.sort_column ?? 'base_score'
  searchInfo.order_by = short_list[searchInfo.short_index]?.order_by ?? 'desc'
  emit('searchFilter')
}

const getFilterParams = () => {
  return searchInfo
}

const onSelectCategory = (value, selectCategory) => {
  const categoryFatherName = `${state.selectCategory[0]?.categoryFather?.join('-') ?? ''}${
    state.selectCategory[0]?.categoryFather?.join('-') ? '-' : ''
  }${join('、')(pluck('cat_name')(state.selectCategory)) ?? ''}`
  searchInfo.category_id = value
  searchInfo.category_name = categoryFatherName
  state.selectCategory = selectCategory
  getFirstPage()
}

const onEdit = () => {
  emit('onEditGoods')
}

defineExpose({
  getFilterParams
})
</script>

<style scoped lang="scss"></style>
