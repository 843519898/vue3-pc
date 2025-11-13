<template>
  <div class="justify-between items-center flex">
    <!-- 信息 -->
    <div>
      <!-- 商品 -->
      <div v-if="detailtype === 'goods'" class="flex items-stretch">
        <img :src="productInfo.product_img" class="h-82 w-82 rounded-4" alt="" />
        <div class="justify-between flex-col ml-16 flex">
          <div>
            <div class="ellipsis-1 text-16 font-500 leading-24 text-#1D2129 hover:underline">
              {{ productInfo.product_name }}
            </div>
            <div class="items-center mt-4 flex">
              <div class="items-end flex">
                <div class="num-font text-14 leading-20 text-#1D2129">¥</div>
                <div class="num-font text-18 leading-24 text-#1D2129">
                  {{ amountNumSplit(productInfo.product_price) }}
                </div>
              </div>
              <div class="items-end ml-24 mt-4 flex">
                <div class="line-height-1a text-14 text-#86909C">公开佣金</div>
                <div class="items-end flex">
                  <div class="num-font line-height-1a text-18=4 ml-8 text-#4E5969">
                    {{ productInfo.cos_ratio }}
                  </div>
                  <div class="num-font line-height-1a text-14 text-#4E5969">%</div>
                </div>
              </div>
            </div>
          </div>
          <div class="flex">
            <div class="text-12 leading-20 text-#86909C">店铺</div>
            <div class="ml-8 text-12 leading-20 text-#4E5969">{{ productInfo.shop_name }}</div>
          </div>
        </div>
      </div>
      <!-- 商家 -->
      <div v-if="detailtype === 'shop'" class="flex items-center">
        <img
          :src="shopInfo.shop_avatar || defaultAhopAvatar"
          class="h-82 w-82 rounded-full"
          alt=""
        />
        <div class="ml-16">
          <div class="text-16 font-500 leading-24 text-#1D2129 hover:underline">
            {{ shopInfo.shop_name }}
          </div>
          <div class="mt-16 flex">
            <div class="text-12 leading-20 text-#86909C">商家体验分</div>
            <div class="ml-8 text-12 leading-20 text-#4E5969">{{ shopInfo.score }}</div>
            <div class="ml-24 text-12 leading-20 text-#86909C">出单商品数</div>
            <div class="ml-8 text-12 leading-20 text-#4E5969">
              {{ getNumberShow(shopInfo.product_cnt) }}
            </div>
          </div>
        </div>
      </div>
      <!-- 抖音号 -->
      <div v-if="detailtype === 'account'" class="flex items-center">
        <img :src="accountInfo.avatar" class="h-82 w-82 rounded-full" alt="" />
        <div class="ml-16">
          <div class="text-16 font-500 leading-24 text-#1D2129">
            {{ accountInfo.nickname }}
          </div>
          <div class="mt-8 flex">
            <div v-for="(item, index) in tagsList" :key="index" class="tag-bg mr-4 rounded-2 px-4">
              <div class="text-12 leading-18 text-#ff5628">{{ item }}</div>
            </div>
          </div>

          <div class="flex">
            <!--            <div class="text-12 leading-20 text-#86909C">粉丝数</div>-->
            <!--            <div class="ml-8 text-12 leading-20 text-#4E5969">-->
            <!--              {{ getNumberShow(accountInfo.follower_count) }}-->
            <!--            </div>-->
            <!--            <div class="ml-24 text-12 leading-20 text-#86909C">口碑分</div>-->
            <!--            <div class="ml-8 text-12 leading-20 text-#4E5969">-->
            <!--              {{ accountInfo.reputation_score }}-->
            <!--            </div>-->
            <div v-if="isTeamFlag" class="ml-24 text-12 leading-20 text-#86909C">运营人</div>
            <div v-if="isTeamFlag" class="ml-8 text-12 leading-20 text-#4E5969">
              {{ accountInfo.dy_remark }}
            </div>
            <div v-if="accountInfo.account_bind_time" class="ml-24 text-12 leading-20 text-#86909C">
              加入时间
            </div>
            <div v-if="accountInfo.account_bind_time" class="ml-8 text-12 leading-20 text-#4E5969">
              {{ accountInfo.account_bind_time }}
            </div>
          </div>
        </div>
      </div>
      <!-- 员工 -->
      <div v-if="detailtype === 'staff'" class="flex items-center">
        <img
          :src="staffInfo.avatar"
          class="h-82 w-82 cursor-pointer rounded-full"
          alt=""
          @click="toStaffManage"
        />
        <div class="ml-16">
          <div
            class="cursor-pointer text-16 font-500 leading-24 text-#1D2129 hover:underline"
            @click="toStaffManage"
          >
            {{ staffInfo.nick_name }}
          </div>

          <div class="mt-16 flex">
            <div class="text-12 leading-20 text-#86909C">账号绑定数</div>
            <div class="ml-8 text-12 leading-20 text-#4E5969">
              {{ staffInfo.author_bind_count }}
            </div>
            <div v-if="staffInfo.member_bind_time" class="ml-24 text-12 leading-20 text-#86909C">
              加入时间
            </div>
            <div v-if="staffInfo.member_bind_time" class="ml-8 text-12 leading-20 text-#4E5969">
              {{ formattedMemberBindTime }}
            </div>
          </div>
        </div>
      </div>
      <!-- 小组 -->
      <div v-if="detailtype === 'group'" class="flex items-center">
        <img
          src="@cdn?2ef4127ed128"
          class="h-82 w-82 cursor-pointer rounded-full"
          alt=""
          @click="toGroupManege"
        />
        <div class="ml-16">
          <div class="text-16 font-500 leading-24 text-#1D2129">{{ groupInfo.group_name }}</div>
          <div class="mt-8 flex">
            <div class="text-12 leading-20 text-#86909C">成员数</div>
            <div class="ml-8 text-12 leading-20 text-#4E5969">{{ groupInfo.member_cnt }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 数据 -->
    <div class="grid grid-cols-4 w-540 flex-shrink-0 p-16">
      <div>
        <div class="text-#86909C">累计销售额</div>
        <div class="mt-4 text-20 font-500 text-#1D2129">
          {{ getNumberShow(formatPenny(totalInfo.total_pay_amount, false)) }}
        </div>
      </div>
      <div>
        <div class="text-#86909C">累计订单</div>
        <div class="mt-4 text-20 font-500 text-#1D2129">
          {{ getNumberShow(totalInfo.order_cnt) }}
        </div>
      </div>
      <div>
        <div class="text-#86909C">累计预估佣金</div>
        <div class="mt-4 text-20 font-500 text-#1D2129">
          {{ getNumberShow(formatPenny(totalInfo.estimated_total_commission, false)) }}
        </div>
      </div>
      <div>
        <div class="text-#86909C">有效佣金(扣)</div>
        <div class="mt-4 text-20 font-500 text-#1D2129">
          {{ getNumberShow(formatPenny(totalInfo.efc_estimated_commission, false)) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { openWindow } from '@/router/index.js'
import { formatPenny, getNumberShow } from '@/utils/tools'

import { amountNumSplit, ratioFormat, authorRemarkFormat } from '../team-enum'

export default {
  props: {
    detailtype: {
      type: String
    },
    totalInfo: {
      type: Object
    },
    shopInfo: {
      type: Object
    },
    accountInfo: {
      type: Object
    },
    staffInfo: {
      type: Object
    },
    productInfo: {
      type: Object
    },
    groupInfo: {
      type: Object
    }
  },
  data() {
    return {
      defaultAhopAvatar: resolveCDN('@cdn?ef131fa2ded5')
    }
  },
  computed: {
    tagsList() {
      if (this.accountInfo.tags) {
        return this.accountInfo.tags.split(',')
      }
      return []
    },
    formattedMemberBindTime() {
      if (!this.staffInfo.member_bind_time) return ''
      // 移除所有中文字符
      return this.staffInfo.member_bind_time.replace(/[\u4e00-\u9fa5]/g, '')
    }
  },
  methods: {
    amountNumSplit,
    ratioFormat,
    getNumberShow,
    formatPenny,
    authorRemarkFormat,
    toProductDetail() {
      openWindow({
        name: 'goods-detail',
        params: { id: this.productInfo.product_id_str }
      })
    },
    toShopDetail() {
      openWindow({
        name: 'shops-detail',
        params: { shop_id: this.shopInfo.shop_id }
      })
    },
    toAccountDetail() {
      let accroundUrl = `https://www.douyin.com/user/${this.accountInfo.sec_uid}`
      window.open(accroundUrl, '_blank')
    },
    toGroupManege() {
      openWindow({
        name: 'member-manage',
        query: {
          unique_id: this.groupInfo.group_unique_id
        }
      })
    },
    toStaffManage() {
      openWindow({
        name: 'member-manage',
        query: {
          unique_id: this.staffInfo.group_unique_id
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.tag-bg {
  background: #fff6f0;
}
</style>
