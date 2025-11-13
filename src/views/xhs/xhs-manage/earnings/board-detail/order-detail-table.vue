<template>
  <div class="relative">
    <!-- <div class="justify-content-space-between items-center mt-20 flex">
      <div class="flex">
        <div class="search-input relative">
          <el-input
            v-model="form.search"
            size="small"
            class="relative w-250"
            placeholder="输入商品名称、订单ID或商品ID"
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
          v-model="form.order_status"
          size="small"
          class="search-input ml-16 w-220"
          placeholder="请选择"
          @change="getData(true)"
        >
          <el-option label="全部订单状态" value=""></el-option>
          <el-option label="支付成功" value="PAY_SUCC"></el-option>
          <el-option label="退款" value="REFUND"></el-option>
          <el-option label="结算" value="SETTLE"></el-option>
          <el-option label="确认收货" value="CONFIRM"></el-option>
        </el-select>
      </div>
      <img src="@cdn?6968c2bc2edf" class="h-32 w-32 cursor-pointer" alt="" @click="exportDate" />
    </div> -->
    <div class="ui-el-table-2 table-head mt-16">
      <el-table
        ref="defTable"
        v-loading="tableLoading"
        scrollbar-always-on
        :data="tableData"
        class="def-table"
      >
        <el-table-column label="商品" width="236" fixed="left">
          <template #default="{ row }">
            <div class="flex cursor-pointer" @click="toBoardDetail('goods', row.product_id)">
              <img
                :src="row.product_img"
                class="h-60 w-60 flex-shrink-0 border-slate-100 rounded-4 border-solid"
              />
              <div class="justify-content-space-between flex-direction-column ml8 flex">
                <div class="fs12 c333 cursor-pointer hover:text-#999">
                  <text-over-tips :context="row.product_name" :row="2" />
                </div>
                <div class="price fs12 font-weight-500 leading-20 text-#333">
                  ¥ {{ row.total_pay_amount / 100 }}
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="商品价格" prop="product_price" min-width="110" align="right">
          <template #header>
            <div
              class="items-center regular-font sort-item fs12 h-36 flex justify-end font-500"
              :class="{ active: form.field_name == 'product_price', asc: form.is_asc }"
              @click="sortChange('product_price')"
            >
              <div>商品价格</div>
              <div class="sort-image" />
            </div>
          </template>
          <template #default="{ row }">
            <div class="mr-15 text-12 text-#4E5969">{{ row.product_price / 100 }}</div>
          </template>
        </el-table-column>
        <el-table-column label="付款金额" prop="total_pay_amount" min-width="110" align="right">
          <template #header>
            <div
              class="items-center regular-font sort-item fs12 h-36 flex justify-end font-500"
              :class="{ active: form.field_name == 'total_pay_amount', asc: form.is_asc }"
              @click="sortChange('total_pay_amount')"
            >
              <div>付款金额</div>
              <div class="sort-image" />
              <el-tooltip
                effect="dark"
                content="所有订单付款金额的和"
                placement="top"
                popper-class="tooltip-width-limit"
                :open-delay="300"
              >
                <div
                  :class="`ml-4 h-12 w-12 cursor-pointer bg-[url(@cdn?26c80c1a713f)] bg-cover bg-no-repeat hover:bg-[url(@cdn?1473ab29dce2)]`"
                  @click.stop="openInfoDialog"
                />
              </el-tooltip>
            </div>
          </template>
          <template #default="{ row }">
            <div class="mr-15 text-12 text-#4E5969">{{ row.total_pay_amount / 100 }}</div>
          </template>
        </el-table-column>
        <el-table-column
          v-if="isShowRealPay"
          label="实付金额"
          prop="total_pay_amount"
          min-width="110"
          align="right"
        >
          <template #header>
            <div class="flex items-center justify-end">
              <div
                class="items-center regular-font sort-item fs12 h-36 flex justify-end font-500"
                :class="{ active: form.field_name == 'pay_goods_amount', asc: form.is_asc }"
                @click="sortChange('pay_goods_amount')"
              >
                <div>实付金额</div>
                <div class="sort-image" />
              </div>
              <el-tooltip
                effect="dark"
                content="所有订单付款金额的和（不包含主播券、平台券等优惠券），即优惠券后用户实付金额合计"
                placement="top"
                popper-class="tooltip-width-limit"
                :open-delay="300"
              >
                <div
                  class="ml-4 h-12 w-12 cursor-pointer bg-[url(@cdn?26c80c1a713f)] bg-cover bg-no-repeat"
                />
              </el-tooltip>
            </div>
          </template>
          <template #default="{ row }">
            <div class="mr-15 text-12 text-#4E5969">{{ row.pay_goods_amount / 100 }}</div>
          </template>
        </el-table-column>
        <el-table-column label="预估佣金" prop="commission" min-width="120" align="right">
          <template #header>
            <div
              class="regular-font items-center sort-item fs12 h-36 flex justify-end font-500"
              :class="{
                active: form.field_name == 'estimated_total_commission',
                asc: form.is_asc
              }"
              @click="sortChange('estimated_total_commission')"
            >
              <div>预估佣金</div>
              <div class="sort-image" />
            </div>
          </template>
          <template #default="{ row }">
            <div class="flex items-center justify-end pr-15">
              <el-tooltip content="蝉选订单" placement="top">
                <img
                  v-show="row.cx_order"
                  src="@cdn?b0fad21c618f"
                  class="mr-4 h-14 w-14 cursor-pointer"
                  alt=""
                />
              </el-tooltip>
              <div class="text-12 text-#4E5969">{{ row.commission ? row.commission / 100 : '-' }}</div>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          label="有效佣金(扣)"
          prop="efc_estimated_commission"
          min-width="140"
          align="right"
        >
          <template #header>
            <div
              class="regular-font items-center sort-item fs12 h-36 flex justify-end font-500"
              :class="{
                active: form.field_name == 'efc_estimated_commission',
                asc: form.is_asc
              }"
              @click="sortChange('efc_estimated_commission')"
            >
              <div>有效佣金(扣)</div>
              <div class="sort-image" />
            </div>
          </template>
          <template #default="{ row }">
            <div class="mr-15 text-12 text-#4E5969">{{ row.efc_estimated_commission / 100 }}</div>
          </template>
        </el-table-column>
        <el-table-column label="佣金率" prop="commission_rate" min-width="140">
          <template #header>
            <div
              class="regular-font items-center sort-item fs12 h-36 flex font-500"
              :class="{ active: form.field_name == 'commission_rate', asc: form.is_asc }"
              @click="sortChange('commission_rate')"
            >
              <div>佣金率</div>
              <div class="sort-image" />
            </div>
          </template>
          <template #default="{ row }">
            <div class="flex items-center">
              <span class="mr-8 text-12 text-#4E5969">{{ row.commission_rate / 100 + '%' }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="公开佣金" prop="cos_ratio" min-width="80">
          <template #default="{ row }">
            <div class="text-12">
              {{ row.cos_ratio / 100 + '%' }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="出单类型" prop="media_type" min-width="120">
          <template #default="{ row }">
            <span class="text-12 text-#4E5969">{{ row.media_type }}出单</span>
          </template>
        </el-table-column>
        <el-table-column label="抖音号" prop="author_account" min-width="120">
          <template #default="{ row }">
            <div class="flex items-center">
              <div class="text-12 text-#4E5969">
                <text-over-tips
                  :context="
                    authorRemarkFormat(row.author_remark_name, row.author_account, 'remark')
                  "
                />
              </div>
              <div
                v-if="row.author_delete_type === 1"
                class="ml-4 h-16 w-38 flex flex-shrink-0 items-center justify-center rounded-2 bg-#F5F5F5 text-10 font-600 text-#86909C"
              >
                已删除
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="isTeamFlag" label="运营人" prop="dy_remark" min-width="110">
          <template #default="{ row }">
            <div class="flex items-center">
              <span class="text-12 text-#4E5969">{{ row.dy_remark }}</span>
              <div
                v-if="row.member_delete_type === 1"
                class="ml-4 h-16 w-38 flex flex-shrink-0 items-center justify-center rounded-2 bg-#F5F5F5 text-10 font-600 text-#86909C"
              >
                已离组
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="付款时间" prop="pay_success_time" min-width="170">
          <template #header>
            <div
              class="regular-font items-center sort-item fs12 h-36 flex font-500"
              :class="{ active: form.field_name == 'pay_success_time', asc: form.is_asc }"
              @click="sortChange('pay_success_time')"
            >
              <div>付款时间</div>
              <div class="sort-image" />
            </div>
          </template>
          <template #default="{ row }">
            <span class="text-12 text-#4E5969">{{
              formatTime(row.pay_success_time * 1000, 'YYYY-MM-DD HH:mm:ss')
            }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单ID" prop="order_id" min-width="180" />
        <el-table-column label="商品ID" prop="product_id" min-width="180" />
        <el-table-column fixed="right" label="订单状态" width="126">
          <template #default="{ row }">
            <div class="items-center flex">
              <div
                class="h-6 w-6 rounded-full"
                :style="{ background: orderStatusColor(row.flow_point) }"
              />
              <div class="ml-8 text-12 text-#666">{{ orderStatusMap[row.flow_point] }}</div>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="team-page-rank-box mb50 mt24 flex flex-center">
      <el-pagination
        background
        :current-page="form.page"
        :page-size="form.page_size"
        :total="form.total_count || 0"
        @current-change="onChangePage"
      />
    </div>
    <total-amount-data-info-dialog ref="totalAmountDataInfoDialogRef" />
  </div>
</template>

<script>
import { ElLoading } from 'element-plus'
import dayjs from 'dayjs'
import { anyPass, gt, lt, clone } from 'ramda'
import XLSX from 'xlsx'

import TextOverTips from '@/components/common/text-over-tips.vue'
import { openWindow } from '@/router/index.js'
import { teamMatrixBoardOrderList } from '@/services/modules/xhs/matrix-team.js'
import { formatTime } from '@/utils/tools'
import { ADD_SOURCE_139 } from '@/views/xhs/add_source_from_index.js'

import TotalAmountDataInfoDialog from '../board/total-amount-data-info-dialog.vue'
import { getIsShowRealPay, authorRemarkFormat } from '../team-enum'

const getFormDefData = () => {
  return {
    search: '',
    page: 1,
    page_size: 10,
    order_status: '',
    author_id: '',
    is_asc: false,
    field_name: 'pay_success_time',
    total_count: 0,
    member_id: '',
    filter_list: []
  }
}
export default {
  components: {
    TextOverTips,
    TotalAmountDataInfoDialog
  },
  props: {
    formData: {
      type: Object
    }
  },
  data() {
    return {
      isTeamFlag: false,
      tableData: [],
      tableLoading: false,
      exportLoading: false,
      form: getFormDefData(),
      pickerOptions: {
        disabledDate(time) {
          const t = dayjs(time).unix()
          return anyPass([
            lt(dayjs().subtract(0, 'days').unix()),
            gt(dayjs().subtract(90, 'days').unix())
          ])(t)
        }
      },
      orderStatusMap: {
        PAY_SUCC: '支付成功',
        REFUND: '退款',
        SETTLE: '结算',
        CONFIRM: '确认收货'
      },
      filter_list: [],
      ADD_SOURCE: ADD_SOURCE_139,
      isShowRealPay: getIsShowRealPay()
    }
  },
  watch: {
    formData: {
      handler(newVal) {
        this.initData(newVal)
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    formatTime,
    authorRemarkFormat,
    onResetPage() {
      this.form.page = 1
      this.tableData = []
      this.getData()
    },
    getFormData() {
      const params = {
        ...this.form
      }
      // 订单号 / 商品id
      if (this.form.search && !isNaN(this.form.search)) {
        let orderIdIndex = params.filter_list.findIndex(item =>
          ['order_id', 'product_id'].includes(item.field_name)
        )
        if (orderIdIndex > -1) {
          params.filter_list.splice(orderIdIndex, 1)
        }
        const field_name = this.form.search.toString().charAt(0) === '6' ? 'order_id' : 'product_id'
        params.filter_list.push({
          field_name,
          field_value: String(this.form.search)
        })
      }
      // 商品名称
      let productNameIndex = params.filter_list.findIndex(
        item => item.field_name === 'product_name'
      )
      if (this.form.search && isNaN(this.form.search)) {
        if (productNameIndex === -1) {
          params.filter_list.push({
            field_name: 'product_name',
            field_value: String(this.form.search)
          })
        } else {
          params.filter_list[productNameIndex].field_value = String(this.form.search)
        }
      } else {
        if (productNameIndex > -1) {
          params.filter_list.splice(productNameIndex, 1)
        }
      }

      // 订单状态
      let flowPointIndex = params.filter_list.findIndex(item => item.field_name === 'flow_point')
      if (this.form.order_status) {
        if (flowPointIndex === -1) {
          params.filter_list.push({
            field_name: 'flow_point',
            field_value: String(this.form.order_status)
          })
        } else {
          params.filter_list[flowPointIndex].field_value = String(this.form.order_status)
        }
      } else {
        if (flowPointIndex > -1) {
          params.filter_list.splice(flowPointIndex, 1)
        }
      }

      if (params.filter_list.length === 0) {
        delete params.filter_list
      }
      delete params.order_status
      delete params.author_id
      delete params.total_count
      delete params.search
      delete params.member_id
      return params
    },
    async exportDate() {
      const params = {
        ...this.form,
        page: 1,
        page_size: 2000
      }
      this.exportLoading = true
      const loading = ElLoading.service({
        lock: true,
        text: '正在下载中，请不要离开页面',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      try {
        const {
          data: { data, errCode, errMsg }
        } = await teamMatrixBoardOrderList(params)
        if (errCode === 0) {
          const exportData = data.order_list.map(row => {
            let exportObj = {
              商品名称: row.product_name,
              订单状态: this.orderStatusMap[row.flow_point],
              商品价格: row.product_price / 100,
              付款金额: row.total_pay_amount / 100,
              实付金额: row.pay_goods_amount / 100,
              预估佣金: row.commission / 100,
              '有效佣金(扣)': row.efc_estimated_commission / 100,
              佣金率: row.commission_rate / 100 + '%',
              公开佣金: row.cos_ratio / 100 + '%',
              出单类型: row.media_type + '出单',
              抖音号: row.author_account,
              运营人: row.dy_remark,
              付款时间: this.formatTime(row.pay_success_time * 1000, 'YYYY-MM-DD HH:mm:ss'),
              订单ID: row.order_id,
              商品ID: row.product_id
            }
            if (!this.isShowRealPay) {
              // 去掉实付金额
              delete exportObj['实付金额']
            }
            return exportObj
          })

          const ws = XLSX.utils.json_to_sheet(exportData)
          const wb = XLSX.utils.book_new()
          XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')

          XLSX.writeFile(wb, `订单明细-${dayjs().format('YYYY-MM-DD HH:mm:ss')}.xlsx`)
          this.$message.success('导出成功！')
        } else {
          this.$message.error('导出失败')
        }
      } catch (e) {
        console.log(e)
        this.$message.error('导出失败')
      } finally {
        this.exportLoading = false
        loading.close()
      }
    },
    orderStatusColor(status) {
      if (status === 'CONFIRM') return '#00B42A'
      if (status === 'PAY_SUCC') return '#3491FA'
      if (status === 'REFUND') return '#FF5628'
      return '#C9CDD4'
    },
    onChangePage(page) {
      this.form.page = page
      this.getData()
    },
    initData(formData) {
      this.form = {
        ...formData,
        field_name: getFormDefData().field_name,
        page_size: 10
      }
      this.getData(true)
    },
    async getData(isFirstPage = false) {
      this.tableLoading = true
      if (isFirstPage) {
        this.form.page = 1
      }
      try {
        const params = this.getFormData()
        const {
          data: { data, errCode, errMsg }
        } = await teamMatrixBoardOrderList(params)
        if (errCode != 0) {
          this.$message.error(errMsg)
        } else {
          this.tableData = data?.order_list ?? []
          this.form.total_count = data.total_size > 10000 ? 10000 : data.total_size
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
      if (this.form.field_name == type) {
        this.form.field_name = type
        this.form.is_asc = !this.form.is_asc
      } else {
        this.form.field_name = type
        this.form.is_asc = false
      }
      this.getData(true)
    },
    toBoardDetail(detailtype, id) {
      let query = {
        id,
        detailtype,
        ...this.formData
      }
      if (this.filter_list.length > 0) {
        this.filter_list.forEach(item => {
          const inputField = item.field_name
          query[inputField] = item.field_value
        })
      }
      openWindow({
        name: 'team-board-detail',
        query
      })
    },
    openInfoDialog() {
      this.$refs.totalAmountDataInfoDialogRef.open()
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

.team-page-rank-box {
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

    .el-table th {
      padding: 4px 0;
    }

    .el-table .el-table__header-wrapper th {
      padding: 4px 0;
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

.tooltip-width-limit {
  max-width: 280px !important;
  word-break: break-all;
}
</style>
