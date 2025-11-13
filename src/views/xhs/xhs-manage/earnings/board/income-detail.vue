<template>
  <div class="relative">
    <div class="text-16 font-500 leading-24 text-#111">订单明细</div>
    <div class="justify-between items-center mt-20 flex">
      <div class="flex">
        <div class="search-input relative">
          <el-input
            v-model="form.search"
            size="small"
            class="relative w-160"
            placeholder="搜索订单号、商品"
            @keyup.enter.native="getData(true)"
          ></el-input>
          <img
            src="@cdn?a726ceb00b3b"
            class="absolute right-10 top-10 h-12 w-12 cursor-pointer"
            alt=""
            @click="getData(true)"
          />
        </div>
        <el-select
          v-if="isTeam"
          v-model="form.author_id"
          size="small"
          class="search-input ml-16 w-130"
          placeholder="抖音号"
          @change="getData(true)"
        >
          <el-option value="" label="全部抖音号"></el-option>
          <el-option
            v-for="(item, index) in noRepeatDouyinFilterList"
            :key="item.author_id + index"
            :label="item.nickname"
            :value="item.author_id"
          ></el-option>
        </el-select>
        <el-select
          v-model="form.order_status"
          size="small"
          class="search-input ml-16 w-130"
          placeholder="请选择"
          @change="getData(true)"
        >
          <el-option label="全部订单状态" value=""></el-option>
          <el-option label="支付成功" value="PAY_SUCC"></el-option>
          <el-option label="退款" value="REFUND"></el-option>
          <el-option label="结算" value="SETTLE"></el-option>
          <el-option label="确认收货" value="CONFIRM"></el-option>
        </el-select>

        <el-date-picker
          v-model="dateRange"
          size="small"
          class="search-input ml-16 w-260!"
          type="daterange"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          align="right"
          value-format="yyyy-MM-dd"
          :picker-options="pickerOptions"
          :clearable="false"
          @change="getData(true)"
        >
        </el-date-picker>
      </div>
      <el-button
        class="border-#ff5628 rounded-4 text-#ff5628"
        plain
        size="mini"
        :loading="exportLoading"
        @click="exportDate"
      >
        <img src="@cdn?f4803a541951" class="mr-4 h-16 w-16 bg-cover align-middle" alt="" />
        <span class="ml-4 inline-block translate-y-[1.5px]">导出数据</span>
      </el-button>
    </div>
    <div class="ui-el-table-2 table-head mt-16">
      <el-table ref="defTable" v-loading="tableLoading" :data="tableData" stripe class="def-table w-1006">
        <el-table-column label="商品" width="236">
          <div slot-scope="{ row }" class="flex">
            <img
              :src="row.product_img | cdnImgResize(100)"
              class="h-72 w-72 flex-shrink-0 border-slate-100 rounded-4 border-solid"
            />
            <div class="justify-between flex-col ml8 flex">
              <el-tooltip class="item" effect="dark" :content="row.product_name" placement="top">
                <div
                  class="goods-name fs12 c333 ellipsis-2 cursor-pointer hover:text-#999"
                  @click="toDouyinDetails(row)"
                >
                  {{ row.product_name }}
                </div>
              </el-tooltip>
              <div class="price fs12 font-weight-500 leading-20 text-#333">¥ {{ row.product_price }}</div>
            </div>
          </div>
        </el-table-column>
        <el-table-column label="成交金额" prop="total_pay_amount" width="100">
          <template #header>
            <div
              class="items-center regular-font sort-item height-36 fs12 flex font-500"
              :class="{ active: form.sort_column == 'total_pay_amount', asc: form.order_by == 'asc' }"
              @click="sortChange('total_pay_amount')"
            >
              <div>成交金额</div>
              <div class="sort-image"></div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="实付金额" prop="pay_goods_amount" width="110">
          <template #header>
            <el-tooltip effect="dark" content="实付金额=成交金额-运费-税费+主播券+平台券+平台补贴" placement="top">
              <div
                class="items-center regular-font sort-item height-36 fs12 flex font-500"
                :class="{ active: form.sort_column == 'pay_goods_amount', asc: form.order_by == 'asc' }"
                @click="sortChange('pay_goods_amount')"
              >
                <div>实付金额</div>
                <img src="@cdn?adfc597d205d" class="ml-2 h-14 w-14" />
                <div class="sort-image"></div>
              </div>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column label="佣金比例" prop="commission_rate" width="100">
          <template #header>
            <div class="items-center flex">
              <div
                class="regular-font height-36 items-center sort-item fs12 flex font-500"
                :class="{ active: form.sort_column == 'commission_rate', asc: form.order_by == 'asc' }"
                @click="sortChange('commission_rate')"
              >
                <div>佣金比例</div>
                <div class="sort-image"></div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="订单佣金" prop="estimated_total_commission" width="100">
          <template #header>
            <div
              class="regular-font height-36 items-center sort-item fs12 flex font-500"
              :class="{
                active: form.sort_column == 'estimated_total_commission',
                asc: form.order_by == 'asc'
              }"
              @click="sortChange('estimated_total_commission')"
            >
              <div>订单佣金</div>
              <div class="sort-image"></div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="订单佣金(扣)" prop="estimated_commission" width="120">
          <template #header>
            <div
              class="regular-font height-36 items-center sort-item fs12 flex font-500"
              :class="{
                active: form.sort_column == 'estimated_commission',
                asc: form.order_by == 'asc'
              }"
              @click="sortChange('estimated_commission')"
            >
              <div>订单佣金(扣)</div>
              <div class="sort-image"></div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="抖音号" prop="author_name" width="120"></el-table-column>
        <el-table-column label="付款时间" prop="pay_success_time" min-width="170">
          <template #header>
            <div
              class="regular-font height-36 items-center sort-item fs12 flex font-500"
              :class="{ active: form.sort_column == 'pay_time', asc: form.order_by == 'asc' }"
              @click="sortChange('pay_time')"
            >
              <div>付款时间</div>
              <div class="sort-image"></div>
            </div>
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="订单状态" width="126">
          <template slot-scope="{ row }">
            <div class="items-center flex">
              <div class="h-6 w-6 rounded-full" :style="{ background: orderStatusColor(row.flow_point) }"></div>
              <div class="ml-8 text-12 text-#666">{{ row.flow_point_str }}</div>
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
        :total="form.total_count"
        @current-change="onChangePage"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { matrixBoardOrderList, matrixBoardOrderListExport } from '@/services/module/matrix-team.js'
