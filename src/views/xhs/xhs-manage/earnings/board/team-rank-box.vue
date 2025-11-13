<template>
  <div>
    <div class="justify-between title-bottom-border relative flex items-center pb-20 pt-2">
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
    </div>
    <!-- 没有权限的菜单 -->
    <no-team-to-product v-if="noUserTeamInfo" height="460px" />
    <!-- 有权限的菜单 -->
    <template v-else>
      <div
        v-if="['product', 'shop', 'tiktok', 'member', 'group'].includes(form.ranking_type)"
        class="justify-between items-center mt-16 flex"
      >
        <div class="search-input relative">
          <el-input
            v-model="form.search"
            size="small"
            class="relative w-220!"
            :placeholder="inputTitle"
            @keyup.enter.native="getData(true)"
          />
          <img
            src="@cdn?a726ceb00b3b"
            class="absolute right-10 top-10 h-12 w-12 cursor-pointer"
            alt=""
            @click="getData(true)"
          />
        </div>
        <img src="@cdn?6968c2bc2edf" class="h-32 w-32 cursor-pointer" alt="" @click="exportDate" />
      </div>
      <div class="justify-between flex-col mt-16 min-h-200 flex">
        <div class="ui-el-table-2 table-head">
          <el-table
            :key="form.ranking_type"
            v-loading="tableLoading"
            scrollbar-always-on
            :data="tableData"
            class="def-table w-full"
            :empty-text="emptyText"
          >
            <el-table-column fixed="left" prop="job_id" label="排名" width="60" align="center">
              <template #default="{ $index }">
                <div
                  v-if="tableIndexComputed($index) < 4"
                  class="items-center justify-content-center flex"
                >
                  <img
                    v-if="tableIndexComputed($index) === 1"
                    src="@cdn?df2f9b73080a"
                    class="h-20 w-20"
                    alt=""
                  />
                  <img
                    v-if="tableIndexComputed($index) === 2"
                    src="@cdn?188d747f4410"
                    class="h-20 w-20"
                    alt=""
                  />
                  <img
                    v-if="tableIndexComputed($index) === 3"
                    src="@cdn?2a51b69a254b"
                    class="h-20 w-20"
                    alt=""
                  />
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
              <template #default="{ row }">
                <div
                  class="flex cursor-pointer items-center"
                  @click="toBoardDetail('goods', row.product_id)"
                >
                  <img :src="row.product_img" class="h-48 w-48 shrink-0 rounded-4" alt="" />
                  <div class="ml-8">
                    <div class="line-clamp-1 w-110 text-12 font-400 leading-20 text-#333">
                      <text-over-tips :context="row.product_name" />
                    </div>
                    <div class="num-font mt-4 text-12 font-600 leading-20 text-#111">
                      ¥ {{ row.product_price / 100 }}
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'tiktok'"
              fixed="left"
              label="账号信息"
              min-width="200"
            >
              <template #default="{ row }">
                <div
                  class="flex cursor-pointer items-center"
                  :class="[
                    row.author_delete_type === 1 ? 'pointer-events-none cursor-not-allowed' : ''
                  ]"
                  @click="toBoardDetail('account', row.author_id, row)"
                >
                  <img
                    :src="row.author_avatar"
                    class="h-48 w-48 shrink-0 rounded-full"
                    alt=""
                    @error="setDefaultImage(row, 'author_avatar')"
                  />
                  <div class="ml-8">
                    <div class="flex items-center">
                      <div
                        class="line-clamp-1 text-12 font-500 leading-20"
                        :class="[row.author_delete_type === 1 ? 'text-#C9CDD4' : 'text-#333']"
                      >
                        <text-over-tips
                          :context="authorRemarkFormat(row.author_remark_name, row.author_account)"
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
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'group'"
              fixed="left"
              label="小组信息"
              min-width="200"
            >
              <template #default="{ row }">
                <div class="flex items-center">
                  <div class="ml-8 flex items-center">
                    <div
                      class="line-clamp-1 w-110 cursor-pointer text-12 font-500 text-#333"
                      @click="toBoardDetail('group', row.group_id)"
                    >
                      {{ row.group_name }}
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'shop'"
              fixed="left"
              label="店铺信息"
              min-width="200"
            >
              <template #default="{ row }">
                <div
                  class="flex cursor-pointer items-center"
                  @click="toBoardDetail('shop', row.shop_id)"
                >
                  <img
                    :src="row.shop_avatar"
                    class="h-48 w-48 shrink-0 rounded-full"
                    alt=""
                    @error="setDefaultImage(row, 'shop_avatar')"
                  />
                  <div class="ml-8">
                    <div class="line-clamp-1 w-110 text-12 font-500 text-#333">
                      <text-over-tips :context="row.shop_name" />
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'member'"
              fixed="left"
              label="员工"
              prop="name"
              min-width="200"
            >
              <template #default="{ row }">
                <div
                  class="flex cursor-pointer items-center"
                  :class="[row.member_delete_type === 1 ? 'cursor-not-allowed' : '']"
                  @click="toBoardDetail('staff', row.user_id, row)"
                >
                  <img
                    :src="row.cover"
                    class="h-48 w-48 shrink-0 rounded-full"
                    alt=""
                    @error="setDefaultImage(row, 'cover')"
                  />
                  <div class="ml-8">
                    <div class="flex items-center">
                      <div
                        class="line-clamp-1 text-12 font-500 leading-20"
                        :class="[row.user_delete_type === 1 ? 'text-#C9CDD4' : 'text-#333']"
                      >
                        {{ row.name }}
                      </div>
                      <div
                        v-if="row.member_delete_type === 1"
                        class="ml-4 h-16 w-38 flex flex-shrink-0 items-center justify-center rounded-2 bg-#F5F5F5 text-10 font-600 text-#86909C"
                      >
                        已离组
                      </div>
                    </div>
                    <div
                      v-if="row.member_bind_time"
                      class="text-11 font-400 leading-18 text-#86909C"
                    >
                      {{ row.member_bind_time }}
                    </div>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'tiktok' && userTeamInfo && userTeamInfo.flag"
              label="运营人"
              prop="dy_remark"
              min-width="120"
            >
              <template #default="{ row }">
                <span
                  class="text-12"
                  :class="[row.author_delete_type === 1 ? 'text-#C9CDD4' : '#4E5969']"
                  >{{ row.dy_remark }}</span
                >
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'tiktok'"
              label="粉丝数"
              prop="fans_cnt"
              min-width="100"
            >
              <template #default="{ row }">
                <span
                  class="text-12"
                  :class="[row.author_delete_type === 1 ? 'text-#C9CDD4' : '#4E5969']"
                  >{{ bigNumFormat(row.fans_cnt) }}</span
                >
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'shop'"
              label="商家体验分"
              prop="shop_score"
              min-width="100"
            >
              <template #default="{ row }">
                <span class="text-12 text-#4E5969">{{ row.shop_score }}</span>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'member'"
              label="账号绑定数"
              prop="dy_bind_count"
              min-width="100"
            >
              <template #default="{ row }">
                <span
                  class="text-12"
                  :class="[row.member_delete_type === 1 ? 'text-#C9CDD4' : '#4E5969']"
                  >{{ row.dy_bind_count }}</span
                >
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'member'"
              label="归属小组"
              prop="belong_group"
              min-width="120"
            >
              <template #default="{ row }">
                <span
                  class="text-12"
                  :class="[row.member_delete_type === 1 ? 'text-#C9CDD4' : '#4E5969']"
                  >{{ row.belong_group }}</span
                >
              </template>
            </el-table-column>
            <el-table-column label="总销售额" prop="total_pay_amount" min-width="150" align="right">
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
                <div class="flex flex-col pr-15">
                  <span class="text-12 text-#4E5969">
                    {{ formatNumber(Math.floor(row.total_pay_amount) / 100) }}
                  </span>
                  <span v-if="form.ranking_type === 'tiktok'" class="mt-5 text-12 text-#4E5969"
                    >环比:
                    <span :class="row.total_pay_amount_ratio < 0 ? 'text-#15B9B0' : 'text-#FF6D6D'"
                      >{{ row.total_pay_amount_ratio }}%</span
                    ></span
                  >
                </div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="isShowRealPay"
              label="实付金额"
              prop="pay_goods_amount"
              min-width="120"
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">{{ row.order_cnt }}</div>
              </template>
            </el-table-column>
            <el-table-column
              label="预估佣金"
              prop="estimated_total_commission"
              min-width="120"
              align="right"
            >
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.estimated_total_commission) / 100) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              v-if="form.ranking_type === 'product'"
              label="客单价"
              prop="amount_per_customer"
              min-width="120"
              align="right"
            >
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                  :class="{ active: form.field_name == 'amount_per_customer', asc: form.is_asc }"
                  @click="sortChange('amount_per_customer')"
                >
                  <div>客单价</div>
                  <div class="sort-image" />
                </div>
              </template>
              <template #default="{ row }">
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.amount_per_customer) / 100) }}
                </div>
              </template>
            </el-table-column>

            <el-table-column
              label="有效销售额"
              prop="efc_total_pay_amount"
              min-width="120"
              align="right"
            >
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.efc_total_pay_amount) / 100) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="有效订单数" prop="efc_order_cnt" min-width="100" align="right">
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ row.efc_order_cnt }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              label="有效佣金(扣)"
              prop="efc_estimated_commission"
              min-width="120"
              align="right"
            >
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.efc_estimated_commission) / 100) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              label="有效佣金"
              prop="efc_estimated_total_commission"
              min-width="120"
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.efc_estimated_total_commission) / 100) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="结算佣金" prop="real_commission" min-width="120" align="right">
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
                <span class="pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.real_commission) / 100) }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="退款销售额" prop="refund_amount" min-width="120" align="right">
              <template #header>
                <div
                  class="regular-font sort-item fs12 h-36 flex items-center justify-end font-500"
                  :class="{
                    active: form.field_name == 'refund_total_pay_amount',
                    asc: form.is_asc
                  }"
                  @click="sortChange('refund_total_pay_amount')"
                >
                  <div>退款销售额</div>
                  <div class="sort-image" />
                </div>
              </template>
              <template #default="{ row }">
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.refund_amount) / 100) }}
                </div>
              </template>
            </el-table-column>

            <el-table-column label="退款订单" prop="refund_order_cnt" min-width="100" align="right">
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ row.refund_order_cnt }}
                </div>
              </template>
            </el-table-column>
            <el-table-column
              label="退款佣金"
              prop="refund_commission"
              min-width="120"
              align="right"
            >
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ formatNumber(Math.floor(row.refund_commission) / 100) }}
                </div>
              </template>
            </el-table-column>
            <el-table-column label="退款率" prop="refund_ratio" min-width="100" align="right">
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
                <div class="whitespace-nowrap pr-15 text-12 text-#4E5969">
                  {{ isNaN(row.refund_ratio) ? '-' : row.refund_ratio / 100 + '%' }}
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="team-page-rank-box mb-30 mt24 flex flex-center">
          <el-pagination
            background
            :current-page="form.page"
            :page-size="form.page_size"
            :total="totalCount"
            @current-change="onChangePage"
          />
        </div>
      </div>
    </template>
    <TotalAmountDataInfoDialog ref="totalAmountDataInfoDialogRef" />
  </div>
