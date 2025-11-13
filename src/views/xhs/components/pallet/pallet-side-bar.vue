<script lang="jsx">
import { clone, equals, find, ifElse, is, map, pick, prop, hasPath } from 'ramda'

import { isElementInViewport } from '@/utils/tools'

export default {
  name: 'PalletSideBar',
  data() {
    return {
      // 关注菜单
      favorMenu: [
        {
          name: '盯对标',
          match: ['talent-subscription']
        },
        {
          name: '我的收藏',
          match: ['pallet-favor']
        },
        {
          name: '商品监控',
          match: ['product-abnormal']
        },
        {
          name: '直播备份',
          match: ['pallet-plan']
        }
      ],
      // 带货菜单
      carryMenu: [
        {
          name: '橱窗管理',
          match: ['my-pallet']
        },
        {
          name: '样品管理',
          match: ['pallet-sample']
        }
      ],
      // 分析菜单
      analysisMenu: [{ name: '收益看板', match: ['xhsManageEarnings'], isNew: false }],
      // 团队菜单
      teamMenu: [
        {
          name: '小红书号管理',
          match: ['xhsAuth']
        }
      ],
      // 钱包菜单
      walletMenu: [
        {
          name: '收益流水',
          match: ['distribution-income-flowing-water']
        },
        {
          name: '我的钱包',
          match: ['distribution-wallet']
        },
        {
          name: '提现明细',
          match: ['distribution-withdrawal-details']
        }
      ],
      // 抖客菜单
      doukeMenu: [
        {
          name: '抖客订单',
          match: ['distribution-order-details']
        },
        {
          name: '抖客授权',
          match: ['douke-accredit'],
          role: ['douke_empower']
        },
        {
          name: '推广位',
          match: ['douke-promotion'],
          role: ['douke_empower']
        }
      ],
      // 大菜单数组
      menuList: [
        {
          name: '分析',
          icon: resolveCDN('@cdn?4232540bf8bb'),
          childernName: 'analysisMenu'
        },
        {
          name: '团队',
          icon: resolveCDN('@cdn?facda11da64f'),
          childernName: 'teamMenu'
        }
      ]
    }
  },
  computed: {
    isShowDoukeCircle() {
      const menuNameList = this.doukeMenu.map(item => {
        return item.match[0]
      })
      return menuNameList.includes(this.$route.name)
    }
  },
  mounted() {
    this.scrollToMenu()
  },
  methods: {
    scrollToMenu() {
      this.$nextTick(() => {
        let viewBox = document.querySelector('.active-menu-silder')
        if (!viewBox) return
        if (isElementInViewport(viewBox)) return false
        viewBox?.scrollIntoView({ behavior: 'smooth' })
      })
    },
    onClick(item) {
      let first = prop(0, item?.match)
      const subFirst = this[item?.childernName] ?? ''
      if (!first && subFirst) {
        first = subFirst[0]?.match[0]
      }
      if (!first && !subFirst) {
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
        return 'active-menu-silder'
      } else {
        return ''
      }
    },
    titleIconStyle(url) {
      return url ? `background-image:url(${url})` : ''
    },
    isCursorMenu(item) {
      return item?.match ? 'cursor-pointer' : ''
    },
    renderTitles() {
      return map(v => this.renderTitle(v), this.menuList)
    },
    renderTitle(item) {
      return (
        <div class="block-item">
          <div
            onClick={() => this.onClick(item)}
            class={[
              'h-44 flex flex-1 items-center rounded-4 title-box bg-no-repeat',
              this.isActive(item),
              this.isCursorMenu(item)
            ]}
            style={this.titleIconStyle(item.icon)}
          >
            {item.name}
            {item.isNew && <img src={resolveCDN('@cdn?44006effc0c3')} class="ml-4 h-15 w-42" />}
          </div>
          {item.childernName && this.permissionsMenu(item.childernName)}
        </div>
      )
    },
    permissionsMenu(chilName) {
      if (!chilName) return
      let list = clone(this[chilName])
      return <div>{this.renderItems(list)}</div>
    },
    renderItem(item, color) {
      return (
        <div
          onClick={() => this.onClick(item)}
          class={['item-box hover:bg-#F7F8FA pt-11 pb-11', color, this.isActive(item)]}
        >
          <div class="flex items-center">
            {item?.name}
            {item.isNew && <img src={resolveCDN('@cdn?44006effc0c3')} class="ml-4 h-15 w-42" />}
          </div>
        </div>
      )
    },
    renderItems(list, color = 'c333') {
      return map(v => this.renderItem(v, color), list)
    }
  },
  render() {
    return (
      <div
        ref="sideBar"
        class="ui-no-placeholder-scrollbar common-side-bar-block sticky top-86 mr-16 w-218 flex-shrink-0 pl-8 pr-8"
      >
        {this.renderTitles()}
      </div>
    )
  }
}
</script>

<style lang="scss" scoped>
@import '../../../../style/conf';

.common-side-bar-block {
  width: 218px;
  height: calc(100vh - 102px);
  padding-top: 12px;
  padding-bottom: 12px;
  overflow-y: auto;
  background: #fff;
  border-radius: 12px;

  .block-item {
    margin-top: 4px;
    //padding-bottom: 15px;
    border-bottom: 1px solid #f5f5f5;

    &:first-child {
      padding-top: 0;
      margin-top: 0;
    }

    &:last-child {
      border-bottom: 0 none;
    }

    .title-box {
      padding-left: 40px;
      font-size: 14px;
      font-weight: 600;
      color: #333;
      cursor: pointer;
      background-position: 14px 14px;
      background-size: auto 16px;

      &:hover {
        background-color: #f7f8fa;
      }
    }

    .item-box {
      padding-left: 40px;
      margin: 4px 0;
      font-size: 14px;
      cursor: pointer;
    }

    .active-menu-silder {
      color: $primary-color;
      background-color: #f7f8fa;
    }
  }
}
</style>
