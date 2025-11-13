<template>
  <div class="flex justify-between pt-30 pb-22">
    <div class="flex items-center">
      <span class="text-#1D2129 font-500 text-16">商品榜单</span>
      <img src="@cdn?74b517850142" class="w-12 h-12 ml-8" />
      <span class="text-#86909C text-12 ml-4">榜单数据每天更新一次</span>
    </div>
    <!--    <div-->
    <!--      class="w-102 h-36 bg-#F7F8FA rounded-8 flex items-center justify-center ml-16 cursor-pointer text-#4E5969 text-14"-->
    <!--      @click="onEdit"-->
    <!--    >-->
    <!--      <span>{{ state.isEditStatus ? '退出批量' : '批量加货架' }}</span>-->
    <!--    </div>-->
  </div>
  <div class="w-full">
    <!-- 表格加载状态 -->
    <el-table
      ref="elTableRef"
      :data="state.tableData"
      :loading="state.loading"
      style="width: 100%"
      class="w-full"
      @selection-change="selectionChange"
    >
      <el-table-column v-if="state.isEditStatus" type="selection" width="40" />
      <el-table-column label="排行" align="center" width="50">
        <template #default="{ $index }">
          <div class="flex items-center justify-center">
            <img
              v-if="$index + 1 + (state.currentPage - 1) * state.pageSize === 1"
              src="@cdn?9d3cc7fecc6d"
              class="w-20 h-20"
            />
            <img
              v-else-if="$index + 1 + (state.currentPage - 1) * state.pageSize === 2"
              src="@cdn?ef9529cb85ea"
              class="w-20 h-20"
            />
            <img
              v-else-if="$index + 1 + (state.currentPage - 1) * state.pageSize === 3"
              src="@cdn?05550becb2f0"
              class="w-20 h-20"
            />
            <div v-else>
              {{ $index + 1 + (state.currentPage - 1) * state.pageSize }}
            </div>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="商品名称">
        <template #default="{ row }">
          <div class="flex">
            <el-image
              :src="row.product_cover"
              class="w-64 h-64 mr-2 object-cover rounded-4 flex-shrink-0 cursor-pointer"
              fit="cover"
              @click="goDetail(row.product_id)"
            />
            <div class="flex flex-col ml-8 max-w-250px">
              <span
                class="text-12 text-#1D2129 line-clamp-2 cursor-pointer hover:text-primary"
                style="line-height: 20px"
                @click="goDetail(row.product_id)"
                >{{ row.product_name }}</span
              >
              <span class="text-12 text-#1D2129 font-600 mcds-semibold"
                >¥{{ getNumberShow(row.activity_price || row.price) }}</span
              >
            </div>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="佣金率" width="120" align="right">
        <template #default="{ row }">
          <span class="text-#1D2129 text-12">{{ row.activity_cos_ratio || row.cos_ratio }}%</span>
        </template>
      </el-table-column>

      <!--      <el-table-column label="昨日销量" width="80" align="right">-->
      <!--        <template #default="{ row }">-->
      <!--          <span class="text-12">{{ row.daily_data && row.daily_data[row.daily_data.length - 1] ? row.daily_data[row.daily_data.length - 1].volume || 0 : 0 }}</span>-->
      <!--        </template>-->
      <!--      </el-table-column>-->

      <el-table-column :label="isLabel" width="120" align="right">
        <template #default="{ row }">
          <span class="text-12">{{ getNumberShow(row.volume) }}</span>
        </template>
      </el-table-column>

      <el-table-column label="近30天趋势" width="200" align="right">
        <template #default="{ row }">
          <div class="flex justify-end">
            <TrendChart
              :daily-data="row.daily_data || []"
              :width="106"
              :height="50"
              line-color="#FF5628"
            />
          </div>
        </template>
      </el-table-column>

      <el-table-column label="操作" fixed="right" width="220">
        <template #default="{ row }">
          <div class="flex items-center">
            <span class="flex text-12 cursor-pointer" @click="addCopy(row)"> 复制链接 </span>
            <div class="w-0.5 h-10 bg-#E5E6EB ml-8 mr-8" />
            <span class="flex text-12 cursor-pointer" @click="addShelves(row, 'selection')">
              加入选品
            </span>
            <div class="w-0.5 h-10 bg-#E5E6EB ml-8 mr-8" />
            <span
              class="flex text-12 text-#FF5628 cursor-pointer"
              @click="addShelves(row, 'shelf')"
            >
              加入小清单
            </span>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件 -->
    <div class="flex justify-center mt-24">
      <el-pagination
        v-model:current-page="state.currentPage"
        v-model:page-size="state.pageSize"
        layout="prev, pager, next"
        :total="state.total"
        background
        :pager-count="7"
        class="custom-pagination"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
  <add-shelf-dialog
    ref="addShelfDialogRef"
    :add-source="state.add_source"
    :from-index="SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN"
    category-track-event="XhsRank"
  />
  <mutiple-select-popup
    ref="batchAdditionBottomDialogRef"
    v-model:is-edit-status="state.isEditStatus"
    :total="state.tableData.length"
    :selected-count="state.selectedItems.length"
    :is-all-selected="isAllSelected"
    :is-indeterminate="isIndeterminate"
    @check-all="handleCheckAll"
    @on-add-showcase="onBatchAddShowcase"
  />
</template>

<script setup>
import { reactive, onMounted, ref } from 'vue'

