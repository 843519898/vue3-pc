<template>
  <div class="flex justify-between pt-30 pb-22">
    <div class="flex items-center">
      <span class="text-#1D2129 font-500 text-16">买手榜单</span>
      <img src="@cdn?74b517850142" class="w-12 h-12 ml-8" />
      <span class="text-#86909C text-12 ml-4">榜单数据每天更新一次</span>
    </div>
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

      <el-table-column label="买手" width="260">
        <template #default="{ row }">
          <div class="flex">
            <el-image
              :src="row.author_avatar"
              class="w-40 h-40 mr-2 object-cover rounded-full flex-shrink-0"
              fit="cover"
            />
            <div class="flex flex-col ml-8">
              <span class="text-12 text-#1D2129 line-clamp-2 font-600" style="line-height: 20px">{{
                row.author_name
              }}</span>
              <span class="text-12 text-#86909C font-400">粉丝数：{{ getNumberShow(row.fans_num) }}</span>
            </div>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="上榜次数" align="right">
        <template #default="{ row }">
          <span class="text-#1D2129 text-12">{{ getNumberShow(row.ranking_times) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="带货场次" align="right">
        <template #default="{ row }">
          <span class="text-#1D2129 text-12">{{ getNumberShow(row.recent_sale_live_count) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="均场销售额" align="right">
        <template #default="{ row }">
          <span class="text-#1D2129 text-12">{{ getNumberShow(row.sale_amount_avg) }}</span>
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
</template>

<script setup>
import dayjs from 'dayjs'
import weekday from 'dayjs/plugin/weekday'
dayjs.extend(weekday)
import { ElMessage } from 'element-plus'

import { openWindow } from '@/router/index.js'
import { getAuthorRank } from '@/services/modules/xhs/author.js'
import { getNumberShow } from '@/utils/tools.js'

const props = defineProps({
  rankType: {
    type: [Number, String],
    default: 1
  },
  bringType: {
    type: [Number, String],
    default: 1
  }
})
const emits = defineEmits(['on-none-data'])
const initValueWeekDate = dayjs().subtract(1, 'week').weekday(7).format('YYYYMMDD')

const elTableRef = ref()
const state = reactive({
  tableData: [],
  loading: false,
  currentPage: 1,
  pageSize: 10,
  total: 0,
  searchParams: {
    date_type: 1,
    category: '全部',
    rank_type: 1,
    day: initValueWeekDate
  },
  isEditStatus: false,
  selectedItems: new Set()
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

    const { data } = await getAuthorRank(params)
    if (data.code === 0) {
      state.tableData = data.data.list || []
      state.total = data.data.page_info.total_count || 0
      if (data.data.page_info.page) {
        state.currentPage = data.data.page_info.page
      }
      if (state.tableData.length === 0) {
        state.loading = false
        emits('on-none-data')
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
  getRankList()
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
