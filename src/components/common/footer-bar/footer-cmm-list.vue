<template>
  <div class="product-list">
    <div class="list">
      <div class="title">蝉选</div>
      <div class="item">
        <!--        <router-link :to="{ name: 'about' }" target="_blank">关于我们</router-link>-->
        <a target="_blank" :href="getCxPcUrl() + '/other/about.html'">关于我们</a>
      </div>
      <!-- <div class="item">
        <a target="_blank" href="https://www.chanmofang.com">蝉百货</a>
      </div> -->
      <div class="item">
        <a target="_blank" href="https://gy.chanmama.com/">蝉公益</a>
      </div>
      <div class="item">
        <a target="_blank" :href="yunyingquanUrl">运营圈</a>
      </div>
      <!--      <div class="item">-->
      <!--        <router-link :to="{ name: 'feedback' }" target="_blank">投诉建议</router-link>-->
      <!--      </div>-->
      <div class="item">
        <a target="_blank" href="https://hr.chandashi.com/">加入我们</a>
      </div>
    </div>
  </div>
</template>

<script>
import { getCdsHomeHref } from '@/common/config'
import { getyunyingquanUrl, getCxPcUrl } from '@/utils/tools.js'

export default {
  name: 'CmmServiceList',
  data() {
    return {
      yunyingquanUrl: getyunyingquanUrl()
    }
  },
  methods: { getCdsHomeHref, getCxPcUrl }
}
</script>

<style scoped lang="scss">
.product-list {
  .list {
    margin-right: 70px;

    .title {
      margin-bottom: 12px;
      font-size: 12px;
      font-weight: 600;
      color: #000;
    }

    &.cmm {
      margin-right: 82px;
    }

    .item {
      margin-bottom: 12px;
      font-size: 12px;
      color: #666;

      a {
        font-size: 12px;
        color: #666;
        text-decoration-line: none;
      }

      .icon-war {
        .icon {
          &.active {
            display: none;
          }
        }

        &:hover {
          .icon {
            &.active {
              display: block;
            }

            &.default {
              display: none;
            }
          }
        }
      }

      &:last-child {
        margin-bottom: 0;
      }

      &:hover {
        color: #333;

        a {
          color: #333;
        }
      }
    }
  }
}
</style>
