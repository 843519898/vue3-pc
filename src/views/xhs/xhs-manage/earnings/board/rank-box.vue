<template>
  <div>
    <div class="justify-between title-bottom-border relative flex items-center pb-16">
      <div class="flex">
        <div
          v-for="item in rankListRole"
          :key="item.type"
          class="mr-20 cursor-pointer text-14 font-400 text-#666666"
          :class="{ 'title-check': form.ranking_type === item.type }"
          @click="rankClick(item)"
        >
          {{ item.name }}
        </div>
      </div>
      <matrix-date-picker :value="form.date_type" type="value" @change="datepick" />
    </div>
    <div class="mt-16 min-h-400">
      <div>
        <div class="ui-el-table-2 table-head mt-16">
          <el-table v-loading="tableLoading" :data="tableData" stripe class="def-table w-full">
            <el-table-column fixed="left" prop="job_id" label="排名" width="60">
              <template slot-scope="{ $index }">
                <div v-if="tableIndexComputed($index) < 4" class="w-40 flex">
                  <img v-if="tableIndexComputed($index) === 1" src="@cdn?f357d1f07e3c" class="h-32 w-32" alt="" />
                  <img v-if="tableIndexComputed($index) === 2" src="@cdn?5bffc7ead676" class="h-32 w-32" alt="" />
                  <img v-if="tableIndexComputed($index) === 3" src="@cdn?ad2dd781dd94" class="h-32 w-32" alt="" />
                </div>
                <div v-else>{{ tableIndexComputed($index) }}</div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'product'"
              fixed="left"
              label="商品信息"
              prop="name"
              width="200"
            >
              <template slot-scope="{ row }">
                <div class="flex items-center">
                  <img :src="row.image" class="h-48 w-48 shrink-0 rounded-4" alt="" />
                  <div class="ml-12">
                    <div class="line-clamp-1 w-110 text-12 font-400 leading-20 text-#333">{{ row.name }}</div>
                    <div class="num-font mt-4 text-12 font-600 leading-20 text-#111">
                      ¥ {{ row.product_price }}
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column v-if="form.ranking_type === 'tiktok'" fixed="left" label="账号信息" width="200">
              <template slot-scope="{ row }">
                <div class="flex items-center">
                  <img :src="row.image" class="h-48 w-48 shrink-0 rounded-full" alt="" />
                  <div class="ml-4">
                    <div class="line-clamp-1 w-110 text-12 font-500 text-#333">{{ row.name }}</div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'member'"
              fixed="left"
              label="员工"
              prop="name"
              width="200"
            >
              <template slot-scope="{ row }">
                {{ row.name }}
              </template>
            </el-table-column>
            <el-table-column label="总成交金额" prop="total_sales" width="100">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{ active: form.sort_column == 'pay_amount', asc: form.order_by == 'asc' }"
                  @click="sortChange('pay_amount')"
                >
                  <div>总成交金额</div>
                  <div class="sort-image"></div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="有效成交金额" prop="effective_sales" width="120">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{ active: form.sort_column == 'ack_amount', asc: form.order_by == 'asc' }"
                  @click="sortChange('ack_amount')"
                >
                  <div>有效成交金额</div>
                  <div class="sort-image"></div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="总佣金" prop="total_all_commission" width="100">
              <template #header>
                <div class="flex items-center">
                  <div
                    class="regular-font sort-item fs12 h-36 flex items-center font-500"
                    :class="{ active: form.sort_column == 'total_commission', asc: form.order_by == 'asc' }"
                    @click="sortChange('total_commission')"
                  >
                    <div>总佣金</div>
                    <div class="sort-image"></div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="有效佣金" prop="total_effective_commission" width="100">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{ active: form.sort_column == 'ack_total_commission', asc: form.order_by == 'asc' }"
                  @click="sortChange('ack_total_commission')"
                >
                  <div>有效佣金</div>
                  <div class="sort-image"></div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="有效佣金(扣)" prop="effective_commission" width="120">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{ active: form.sort_column == 'ack_commission', asc: form.order_by == 'asc' }"
                  @click="sortChange('ack_commission')"
                >
                  <div>有效佣金(扣)</div>
                  <div class="sort-image"></div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="全部单数" prop="total_orders" width="100">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{ active: form.sort_column == 'pay_num', asc: form.order_by == 'asc' }"
                  @click="sortChange('pay_num')"
                >
                  <div>全部单数</div>
                  <div class="sort-image"></div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="有效单数" prop="effective_orders" width="100">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{ active: form.sort_column == 'ack_num', asc: form.order_by == 'asc' }"
                  @click="sortChange('ack_num')"
                >
                  <div>有效单数</div>
                  <div class="sort-image"></div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="退款率" prop="refund_rate" width="100">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{ active: form.sort_column == 'refund_rate', asc: form.order_by == 'asc' }"
                  @click="sortChange('refund_rate')"
                >
                  <div>退款率</div>
                  <div class="sort-image"></div>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="page-rank-box mb50 mt24 flex flex-center">
          <el-pagination
            background
            :current-page="form.page"
            :page-size="form.size"
            :total="totalCount"
            @current-change="onChangePage"
          >
          </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import matrixDatePicker from './matrix-date-picker.vue'
