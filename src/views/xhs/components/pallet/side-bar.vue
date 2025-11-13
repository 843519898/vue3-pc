<script lang="jsx">
import { equals, find, ifElse, is, map, pick, prop } from 'ramda'
export default {
  name: 'CommonSideBar',
  data() {
    return {
      isBlock: ''
    }
  },
  computed: {},
  mounted() {},
  methods: {
    onClick(item) {
      this.isBlock = this.$route.name
      const first = prop(0, item?.match)
      if (!first) {
        return
      }
      this.$router.push(is(Object, first) ? first : { name: first }).catch(console.log)
    },

    isActive(item) {
      const match = item?.match
      if (!match) {
        return ''
      }

      let current = pick(['name', 'params'], this.$route)
      if (this.$route.query.menuItem) {
        current = {
          name: this.$route.query.menuItem
        }
      }
      const rt = find(ifElse(is(Object), equals(current), equals(current?.name)), match)

      if (rt) {
        return 'active'
      } else {
        return ''
      }
    },

    renderItem(item, color) {
      return (
        <div onClick={() => this.onClick(item)} class={['item-box', color, this.isActive(item)]}>
          {item?.name}
        </div>
      )
    },
    renderItems(list, color = 'c333') {
      return map(item => this.renderItem(item, color), list)
    },

    renderAuthorBlock() {
      const item = { match: ['my-author'] }
      return (
        <div class="block-item cursor-pointer pb15" onClick={() => this.onClick(item)}>
          <div class="link-hover ico-4 pt">我的抖音号</div>
        </div>
      )
    },

    renderFavoriteBlock() {
      const item = { match: ['collection-goods'] }
      return (
        <div class="block-item">
          <div class="ico-3 pt" onClick={() => this.onClick(item)}>
            我的收藏
          </div>
          {this.renderItems([{ name: '商品收藏', match: ['collection-goods'] }])}
        </div>
      )
    },

    renderShowcaseBlock() {
      const item = { match: ['dou-showcase-management'] }
      return (
        <div class="block-item">
          <div class="link-hover ico-9 cursor-pointer pt" onClick={() => this.onClick(item)}>
            橱窗管理
          </div>
          {this.renderItems([
            { name: '橱窗记录', match: ['dou-showcase'] },
            { name: '橱窗管理', match: ['dou-showcase-management'] }
          ])}
        </div>
      )
    },

    renderTakeSampleBlock() {
      const item = { match: ['takeSample-mine-sample'] }
      return (
        <div class="block-item">
          <div class="link-hover ico-8 cursor-pointer pt" onClick={() => this.onClick(item)}>
            我的样品
          </div>
          {this.renderItems([
            { name: '免费领样', match: ['takeSample-mine-sample'] },
            { name: '成本购样', match: ['takeSample-mine-buy'] }
          ])}
        </div>
      )
    },

    renderOrderBlock() {
      const item = { match: ['dou-order'] }
      return (
        <div class="block-item">
          <div class="ico-9 link-hover cursor-pointer pt" onClick={() => this.onClick(item)}>
            带货助手
          </div>
          {this.renderItems([
            { name: '订单统计', match: ['dou-order'] }
            // { name: '商品排行', match: ['dou-goods-ranking'] }
            // { name: '商品统计', match: ['dou-goods-summary'] }
          ])}
        </div>
      )
    },

    renderProductShareBlock() {
      const item = { match: ['distribution-wallet'] }
      return (
        <div class="block-item">
          <div class="link-hover ico-10 cursor-pointer pt" onClick={() => this.onClick(item)}>
            商品分销
          </div>
          {this.renderItems([
            { name: '用户钱包', match: ['distribution-wallet'] },
            { name: '订单明细', match: ['distribution-order-details'] },
            { name: '提现明细', match: ['distribution-withdrawal-details'] },
            { name: '收益流水', match: ['distribution-income-flowing-water'] }
            // { name: '商品统计', match: ['dou-goods-summary'] }
          ])}
        </div>
      )
    }
  },
  render() {
    return (
      <div ref="sideBar" class="common-side-bar-block">
        {this.renderAuthorBlock()}
        {this.renderFavoriteBlock()}
        {this.renderProductShareBlock()}
      </div>
    )
  }
}
</script>

<style lang="scss" scoped>
@import '../../../style/conf';

.common-side-bar-block {
  width: 218px;
  height: 100%;
  padding-top: 15px;
  padding-left: 15px;
  overflow-y: auto;
  background: #fff;

  .sub-block-item {
    padding: 0 20px 0 0;
    margin-bottom: 15px;
    font-size: 14px;
    color: #333;
    cursor: pointer;

    img {
      display: block;
      width: 10px;
      height: 7px;
    }

    .sub-item {
      display: none;
    }

    &.open {
      .svg-icon {
        transform: rotate(-180deg);
      }

      .sub-item {
        display: block;
      }
    }
  }

  .block-item {
    padding-top: 15px;
    //padding-bottom: 15px;
    border-bottom: 1px solid #f5f5f5;

    &:last-child {
      border-bottom: 0 none;
    }

    .pt {
      //line-height: 30px;
      //height: 30px;
      padding-left: 35px;
      font-size: 15px;
      font-weight: 600;
      color: #333;
    }

    .has-news {
      position: absolute;
      top: 6px;
      right: -8px;
      width: 6px;
      height: 6px;
      background-color: #ff5f5f;
      border-radius: 6px;
    }

    .invoice-icon {
      position: absolute;
      top: 0;
      right: -55px;
      display: block;
      width: 45px;
      height: 18px;
      //background: url('../../assets/side-bar/invoice.png') 0 0 no-repeat;
      background-size: 100% 100%;
    }

    .active {
      color: $primary-color;
    }
  }

  .item-box {
    padding-left: 35px;
    //line-height: 30px;
    //height: 30px;
    margin: 15px 0;
    font-size: 14px;
    cursor: pointer;

    &:hover {
      color: $primary-color;
    }
  }

  .active {
    color: $primary-color;
  }

  .ico-1 {
    background: url('../../assets/side-bar/1.png') no-repeat;
    background-position: 10px center;
    background-size: auto 15px;
  }

  .ico-2 {
    background: url('../../assets/side-bar/2.png') no-repeat;
    background-position: 10px center;
    background-size: auto 15px;
  }

  .ico-3 {
    cursor: pointer;
    background: url('../../assets/side-bar/3.png') no-repeat;
    background-position: 10px center;
    background-size: auto 15px;

    &:hover {
      color: $primary-color;
    }
  }

  .ico-4 {
    background: url('../../assets/side-bar/4.png') no-repeat;
    background-position: 10px center;
    background-size: auto 15px;
  }

  .ico-8 {
    background: url('../../assets/side-bar/8.png') no-repeat;
    background-position: 10px center;
    background-size: auto 15px;
  }

  .ico-9 {
    background: url('../../assets/side-bar/9.png') no-repeat;
    background-position: 10px center;
    background-size: auto 15px;
  }

  .ico-10 {
    background: url('../../assets/side-bar/10.png') no-repeat;
    background-position: 10px center;
    background-size: auto 15px;
  }
}
</style>
