<template>
  <div class="goods-img-box w-270 overflow-hidden pb-10">
    <div class="cover-img-box">
      <div class="relative h-262 w-262 overflow-hidden rounded-12 bg-#f7f9fa">
        <el-image v-if="activeUrl" class="h-full w-full" :src="activeUrl" />
        <!--        <div-->
        <!--          v-if="dataSku.total_stock_num == 0"-->
        <!--          class="absolute left-0 top-0 z-10 h-full w-full"-->
        <!--          style="background-color: rgb(0 0 0 / 20%)"-->
        <!--        >-->
        <!--          <div class="absolute bottom-0 right-0 h-83 w-94">-->
        <!--            <img class="w-full" src="@cdn?bef10034114e" lazy fit="cover" />-->
        <!--          </div>-->
        <!--        </div>-->
      </div>
    </div>
    <div class="img-list flex pl-2">
      <div
        v-for="(url, i) in dataList"
        :key="i"
        class="img-item mr-10 flex cursor-pointer"
        :class="i == activeI ? 'active' : 'def'"
        @mouseenter="handleChangeImg(url, i)"
      >
        <el-image class="img" :src="url" />
      </div>
    </div>
  </div>
</template>

<script>
import { take } from 'ramda'

export default {
  props: {
    dataInfo: {
      type: Object,
      default: () => {
        return {}
      }
    },
    dataSku: {
      type: Object,
      default: () => {
        return {
          total_stock_num: -1
        }
      }
    }
  },
  data() {
    return {
      activeUrl: '',
      activeI: 0
    }
  },
  computed: {
    dataList() {
      if ((this?.dataInfo?.images?.length ?? 0) === 0) {
        return [this.dataInfo?.cover]
      }
      return this.dataInfo?.images ?? take(4)([this.dataInfo.cover])
    },
    stockTotalNum() {
      return this.dataSku?.total_stock_num ? this.dataSku.total_stock_num : 0
    }
  },
  watch: {
    dataInfo: {
      handler(v) {
        if (!v?.cover) return
        if ((this.dataInfo?.images?.length ?? 0) === 0) {
          this.activeUrl = this.dataInfo.cover
        } else {
          this.activeUrl = this.dataInfo.images?.[0]
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    handleChangeImg(url, i) {
      this.activeUrl = url
      this.activeI = i
    }
  }
}
</script>

<style lang="scss" scoped>
.goods-img-box {
  .img-list {
    margin-top: 20px;

    .img-item {
      position: relative;

      &.active::before {
        position: absolute;
        top: -2px;
        left: -2px;
        display: block;
        width: 58px;
        height: 58px;
        background-color: #ff5628;
        border: 2px solid #ff5628;
        border-radius: 8px;
        content: '';
      }

      &.def::before {
        position: absolute;
        top: -1px;
        left: -1px;
        display: block;
        width: 58px;
        height: 58px;
        background-color: #f1f1f1;
        border: 1px solid #f1f1f1;
        border-radius: 8px;
        content: '';
      }

      .img {
        width: 58px;
        height: 58px;
        background: #fdfdfd;
        border-radius: 8px;
      }
    }
  }
}
</style>