</template>

<script>
import { ElLoading } from 'element-plus'
import { propEq, find, clone } from 'ramda'
import XLSX from 'xlsx'

import { trackEvent } from '@/common/event'
import { openWindow } from '@/router/index.js'
import {
  teamMatrixProductRanking,
  teamMatrixBoardUserRanking,
  teamMatrixBoardAuthorRanking,
  teamMatrixBoardShopRanking,
  teamMatrixBoardGropuRanking
} from '@/services/modules/xhs/matrix-team.js'
import { useUserStore } from '@/stores/user.js'
import { formatNumber, bigNumFormat } from '@/utils/tools'

const fetchFuncMap = {
  product: teamMatrixProductRanking,
  tiktok: teamMatrixBoardAuthorRanking,
  shop: teamMatrixBoardShopRanking,
  group: teamMatrixBoardGropuRanking,
  member: teamMatrixBoardUserRanking
}

import textOverTips from '@/components/common/text-over-tips.vue'

import { mapState } from 'pinia'

import NoTeamToProduct from './no-team-to-product.vue'
import TotalAmountDataInfoDialog from './total-amount-data-info-dialog.vue'
import { getIsShowRealPay, authorRemarkFormat } from '../team-enum.js'

import dayjs from 'dayjs'

export default {
  components: { textOverTips, NoTeamToProduct, TotalAmountDataInfoDialog },
  props: {
    base: {
      type: Object
    },
    formData: {
      type: Object
    }
  },
  data() {
    return {
      rankList: [
        {
          name: '商品排行',
          type: 'product',
          role: ['team', 'group', 'employee'],
          filterType: ['team', 'group', 'employee', 'tiktok']
        },
        {
          name: '店铺排行',
          type: 'shop',
          role: ['team', 'group', 'employee'],
          filterType: ['team', 'group', 'employee', 'tiktok']
        },
        {
          name: '小红书号排行',
          type: 'tiktok',
          role: ['team', 'group', 'employee'],
          filterType: ['team', 'group', 'employee']
        }
      ],
      tableLoading: false,
      tableData: [],
      form: {
        search: '',
        page: 1,
        page_size: 10,
        start_date: '',
        end_date: '',
        ranking_type: 'product',
        field_name: '',
        date_type: 'today',
        is_asc: false
      },
      totalCount: 0,
      filter_list: [],
      isShowRealPay: getIsShowRealPay()
    }
  },
  computed: {
    ...mapState(useUserStore, ['userTeamInfo']),
    noUserTeamInfo() {
      return !this.userTeamInfo?.flag && ['member', 'group'].includes(this.form.ranking_type)
    },
    rankListRole() {
      const isAdmin = this.userTeamInfo?.if_admin
      const isGroupLeader = this.userTeamInfo?.if_group_leader
      // 判断角色权限，如果是个人默认是创建者的权限
      const userRole =
        isAdmin || !this.userTeamInfo?.flag ? 'team' : isGroupLeader ? 'group' : 'employee'
      const rankingType = this.base.filter_type
      console.log({ rankingType })
      const lastList = this.rankList
        .filter(item => {
          return item.role.includes(userRole)
        })
        .filter(item => {
          return item.filterType.includes(rankingType)
        })
      return lastList
    },
    tableIndexComputed() {
      return index => {
        return (this.form?.page - 1) * this.form?.page_size + index + 1
      }
    },
    inputTitle() {
      const nameMap = {
        product: '搜索商品名称或ID',
        shop: '搜索店铺名称',
        tiktok: '搜索小红书号、ID、UID或者备注',
        member: '搜索成员名称',
        group: '搜索小组名称'
      }
      return nameMap[this.form.ranking_type]
    },
    emptyText() {
      const emptyMap = {
        product: '暂无数据',
        shop: '暂无数据',
        tiktok: '暂无数据',
        member: '该时间段小组无成员或相关成员已退出小组',
        group: '该时间段内无其他小组或小组已被解散'
      }
      const empText = emptyMap[this.form.ranking_type] ?? '暂无数据'
      return empText
    }
  },
  watch: {
    base: {
      deep: true,
      handler(val) {
        const rankingType = this.base.filter_type
        console.log({ rankingType })
        this.form.ranking_type = 'product'
        if (val.author_id) {
          trackEvent('TeamDataBoard', 'Click', 'GoodsTab')
        }
        this.getData(true)
      }
    },
    formData: {
      deep: true,
      handler(val) {
        this.getData(true)
      }
    }
  },
  methods: {
    formatNumber(v) {
      if (isNaN(v)) {
        return '--'
      }
      return formatNumber(v)
    },
    bigNumFormat,
    authorRemarkFormat,
    onChangePage(page) {
      this.form.page = page
      this.getData()
    },
    rankClick(item) {
      this.form.ranking_type = item.type
      this.form.search = ''
      const trackMapName = {
        product: 'GoodsTab',
        tiktok: 'AccountTab',
        member: 'IncomeEmployeeTab',
        shop: 'ShopTab',
        group: 'GroupTab'
      }
      trackEvent('TeamDataBoard', 'Click', trackMapName[item.type])
      this.tableData = []
      this.getData(true)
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
    async getData(isFirstPage = false) {
      this.tableLoading = true
      if (isFirstPage) {
        this.form.page = 1
      }
      try {
        const params = this.getFormData()
        const fetchFunc = fetchFuncMap[this.form.ranking_type]
        const {
          data: { data, errCode }
        } = await fetchFunc(params)
        if (!errCode) {
          if (this.form.ranking_type == 'product') {
            this.tableData = data?.product_list ?? []
          }
          if (this.form.ranking_type == 'tiktok') {
            this.tableData = data?.author_list ?? []
          }
          if (this.form.ranking_type == 'shop') {
            this.tableData = data?.shop_list ?? []
          }
          this.totalCount = data.total_size
        }
      } catch (error) {
        console.log(error)
      } finally {
        this.tableLoading = false
      }
    },
    getFormData() {
      this.filter_list = []
      const { filter_type, id } = this.base

      const params = {
        ...this.form,
        ...this.formData,
        filter_list: []
      }
      // 小组
      if (id && filter_type === 'group') {
        params.filter_list.push({
          field_name: 'group_id',
          field_value: String(id)
        })
      }
      // 用户id
      if (id && filter_type === 'employee') {
        params.filter_list.push({
          field_name: 'user_id',
          field_value: String(id)
        })
        params.filter_list.push({
          field_name: 'group_id',
          field_value: String(this.base.group_id)
        })
      }
      // 小红书号
      if (id && filter_type === 'tiktok') {
        params.filter_list.push({
          field_name: 'author_id',
          field_value: String(id)
        })
      }
      // 搜索处理
      if (this.form.search) {
        if (this.form.ranking_type === 'product') {
          const field_name =
            this.form.search && /^\d{16,}$/.test(this.form.search) ? 'product_id' : 'product_name'
          params.filter_list.push({
            field_name,
            field_value: String(this.form.search)
          })
        }
        if (this.form.ranking_type === 'shop') {
          params.filter_list.push({
            field_name: 'shop_name',
            field_value: String(this.form.search)
          })
        }
        if (['tiktok', 'member', 'group'].includes(this.form.ranking_type)) {
          const searchFieldMap = {
            tiktok: 'search_author',
            member: 'search_user',
            group: 'search_group'
          }
          const searchField = searchFieldMap[this.form.ranking_type]

          params[searchField] = String(this.form.search).trim()
        }
      }
      this.filter_list = clone(params.filter_list)
      if (params.filter_list.length === 0) {
        delete params.filter_list
      }

      delete params.ranking_type
      delete params.date_type
      return params
    },
    // 小红书号头像加载失败使用默认头像
    setDefaultImage(row, field = 'author_avatar') {
      row[field] =
        'https://cdn-images.chanmama.com/douyin/avatar/f17e97698d95dd7af1f09d53277151c4.jpeg?source=https%3A%2F%2Fthirdwx.qlogo.cn%2Fmmopen%2FPiajxSqBRaEJeTn1FfT02gxtuoRBU8icPZibpiaLW01hAeIia6tHbBQ2G5nZ76d1LIicNHPjyl6JLT90z1AcF9ksAvAQ%2F132'
    },
    async exportDate() {
      const params = this.getFormData()
      params.page = 1
      params.page_size = 2000
      this.exportLoading = true
      const loading = ElLoading.service({
        lock: true,
        text: '正在下载中，请不要离开页面',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      const fetchFunc = fetchFuncMap[this.form.ranking_type]
      try {
        const {
          data: { data, errCode, errMsg }
        } = await fetchFunc(params)
        if (errCode === 0) {
          let diyHeader = {}
          let tabName = ''
          const exportData = (data.shop_list || data.product_list || data.author_list).map(row => {
            if (this.form.ranking_type == 'product') {
              tabName = '商品排行'
              diyHeader = {
                商品ID: row.product_id,
                商品名称: row.product_name,
                商品价格: row.product_price / 100,
                商品图片: row.product_img
              }
            }
            if (this.form.ranking_type == 'shop') {
              tabName = '店铺排行'
              diyHeader = {
                店铺名称: row.shop_name,
                店铺体验分: row.shop_score
              }
            }
            if (this.form.ranking_type == 'tiktok') {
              tabName = '小红书号排行'
              diyHeader = {
                小红书号名称: row.author_account,
                粉丝数: row.fans_cnt
              }
            }
            if (this.form.ranking_type == 'member') {
              tabName = '员工排行'
              diyHeader = {
                员工名称: row.name,
                账号绑定数: row.dy_bind_count,
                归属小组: row.belong_group
              }
            }
            if (this.form.ranking_type == 'group') {
              tabName = '小组排行'
              diyHeader = {
                小组信息: row.group_name
              }
            }
            let exportObj = {
              ...diyHeader,
              总销售额: row.total_pay_amount / 100,
              实付金额: row.pay_goods_amount / 100,
              总订单数: row.order_cnt,
              预估佣金: row.estimated_total_commission / 100,
              客单价: this.form.ranking_type == 'product' ? row.amount_per_customer / 100 : '-',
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
            // 小红书号删除客单价
            if (this.form.ranking_type !== 'product') {
              delete exportObj['客单价']
            }
            return exportObj
          })
          const ws = XLSX.utils.json_to_sheet(exportData)
          const wb = XLSX.utils.book_new()
          XLSX.utils.book_append_sheet(wb, ws, 'Sheet1')

          XLSX.writeFile(wb, `${tabName}-${dayjs().format('YYYY-MM-DD HH:mm:ss')}.xlsx`)
        } else {
          this.$message.error('导出失败')
        }
      } catch (e) {
        this.$message.error('导出失败')
      } finally {
        this.exportLoading = false
        loading.close()
      }
    },
    toBoardDetail(detailtype, id, row) {
      if (detailtype === 'staff' && row.member_delete_type === 1) {
        this.$message.warning('该成员已退出小组，无法查看详情')
        return
      }
      if (detailtype === 'account' && row.author_delete_type === 1) {
        this.$message.warning('该账号已删除，无法查看详情')
        return
      }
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
      // 把base的参数也带进去
      const { id: base_id, filter_type: base_filter_type } = this.base
      query.base_id = base_id
      query.base_filter_type = base_filter_type
      // 跳转详情
      const obj = find(propEq('type', this.form.ranking_type), this.rankListRole)
      trackEvent(
        'IncomeAnalysis',
        'Click',
        'GoodsDetail',
        JSON.stringify({
          tab_type: obj?.name,
          id: id
        })
      )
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
@import '@/style/conf';

.search-input {
  :deep(.el-input__wrapper) {
    padding: 0 30px 0 15px;
    background: #f2f3f5;
    border: none;
    box-shadow: none !important;

    .el-range-input {
      background: #f2f3f5;
    }
  }
}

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

    .el-table th {
      padding: 4px 0;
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

<style lang="scss">
.tooltip-width-limit {
  max-width: 280px !important;
  word-break: break-all;
}
</style>
