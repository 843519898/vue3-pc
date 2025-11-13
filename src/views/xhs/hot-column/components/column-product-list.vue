<template>
  <div :id="'columnlist' + item.banner.id" class="item-list">
    <router-link
      v-for="(good, indexGoods) in item.product_list"
      :key="indexGoods"
      class="decoration-none item flex cursor-pointer"
      target="_blank"
      :to="{
        name: 'xhsGoodsDetail',
        params: { id: good.product_id },
        query: {
          sourcePosition
        }
      }"
      @click.prevent="onClickItem(good, item, indexGoods)"
    >
      <el-image :src="good.cover" class="item-img" fit="cover" />
      <div class="justify-between flex-col flex flex-1 pl10">
        <div>
          <div class="ellipsis-1 text-#333 font-600 text-14">{{ good.title }}</div>
          <div class="mt4 text-12 text-#999">到手价：¥{{ formatPenny(good.activity_price) }}</div>
        </div>
        <div class="justify-between items-center flex">
          <div>
            <span class="text-12 text-#999 mr3">赚</span
            ><span class="font-bold mcds-regular text-12 text-#ff0037">¥</span
            ><span class="mcds-demibold text-18 text-#ff0037">{{ formatPenny(good.activity_cos_fee) }}</span>
          </div>
          <div class="mcds-demibold item-cos text-12 text-#ff0037">高佣:{{ good.activity_cos_ratio }}%</div>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script>
import { formatPenny } from '@/utils/tools'
export default {
  props: {
    item: {
      type: Object,
      default: () => {
        return {
          product_list: () => [],
          banner: () => {}
        }
      }
    },
    sourcePosition: {
      type: [String, Number],
      default: 0
    }
  },
  data() {
    return {
      interObs: null
    }
  },
  mounted() {
    this.exposureCard()
  },
  methods: {
    formatPenny,
    onClickItem(good, item, indexGoods) {
      this.$emit('onClickItem', good, item, indexGoods)
    },
    exposureCard() {
      const aboBox = document.querySelector(`#columnlist${this.item.banner.id}`)
      let options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.7
      }
      this.interObs = new IntersectionObserver((enteries, observer) => {
        enteries.forEach(entry => {
          if (entry.isIntersecting) {
            this.$emit('exposureList', this.item)
            this.interObs.disconnect()
          }
        })
      }, options)
      this.interObs.observe(aboBox)
    }
  }
}
</script>

<style lang="scss" scoped>
.item-list {
  transform: translateY(-20px);

  .item {
    padding: 10px;
    margin: 0 10px 10px;
    overflow: hidden;
    background: #f9f9f9;
    border-radius: 8px;
    box-shadow: 0 5px 20px 0 rgb(0 0 0 / 10%);

    .item-img {
      width: 90px;
      height: 90px;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .item-cos {
      padding: 3px;
      background: #ffeee9;
      border-radius: 4px;
    }
  }
}

.item-list {
  transform: translateY(-20px);

  .item {
    padding: 10px;
    margin: 0 10px 10px;
    overflow: hidden;
    background: #f9f9f9;
    border-radius: 8px;
    box-shadow: 0 5px 20px 0 rgb(0 0 0 / 10%);

    .item-img {
      width: 90px;
      height: 90px;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .item-cos {
      padding: 3px;
      background: #ffeee9;
      border-radius: 4px;
    }
  }
}
</style>