import { lastNDay } from '@/utils/date.js'
import dayjs from 'dayjs'
import { anyPass, gt, lt } from 'ramda'
export default {
  inject: ['getIsTeam'],
  props: {
    base: {
      type: Object
    },
    douyinFilterList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      tableData: [],
      dateRange: lastNDay(30, true, false),
      tableLoading: false,
      exportLoading: false,
      form: {
        search: '',
        page: 1,
        size: 10,
        order_status: '',
        author_id: '',
        order_by: 'desc',
        sort_column: 'pay_time',
        total_count: 0
      },
      pickerOptions: {
        disabledDate(time) {
          const t = dayjs(time).unix()
          return anyPass([lt(dayjs().subtract(0, 'days').unix()), gt(dayjs().subtract(90, 'days').unix())])(t)
        }
      }
    }
  },
  computed: {
    noRepeatDouyinFilterList() {
      let uniqueArray = []
      if (this.douyinFilterList.length > 0) {
        uniqueArray = this.douyinFilterList.reduce((acc, current) => {
          const x = acc.find((item) => item.author_id === current.author_id)
          if (!x) {
            return acc.concat([current])
          } else {
            return acc
          }
        }, [])
      }
      return uniqueArray
    },
    isTeam() {
      return this.getIsTeam()
    }
  },
  watch: {
    base: {
      deep: true,
      handler(val) {
        this.form.author_id = val.author_id
        this.getData(true)
      }
    }
  },
  methods: {
    toDouyinDetails(row) {
      row.url && window.open(row.url)
    },
    async exportDate() {
      const params = {
        ...this.form,
        start_date: this.dateRange[0],
        end_date: this.dateRange[1],
        base: { ...this.base }
      }
      this.exportLoading = true
      try {
        const res = await matrixBoardOrderListExport(params)
        console.log(res)
        if (res.status === 200 && res.data.errCode === undefined) {
          const a = document.createElement('a')
          const blob = new Blob([res.data], { type: 'application/vnd.ms-excel' })
          const href = window.URL.createObjectURL(blob) // 创建下载的链接
          a.href = href
          a.download = `收益明细.xlsx` // 下载后文件名
          document.body.appendChild(a)
          a.click() // 点击下载
          document.body.removeChild(a) // 下载完成移除元素
          window.URL.revokeObjectURL(href) // 释放掉blob对象
        } else {
          this.$message.error('导出失败')
        }
      } catch (e) {
        console.log(e)
        this.$message.error('导出失败')
      } finally {
        this.exportLoading = false
      }
    },
    orderStatusColor(status) {
      if (status === 'CONFIRM') return '#23C343'
      if (status === 'PAY_SUCC') return '#FF9A2E'
      return '#C9CDD4'
    },
    onChangePage(page) {
      this.form.page = page
      this.getData()
    },
    async getData(isFirstPage = false) {
      this.tableLoading = true
      if (isFirstPage) {
        this.form.page = 1
      }
      try {
        const {
          data: { data, errCode, errMsg }
        } = await matrixBoardOrderList({
          ...this.form,
          start_date: this.dateRange[0],
          end_date: this.dateRange[1],
          base: { ...this.base }
        })
        if (errCode != 0) {
          this.$message.error(errMsg)
        } else {
          this.tableData = data?.list ?? []
          this.form.total_count = data.page_info.total_count
          this.$nextTick(() => {
            this.$refs.defTable.doLayout()
          })
        }
      } catch (e) {
        console.log(e)
      } finally {
        this.tableLoading = false
      }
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
    }
  }
}
</script>

<style lang="scss" scoped>
.search-input {
  &::v-deep {
    .el-input__inner {
      padding: 0 30px 0 15px;
      background: #f2f3f5;
      border: none;
    }

    .el-range-input {
      background: #f2f3f5;
    }
  }

  &.el-input__inner {
    background: #f2f3f5 !important;
    border: none;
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

    .el-table .el-table__fixed-right th.el-table__cell {
      background: #f2f3f5;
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
