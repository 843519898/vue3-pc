<template>
  <div class="product-specifications-dialog-block">
    <el-dialog v-model="dialogVisible" width="526px">
      <div class="min-h-500">
        <div class="items-center border-b-1 border-b-solid border-b-#F5F5F5 mb-20 flex pb-20">
          <el-image class="goods-img mr-15" :src="dataInfo.cover" />
          <div class="justify-between flex-col h-72 flex">
            <div class="ellipsis-2 fs14 c333" style="height: 42px">
              {{ dataInfo.title }}
            </div>
            <div v-if="currentPrice || currentStockNum" class="pt5">
              <span v-if="currentPrice">
                <span class="text-14 text-#ff0037 mr-2 mcds-demibold">¥</span>
                <span class="mcds-demibold text-16 text-#ff0037">{{
                  formatPrice(currentPrice)
                }}</span>
              </span>
              <span v-if="currentStockNum" class="ml-16 text-12"
                >库存 {{ getNumberShow(currentStockNum) }}</span
              >
            </div>
          </div>
        </div>
        <div>
          <div v-if="dataSku.show_hand_update !== 1" class="flex flex-col">
            <div v-for="(ProductItem, n) in skuSpecs" :key="n" class="product-delcom">
              <p>{{ ProductItem.name }}</p>
              <ul class="clearfix product-footerlist">
                <li
                  v-for="(oItem, index) in ProductItem.spec_items"
                  :key="index"
                  class="cursor-pointer"
                  :class="[
                    oItem.isShow ? '' : 'noneActive',
                    subIndex[n] == index ? 'productActive' : ''
                  ]"
                  @click="specificationBtn(oItem.id, n, $event, index)"
                >
                  {{ oItem.name }}
                </li>
              </ul>
            </div>
          </div>
          <div v-else class="flex-col items-center justify-center flex">
            <img src="@cdn?6076f56cf21b" class="h-99 w-99" alt="" />
            <div class="mt-16 text-12 font-400 leading-22 text-#999">未获取商品规格信息</div>
            <el-button
              type="primary"
              size="mini"
              class="mt-16 rounded-8"
              @click="toUpdateProductInfo"
            >
              手动更新数据
            </el-button>
            <div class="h-30 w-full" />
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { formatPrice, getNumberShow } from '@/utils/tools'

export default {
  name: 'ProductSpecificationsDialog',
  props: {
    dataSku: {
      type: Object,
      default: () => {
        return {}
      }
    },
    dataInfo: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      loading: {
        getCode: false
      },
      error: {
        getCode: false
      },
      dialogVisible: false,
      src: '',
      skuSpecs: [],
      selectArr: [], // 存放被选中的值
      shopItemInfo: {},
      subIndex: [],
      currentPrice: 0,
      currentStockNum: 0
    }
  },
  computed: {
    // dsrList () {
    //   if (!this.dataSku.specs) {
    //     return 0
    //   }
    //   return this.selectArr
    //   const skuId = this.skuSpecs.map(item => item.spec_items[item.index]).map(item => item.id).join('_')
    //   return (this.dataSku?.skus[skuId]?.price ?? 0) / 100
    // }
  },
  watch: {
    dataSku(newVal, oldVal) {
      console.log(newVal, 'newVal')
      const list = JSON.parse(JSON.stringify(newVal))
      //list |> map(item => { item.index = 0 })
      this.skuSpecs = list.specs ?? []
      this.shopItemInfo = list.skus ?? {}

      this.checkItem()
      this.reset() //初始化默认值
      this.checkItem()
    }
  },
  methods: {
    formatPrice,
    getNumberShow,
    toUpdateProductInfo() {
      this.$emit('toUpdateProductInfo')
    },
    open() {
      this.dialogVisible = true
      console.log(this.dialogVisible, 'this.dialogVisible')
    },
    close() {
      this.dialogVisible = false
    },
    reset() {
      if (this.subIndex.length > 0) return
      this.skuSpecs.forEach((i, index) => {
        // eslint-disable-next-line array-callback-return
        i.spec_items.some((t, index1) => {
          for (const key in this.shopItemInfo) {
            if (t.id === key.split(';')[index]) {
              this.subIndex[index] = index1
              this.selectArr[index] = t.id
              return true
            }
          }
        })
      })
    },
    specificationBtn(item, n, event, index) {
      if (this.selectArr[n] !== item) {
        this.selectArr[n] = item
        this.subIndex[n] = index
      } else {
        this.selectArr[n] = ''
        this.subIndex[n] = -1 // 去掉选中的颜色
      }
      this.checkItem()
      this.$emit('clickItem', n, index)
    },
    checkItem() {
      const self = this
      const option = self.skuSpecs
      const result = [] // 定义数组存储被选中的值
      for (const i in option) {
        result[i] = self.selectArr[i] ? self.selectArr[i] : ''
      }
      for (const i in option) {
        const last = result[i] // 把选中的值存放到字符串last去
        for (const k in option[i].spec_items) {
          result[i] = option[i].spec_items[k].id // 赋值，存在直接覆盖，不存在往里面添加id
          option[i].spec_items[k].isShow = self.isMay(result) // 在数据里面添加字段isShow来判断是否可以选择
        }
        result[i] = last // 还原，目的是记录点下去那个值，避免下一次执行循环时避免被覆盖
      }

      self.isMoney(result)
      self.$forceUpdate() // 重绘
    },
    isMay(result) {
      for (const i in result) {
        if (result[i] === '') {
          return true // 如果数组里有为空的值，那直接返回true
        }
      }
      if (this.shopItemInfo[result.join(';')]) {
        return true
      } else {
        return false
      }
    },
    isMoney(result) {
      for (const i in result) {
        if (result[i] === '') {
          this.currentPrice = this.dataInfo.activity_price / 1
          return // 如果数组里有为空的值直接返回
        }
      }
      if (result.length > 0) {
        this.currentPrice = (this.shopItemInfo[result.join(';')].price ?? 0) / 1
      } else {
        this.currentPrice = this.dataInfo.activity_price / 1
        return // 如果数组里有为空的值直接返回
      }
      this.currentPrice = (this.shopItemInfo[result.join(';')].price ?? 0) / 1
      this.currentStockNum = this.shopItemInfo[result.join(';')]?.stock_num ?? 0
    }
  }
}
</script>

