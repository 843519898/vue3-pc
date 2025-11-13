<template>
  <div>
    <div
      class="justify-content-space-between title-bottom-border relative flex items-center pb-20 pt-2"
    >
      <div class="flex">
        <div
          v-for="item in rankListRole"
          :key="item.type"
          class="mr-20 cursor-pointer text-14 font-400 text-#666666"
          :class="{ 'title-check': curentRankType === item.type }"
          @click="rankClick(item)"
        >
          {{ item.name }}
        </div>
      </div>
      <img
        src="@cdn?6968c2bc2edf"
        class="absolute right-0 top-0 h-32 w-32 cursor-pointer"
        alt=""
        @click="exportDate"
      />
    </div>
    <div class="mt-16 min-h-345">
      <order-detail-table
        v-if="curentRankType === 'OrderTable'"
        ref="orderDetailTableRef"
        :form-data="formData"
      />
      <div v-else class="ui-el-table-2 table-head">
        <el-table
          :key="curentRankType"
          v-loading="tableLoading"
          scrollbar-always-on
          :data="tableData"
          class="def-table w-full"
        >
          <!-- <el-table-column fixed="left" prop="job_id" label="排名" width="60">
              <template #default="{ $index }">
                <div v-if="tableIndexComputed($index) < 4" class="w-40 flex">
                  <img v-if="tableIndexComputed($index) === 1" src="@cdn?f357d1f07e3c" class="h-32 w-32" alt="" />
                  <img v-if="tableIndexComputed($index) === 2" src="@cdn?5bffc7ead676" class="h-32 w-32" alt="" />
                  <img v-if="tableIndexComputed($index) === 3" src="@cdn?ad2dd781dd94" class="h-32 w-32" alt="" />
                </div>
                <div v-else>{{ tableIndexComputed($index) }}</div>
              </template>
            </el-table-column> -->
          <el-table-column
            v-if="curentRankType === 'DetailTable'"
            fixed="left"
            label="时间"
            prop="name"
            width="80"
            align="center"
          >
            <template #default="{ row }">
              <div>
                {{ dayjs(row.key).format('MM-DD') }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            v-if="curentRankType === 'GoodsTable'"
            fixed="left"
            label="商品信息"
            prop="name"
            width="200"
          >
            <template #default="{ row }">
              <div
                class="flex cursor-pointer items-center"
                @click="toBoardDetail('goods', row.key)"
              >
                <img :src="row.cover" class="h-48 w-48 shrink-0 rounded-4" alt="" />
                <div class="ml-12">
                  <div class="line-clamp-1 w-110 text-12 font-400 leading-20 text-#333">
                    <text-over-tips :context="row.name" />
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            v-if="curentRankType === 'AccountTable'"
            fixed="left"
            label="账号信息"
            width="200"
          >
            <template #default="{ row }">
              <div :class="[row.author_delete_type === 1 ? 'cursor-not-allowed' : '']">
                <div
                  class="flex cursor-pointer items-center"
                  :class="[row.author_delete_type === 1 ? 'pointer-events-none' : '']"
                  @click="toBoardDetail('account', row.key)"
                >
                  <img
                    :src="row.cover"
                    class="h-48 w-48 shrink-0 rounded-full"
                    alt=""
                    @error="setDefaultImage(row, 'cover')"
                  />
                  <div class="ml-8">
                    <div class="flex items-center">
                      <div class="text-12 font-500 text-#333">
                        <text-over-tips
                          :context="authorRemarkFormat(row.author_remark_name, row.name)"
                        />
                      </div>
                      <div
                        v-if="row.author_delete_type === 1"
                        class="ml-4 h-16 w-38 flex flex-shrink-0 items-center justify-center rounded-2 bg-#F5F5F5 text-10 font-600 text-#86909C"
                      >
                        已删除
                      </div>
                    </div>
                    <div
                      v-if="row.account_bind_time"
                      class="text-11 font-400 leading-18 text-#86909C"
                    >
                      {{ row.account_bind_time }}
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column
            v-if="curentRankType === 'StaffTable'"
            fixed="left"
            label="员工"
            prop="name"
            width="200"
          >
            <template #default="{ row }">
              <div :class="[row.member_delete_type === 1 ? 'cursor-not-allowed' : '']">
                <div
                  class="flex cursor-pointer items-center"
                  :class="[row.member_delete_type === 1 ? 'pointer-events-none' : '']"
                  @click="toBoardDetail('staff', row.key)"
                >
                  <img
                    :src="row.cover"
                    class="h-48 w-48 shrink-0 rounded-full"
                    alt=""
                    @error="setDefaultImage(row, 'cover')"
                  />
                  <div class="ml-8 flex items-center">
                    <div class="text-12 font-500 text-#333">
                      <text-over-tips :context="row.name" />
                    </div>
                    <div
                      v-if="row.member_delete_type === 1"
                      class="ml-4 h-16 w-38 flex flex-shrink-0 items-center justify-center rounded-2 bg-#F5F5F5 text-10 font-600 text-#86909C"
                    >
                      已离组
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="总销售额" prop="total_pay_amount" min-width="120" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'total_pay_amount', asc: form.is_asc }"
                @click="sortChange('total_pay_amount')"
              >
                <div>总销售额</div>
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
              <div class="mr-15 flex flex-col">
                <span class="text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.total_pay_amount) / 100) }}
                </span>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            v-if="isShowRealPay"
            label="实付金额"
            prop="pay_goods_amount"
            width="120"
            align="right"
          >
            <template #header>
              <div class="flex items-center justify-end">
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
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
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.pay_goods_amount) / 100) }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="总订单数" prop="order_cnt" width="100" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'order_cnt', asc: form.is_asc }"
                @click="sortChange('order_cnt')"
              >
                <div>总订单数</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <span class="mr-15 text-12 text-#4E5969">{{ row.order_cnt }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="预估佣金"
            prop="estimated_total_commission"
            width="120"
            align="right"
          >
            <template #header>
              <div class="flex items-center justify-end">
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center font-500"
                  :class="{
                    active: form.field_name == 'estimated_total_commission',
                    asc: form.is_asc
                  }"
                  @click="sortChange('estimated_total_commission')"
                >
                  <div>预估佣金</div>
                  <div class="sort-image" />
                </div>
              </div>
            </template>
            <template #default="{ row }">
              <span class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.estimated_total_commission) / 100) }}
              </span>
            </template>
          </el-table-column>
          <!-- <el-table-column
            v-if="curentRankType === 'DetailTable'"
            label="客单价"
            prop="amount_per_customer"
            width="100"
            align="right"
          >
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'amount_per_customer', asc: form.is_asc }"
                @click="sortChange('amount_per_customer')"
              >
                <div>客单价</div>
                <div class="sort-image"></div>
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.amount_per_customer) / 100) }}
              </div>
            </template>
          </el-table-column> -->

          <el-table-column label="有效销售额" prop="efc_total_pay_amount" width="120" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'efc_total_pay_amount', asc: form.is_asc }"
                @click="sortChange('efc_total_pay_amount')"
              >
                <div>有效销售额</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.efc_total_pay_amount) / 100) }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="有效订单数" prop="efc_order_cnt" width="100" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'efc_order_cnt', asc: form.is_asc }"
                @click="sortChange('efc_order_cnt')"
              >
                <div>有效单数</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">{{ row.efc_order_cnt }}</div>
            </template>
          </el-table-column>
          <el-table-column
            label="有效佣金(扣)"
            prop="efc_estimated_commission"
            width="120"
            align="right"
          >
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'efc_estimated_commission', asc: form.is_asc }"
                @click="sortChange('efc_estimated_commission')"
              >
                <div>有效佣金(扣)</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.efc_estimated_commission) / 100) }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            label="有效佣金"
            prop="efc_estimated_total_commission"
            width="120"
            align="right"
          >
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{
                  active: form.field_name == 'efc_estimated_total_commission',
                  asc: form.is_asc
                }"
                @click="sortChange('efc_estimated_total_commission')"
              >
                <div>有效佣金</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.efc_estimated_total_commission) / 100) }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="结算佣金" prop="real_commission" width="120" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'real_commission', asc: form.is_asc }"
                @click="sortChange('real_commission')"
              >
                <div>结算佣金</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.real_commission) / 100) }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="退款销售额" prop="refund_amount" width="120" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'refund_total_pay_amount', asc: form.is_asc }"
                @click="sortChange('refund_total_pay_amount')"
              >
                <div>退款销售额</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.refund_amount) / 100) }}
              </div>
            </template>
          </el-table-column>

          <el-table-column label="退款订单" prop="refund_order_cnt" width="100" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'refund_order_cnt', asc: form.is_asc }"
                @click="sortChange('refund_order_cnt')"
              >
                <div>退款订单</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">{{ row.refund_order_cnt }}</div>
            </template>
          </el-table-column>
          <el-table-column label="退款佣金" prop="refund_commission" width="120" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{
                  active: form.field_name == 'refund_estimated_total_commission',
                  asc: form.is_asc
                }"
                @click="sortChange('refund_estimated_total_commission')"
              >
                <div>退款佣金</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">
                {{ formatNumber(Math.floor(row.refund_commission) / 100) }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="退款率" prop="refund_ratio" width="100" align="right">
            <template #header>
              <div
                class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                :class="{ active: form.field_name == 'refund_ratio', asc: form.is_asc }"
                @click="sortChange('refund_ratio')"
              >
                <div>退款率</div>
                <div class="sort-image" />
              </div>
            </template>
            <template #default="{ row }">
              <div class="mr-15 text-12 text-#4E5969">{{ row.refund_ratio / 100 + '%' }}</div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <TotalAmountDataInfoDialog ref="totalAmountDataInfoDialogRef" />
  </div>
</template>

<script>
import dayjs from 'dayjs'
import XLSX from 'xlsx'

import { ElLoading } from 'element-plus'

import { detailsTableMap, getIsShowRealPay, authorRemarkFormat } from '../team-enum'

import TextOverTips from '@/components/common/text-over-tips.vue'
import { formatNumber, bigNumFormat, formatTime } from '@/utils/tools'

import TotalAmountDataInfoDialog from '../board/total-amount-data-info-dialog.vue'
const typeToListMap = {
  DetailTable: 'detailTableList',
  AccountTable: 'accountTableList',
  StaffTable: 'staffTableList',
  GoodsTable: 'productTableList'
}
import OrderDetailTable from '../board-detail/order-detail-table.vue'
import { openWindow } from '@/router/index.js'
export default {
  components: {
    TextOverTips,
    OrderDetailTable,
    TotalAmountDataInfoDialog
  },
  props: {
    detailtype: {
      type: String
    },
    detailTableList: {
      default: () => [],
      type: Array
    },
    accountTableList: {
      default: () => [],
      type: Array
    },
    staffTableList: {
      default: () => [],
      type: Array
    },
    productTableList: {
      default: () => [],
      type: Array
    },
    tableLoading: {
      default: false,
      type: Boolean
    },
    formData: {
      default: () => {},
      type: Object
    }
  },
  data() {
    return {
      tableData: [],
      curentRankType: '',
      form: {
        field_name: '',
        is_asc: false
      },
      totalCount: 0,
      isShowRealPay: getIsShowRealPay()
    }
  },
  computed: {
    rankListRole() {
      if (!this.detailtype) return []
      return detailsTableMap[this.detailtype].list
    },
    tableIndexComputed() {
      return function (index) {
        return (this.form.page - 1) * this.form.page_size + index + 1
      }
    }
  },
  watch: {
    detailtype: {
      deep: true,
      handler() {
        if (this.detailtype) {
          this.curentRankType = detailsTableMap[this.detailtype].def
        } else {
          this.curentRankType = ''
        }
      }
    }
  },
  methods: {
    authorRemarkFormat,
    dayjs,
    formatNumber,
    bigNumFormat,
    rankClick(item) {
      this.curentRankType = item.type
      this.curentRankTypeFindList()
    },
    curentRankTypeFindList() {
      const tableName = typeToListMap[this.curentRankType]
      if (tableName) {
        this.tableData = this[tableName]
      } else {
        this.tableData = []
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
      this.$emit('filterChange', this.form)
    },
    // 抖音号头像加载失败使用默认头像
    setDefaultImage(row, field = 'author_avatar') {
      row[field] =
        'https://cdn-images.chanmama.com/douyin/avatar/f17e97698d95dd7af1f09d53277151c4.jpeg?source=https%3A%2F%2Fthirdwx.qlogo.cn%2Fmmopen%2FPiajxSqBRaEJeTn1FfT02gxtuoRBU8icPZibpiaLW01hAeIia6tHbBQ2G5nZ76d1LIicNHPjyl6JLT90z1AcF9ksAvAQ%2F132'
    },
    async exportDate() {
      if (this.curentRankType === 'OrderTable') {
        this.$refs.orderDetailTableRef?.exportDate()
        return
      }
      this.exportLoading = true
      const loading = ElLoading.service({
        lock: true,
        text: '正在下载中，请不要离开页面',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      try {
        let diyHeader = {}
        let tabName = ''
        const exportData = this.tableData.map(row => {
          if (this.curentRankType === 'DetailTable') {
            tabName = '出单明细'
            diyHeader = {
              时间: dayjs(row.key).format('MM-DD')
            }
          }
          if (this.curentRankType == 'AccountTable') {
            tabName = '出单账号'
            diyHeader = {
              账号名称: row.name,
              账号头像: row.cover
            }
          }
          if (this.curentRankType == 'StaffTable') {
            tabName = '出单员工'
            diyHeader = {
              员工名称: row.name
            }
          }
          if (this.curentRankType == 'ShopTable') {
            tabName = '出单店铺'
            diyHeader = {
              店铺名称: row.name,
              店铺头像: row.cover
            }
          }
          let exportObj = {
            ...diyHeader,
            总销售额: row.total_pay_amount / 100,
            总订单数: row.order_cnt,
            预估佣金: row.estimated_total_commission / 100,
            实付金额: row.pay_goods_amount / 100,
            有效销售额: row.efc_total_pay_amount / 100,
            有效订单: row.efc_order_cnt,
            有效佣金: row.efc_estimated_total_commission / 100,
            '有效佣金（扣）': row.efc_estimated_commission / 100,
            结算佣金: row.real_commission / 100,
            退款销售额: row.refund_amount / 100,
            退款订单: row.refund_order_cnt,
            退款佣金: row.refund_commission / 100,
            退款率: row.refund_ratio / 100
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

        XLSX.writeFile(wb, `${tabName}-${dayjs().format('YYYY-MM-DD HH:mm:ss')}.xlsx`)
      } catch (e) {
        this.$message.error('导出失败')
      } finally {
        this.exportLoading = false
        loading.close()
      }
    },
    toBoardDetail(detailtype, id) {
      const { start_date, end_date } = this.formData
      openWindow({
        name: 'team-board-detail',
        query: {
          id,
          detailtype,
          start_date,
          end_date
        }
      })
    },
    initOrderList() {
      this.$nextTick(() => {
        this.$refs.orderDetailTableRef?.getData(true)
      })
    },
    openInfoDialog() {
      this.$refs.totalAmountDataInfoDialogRef.open()
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/conf';

.title-check {
  position: relative;
  font-weight: 500;
  color: $primary-color;

  &::after {
    position: absolute;
    right: 0;
    bottom: -18px;
    left: 0;
    z-index: 10;
    width: 100%;
    height: 4px;
    background: $primary-color;
    border-radius: 4px;
    content: ' ';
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

.table-head {
  &::v-deep {
    .el-table th.el-table__cell > .cell {
      font-size: 12px;
      font-weight: 500;
      color: #4e5969;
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
</style>

<style>
.tooltip-width-limit {
  max-width: 280px !important;
  word-break: break-all;
}
</style>