import copy from 'copy-to-clipboard'
import { ElMessage } from 'element-plus'

import { trackEvent } from '@/common/event.js'
import TrendChart from '@/components/charts/TrendChart.vue'
import { openWindow } from '@/router/index.js'
import { copyLink, getGoodsRank } from '@/services/modules/xhs/goods.js'
import { getNumberShow } from '@/utils/tools.js'
import {
  FROMINDEX_XHS_RANK,
  SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN
} from '@/views/xhs/add_source_from_index.js'
import AddShelfDialog from '@/views/xhs/components/add-shelf-dialog/index.vue'
import MutipleSelectPopup from '@/views/xhs/home/components/mutiple-select-popup.vue'
const props = defineProps({
  rankType: {
    type: [Number, String],
    default: 5
  },
  bringType: {
    type: [Number, String],
    default: 0
  }
})
const addShelfDialogRef = ref()
const elTableRef = ref()
const state = reactive({
  add_source: SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN,
  tableData: [],
  loading: false,
  currentPage: 1,
  pageSize: 10,
  total: 0,
  searchParams: {
    price_min: '',
    price_max: '',
    cmm_cid: 0,
    cmm_cid_snd: 0,
    cmm_cid_third: 0
  },
  isEditStatus: false,
  selectedItems: new Set()
})

// 计算属性
const isAllSelected = computed(() => {
  return state.selectedItems.length === state.tableData.length && state.tableData.length > 0
})

const isIndeterminate = computed(() => {
  return state.selectedItems.length > 0 && state.selectedItems.length < state.tableData.length
})

const isLabel = computed(() => {
  const obj = {
    1: '昨日销量',
    2: '近3日销量',
    3: '近7日销量',
    4: '近30日销量',
    5: '近7日销量'
  }
  return obj[props.rankType]
})

// 获取排行榜列表数据
const getRankList = async () => {
  if (state.loading) {
    return
  }
  state.loading = true
  try {
    const params = {
      page: state.currentPage,
      size: state.pageSize,
      rank_type: props.rankType,
      bring_type: props.bringType,
      ...state.searchParams
    }

    const { data } = await getGoodsRank(params)
    if (data.code === 0) {
      state.tableData = data.data.list || []
      state.total = data.data.page_info.total_count || 0
      if (data.data.page_info.page) {
        state.currentPage = data.data.page_info.page
      }
    } else {
      ElMessage.error(data.msg || '获取商品排行榜数据失败')
      state.tableData = []
      state.total = 0
    }
  } catch (error) {
    console.error('获取商品排行榜数据出错:', error)
    ElMessage.error('获取排行榜数据出错')
    state.tableData = []
    state.total = 0
  } finally {
    state.loading = false
  }
}

// 改变页码
const handleCurrentChange = val => {
  state.currentPage = val
  getRankList()
}

// 向父组件暴露刷新方法，便于父组件触发刷新
const refresh = (params = {}) => {
  state.searchParams = {
    ...state.searchParams,
    ...params
  }
  state.currentPage = 1
  getRankList()
}

const addShelves = (item, type) => {
  state.add_source = SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN
  addShelfDialogRef.value.onOpen([item], type)
}

const addCopy = async row => {
  // const { product_id, plan_id, plan_type } = row
  // const productUrl = `https://pgy.xiaohongshu.com/microapp/selection/product-detail?itemId=${product_id}&planId=${plan_id}&planType=${plan_type}`
  copy(window.location.href)
  ElMessage.success('复制成功')
}

const handleCheckAll = () => {
  elTableRef.value.toggleAllSelection()
}

const onBatchAddShowcase = () => {
  if (state.selectedItems.size === 0) {
    ElMessage.warning('请选择要添加的商品')
    return
  }
  state.add_source = SOURCE_XHS_BATCH_ADD_SHELF_BANGDAN
  onAddShelf(Array.from(state.selectedItems))
  trackEvent(
    'XhsRank',
    'Click',
    'BatchAddShowcase',
    JSON.stringify({
      product: state.selectedItems
    })
  )
}

const onAddShelf = items => {
  if (!Array.isArray(items)) {
    items = [items]
  }
  addShelfDialogRef.value?.onOpen(items)
}

const onEdit = () => {
  state.isEditStatus = !state.isEditStatus
}

const selectionChange = value => {
  state.selectedItems = value || []
}

const goDetail = product_id => {
  openWindow({ name: 'xhsGoodsDetail', params: { id: product_id } })
}

// 向父组件暴露方法
defineExpose({
  refresh
})

// 组件挂载后加载数据
onMounted(() => {
  // getRankList()
})
</script>

<style scoped>
/* 自定义分页样式 */
:deep(.custom-pagination) {
  --el-pagination-bg-color: #f5f5f5;
  --el-pagination-button-color: #606266;
  --el-pagination-hover-color: #ff5722;
}

:deep(.custom-pagination .el-pagination__sizes) {
  margin-right: 15px;
}

:deep(.custom-pagination .is-active) {
  background-color: #ff5722 !important;
  color: white !important;
}

:deep(.custom-pagination .btn-prev),
:deep(.custom-pagination .btn-next),
:deep(.custom-pagination .number) {
  margin: 0 5px;
  min-width: 32px;
  height: 32px;
  line-height: 32px;
  border-radius: 4px;
}

:deep(.custom-pagination .more) {
  background-color: var(--el-pagination-bg-color);
  border-radius: 4px;
  margin: 0 5px;
}
</style>