import { yesterday } from '@/utils/date.js'
import { matrixBoardRanking } from '@/services/module/matrix-team.js'

export default {
  components: { matrixDatePicker },
  inject: ['getIsTeam'],
  props: {
    base: {
      type: Object
    }
  },
  data() {
    return {
      rankList: [
        { name: '商品排行', type: 'product' },
        { name: '抖音号排行', type: 'tiktok' },
        { name: '员工排行', type: 'member' }
      ],
      tableLoading: false,
      tableData: [],
      form: {
        page: 1,
        size: 10,
        ranking_type: 'product',
        date_type: 'today',
        sort_column: 'pay_amount',
        order_by: 'desc'
      },
      totalCount: 0,
      onlyProduct: false
    }
  },
  computed: {
    isTeam() {
      return this.getIsTeam()
    },
    rankListRole() {
      if (this.onlyProduct) return [this.rankList[0]]
      if (this.isTeam) return this.rankList

      return this.rankList.filter((item) => item.type !== 'member')
    },
    tableIndexComputed() {
      return function (index) {
        return (this.form.page - 1) * this.form.size + index + 1
      }
    }
  },
  watch: {
    base: {
      deep: true,
      handler(val) {
        if (val.author_id) {
          this.form.ranking_type = 'product'
          this.onlyProduct = true
        } else {
          this.onlyProduct = false
        }
        this.getData(true)
      }
    }
  },
  methods: {
    onChangePage(page) {
      this.form.page = page
      this.getData()
    },
    rankClick(item) {
      this.form.ranking_type = item.type
      this.getData(true)
    },
    datepick(val) {
      this.form.date_type = val
      this.getData(true)
    },
    sortChange(type) {
      if (this.form.sort_column == type) {
        this.form.sort_column = type
        this.form.order_by = do {
          if (this.form.order_by == 'asc') {
            ;('desc')
          } else {
            ;('asc')
          }
        }
      } else {
        this.form.sort_column = type
        this.form.order_by = 'desc'
      }
      this.getData(true)
    },
    async getData(isFirstPage = false) {
      this.tableLoading = true
      if (isFirstPage) {
        this.form.page = 1
      }
      try {
        const {
          data: { data, errCode }
        } = await matrixBoardRanking({
          base: {
            ...this.base
          },
          ...this.form
        })
        if (!errCode) {
          this.tableData = data?.list ?? []
          this.totalCount = data.page_info.total_count
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.tableLoading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/conf';

.title-check {
  position: relative;
  color: $primary-color;

  &::after {
    position: absolute;
    right: 0;
    bottom: -18px;
    left: 0;
    width: 100%;
    height: 2px;
    background: $primary-color;
    border-radius: 2px;
    content: ' ';
  }
}

.title-bottom-border {
  &::after {
    position: absolute;
    right: -16px;
    bottom: 3px;
    left: -16px;
    height: 1px;
    background: #f2f3f5;
    content: '';
  }
}

.page-rank-box {
  ::v-deep {
    .el-pagination {
      button {
        background-color: #f7f8fa;
        border-radius: 4px;
      }
    }

    .el-pagination.is-background .el-pager li:not(.disabled).active {
      color: #ff5628;
      background-color: #fff6f0;
    }
  }
}

.table-head {
  &::v-deep {
    .el-table th.el-table__cell > .cell {
      font-size: 12px;
      font-weight: 500;
      color: #4e5969;
    }

    .el-table .el-table__header-wrapper th {
      background: #f2f3f5;
    }

    .el-table th.el-table__cell {
      background-color: #f2f3f5;
    }

    .el-table__fixed::before {
      background-color: transparent;
    }

    .el-table__empty-block {
      width: auto !important;
    }
  }
}
</style>
