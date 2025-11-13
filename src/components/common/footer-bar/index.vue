<template>
  <footer class="items-center justify-center home-footer-war flex">
    <div class="home-footer-box pt-60 ma">
      <div class="items-end flex">
        <img src="@cdn?3b97028e8f8e" width="93px" height="37px" alt="" />
        <div class="text-12 font-400 text-#333 ml16">达人选品服务平台</div>
      </div>
      <div class="justify-content-space-between footer-main flex pb-60 pt-60">
        <div class="flex">
          <NumberTools />
          <ServerList />
          <CmmServiceList />
          <FooterContectList />
        </div>
        <div class="flex">
          <div class="text-align-center qrcode-box ml-100 mr-55">
            <div class="items-center justify-center img-box mb-10 flex">
              <img class="qr-code-img" src="@cdn?723ec7dcecd0" alt="" />
            </div>
            <p class="c999 mt10">达人合作</p>
          </div>
          <div class="qrcode-box text-align-center qrcode-box1">
            <div class="img-box mb-10 flex-center">
              <img class="qr-code-img" src="@cdn?3b95b2770c2c" alt="" />
            </div>
            <p class="c999 mt10">商家合作</p>
          </div>
        </div>
      </div>
      <!-- 备案 -->
      <div class="items-center justify-between text-#999 flex pb-30 pt-25">
        <div class="items-center flex">
          <a
            class="items-center text-12 text-#999 flex"
            target="_blank"
            rel="nofollow"
            href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=35020302036150"
            style="text-decoration: none"
          >
            <img class="mr5" src="@cdn?d0289dc0a46f" width="15" height="15" />
            <span>闽公网安备 35020302036150号</span>
          </a>
          <a
            target="_blank"
            href="https://beian.miit.gov.cn"
            class="text-decoration-none ml-5 cursor-pointer"
            style="font-size: 12px; color: #999"
            >闽ICP备2021008123号-13</a
          >
          <span class="text-12 ml-6">&#169; 2023</span>
          <router-link
            :to="{ name: 'Home' }"
            class="text-decoration-none cursor-pointer"
            style="font-size: 12px; color: #999"
          >
            蝉客
          </router-link>
          <span class="text-12">，厦门蝉客网络科技有限公司，All Rights Reserved. </span>
        </div>
        <div class="text-12">数据通过公开渠道获取，仅进行统计分析</div>
      </div>
    </div>
  </footer>
</template>

<script>
import { path } from 'ramda'

import FooterContectList from '@/components/common/footer-bar/comm-footer-contact.vue'
import CmmServiceList from '@/components/common/footer-bar/footer-cmm-list.vue'
import { getCMMAddress } from '@/utils/tools.js'

import NumberTools from '../../../../cmm-common-lib/common-layout/footer-link-section/product-list.vue'
import ServerList from '../../../../cmm-common-lib/common-layout/footer-link-section/server-list.vue'

export default {
  name: 'FooterBar',
  components: {
    NumberTools,
    ServerList,
    CmmServiceList,
    FooterContectList
  },
  data() {
    return {
      isShow: false,
      bloggerPhone: '130 5596 8873',
      bloggerCode: true,
      isHome: false,
      friendLinkList: [
        { name: '抖音数据分析平台', url: 'https://www.chanmama.com/douyin' },
        {
          name: '抖音选品库',
          url: 'https://jx.chanmama.com/library?search=&category=%E5%85%A8%E9%83%A8&second_category=&cos_ratio=&volume=&pv_count=&activity_price=&author_count=&is_free_sample=0&most_aweme_volume=0&most_live_volume=0&shareable=0&has_live=0&has_video=0&reload=1'
        },
        { name: '查商品高佣', url: 'https://jx.chanmama.com/commission' },
        { name: '蝉选销量榜', url: 'https://jx.chanmama.com/hotList/sales-rank' },
        { name: '1234啦导航', url: 'http://www.1234la.com' },
        { name: '万有导航', url: 'https://wanyouw.com' }
      ]
    }
  },
  mounted() {
    this.isHome = this.$route.name === 'Home'
  },
  methods: {
    getCMMAddress,
    path
  }
}
</script>

<style scoped lang="scss">
.top-border {
  border-top: 1px solid #dfe0e3;
}

.home-footer-war {
  position: relative;
  z-index: 8;
  min-width: 1200px;
  font-size: 14px;
  color: #fff;
  background: #f5f5f7;

  .home-footer-box {
    width: 1200px;
  }

  .footer-main {
    border-bottom: 1px solid #dfe0e3;
  }

  .qrcode-box {
    text-align: center;

    .img-box {
      width: 100px;
      height: 100px;
      margin: 0 auto 10px;
      background: #fff;
      border-radius: 6px;
    }

    .qr-code-img {
      display: block;
      width: 100px;
      height: 100px;
      background: #fff;
      border-radius: 4px;
    }

    p {
      margin: 15px 0 0;
      font-size: 12px;
      color: #999;
    }

    &.qrcode-box1 {
      img {
        padding: 2px;
      }
    }
  }
}
</style>