<style lang="scss" scoped>
@use '@/style/conf';

.product-specifications-dialog-block {
  &::v-deep {
    .el-dialog {
      border-radius: 20px;
    }

    .el-dialog__body {
      padding-top: 12px;
    }
  }

  .cff0037 {
    color: #ff0037;
  }

  .goods-img {
    height: 72px;
    max-width: 72px;
    min-width: 72px;
    border-radius: 8px;
  }

  .dsr-radio-box {
    &::v-deep {
      .el-range-editor--small.el-input__inner {
        // width: 237px;
        height: 32px;
        line-height: 32px;
      }

      .el-date-editor .el-range-separator {
        width: 10%;
      }

      .el-range-editor.el-input__inner {
        padding-right: 3px !important;
      }

      .el-range-editor--small .el-range-input {
        font-size: 12px;
        color: #999;
      }

      .el-range-editor--small .el-range__icon,
      .el-range-editor--small .el-range__close-icon,
      .el-range-editor--small .el-range-separator {
        line-height: 20px;
      }

      .el-radio-group {
        display: flex;
        flex-direction: column;

        .el-radio-button {
          margin-bottom: 15px;
          // margin: 0 5px;
          &:first-child {
            margin-left: 0;
          }
        }

        .el-radio-button:focus:not(.is-focus, :active, .is-disabled) {
          box-shadow: none;
        }

        .el-radio-button__inner {
          //width: 237px;
          height: 32px;
          padding: 0 15px;
          line-height: 32px;
          border: 1px solid #e8ebf1;
          border-radius: 4px;

          &:hover {
            color: conf.$primary-color;
            border: 1px solid #ff5628;
          }
        }

        .el-radio-button__orig-radio:checked + .el-radio-button__inner {
          color: conf.$primary-color;
          background-color: #fff;
          border-color: conf.$primary-color;
          box-shadow: -1px 0 0 0 conf.$primary-color;
        }
      }

      .hide {
        display: none;
      }
    }

    .radio-title {
      width: 100%;
      height: 35px;
      margin-bottom: 15px;
      border-bottom: 1px solid #f5f5f5;
    }
  }

  .el-button--info {
    width: 110px;
    height: 40px;
    padding: 0;
    font-size: 15px;
    background: #ff5628;
    border: none;
    border-radius: 4px;
  }
}

ul,
li {
  list-style: none;
}

.product-delcom {
  font-size: 13px;

  p {
    margin-top: 15px;
  }
}

.product-footerlist {
  border-radius: 4px;
}

.product-footerlist li {
  float: left;
  padding: 5px 20px;
  margin: 15px 15px 0 0;
  color: #333;
  text-align: center;
  border: 1px solid #e8ebf1;
  border-radius: 4px;
}

.product-footerlist li.productActive {
  color: #ff5628;
  border: 1px solid #ff5628;
  border-radius: 4px;
}

.product-footerlist li.noneActive {
  color: #000;
  pointer-events: none;
  background-color: #ccc;
  opacity: 0.4;
}
</style>
