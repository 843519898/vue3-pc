<template>
  <el-popover
    ref="popover"
    :visible="popoverVisible"
    placement="bottom-start"
    :width="popoverWidth"
    popper-class="matrix-user-select"
    @hide="checkHide"
  >
    <template #default>
      <div class="relative max-h-520 overflow-y-auto">
        <div class="relative">
          <div
            class="justify-between items-center h-full flex cursor-pointer select-none p-8 hover:bg-[#F2F3F5]"
            @click="teamClick"
          >
            <div class="items-center flex">
              <div class="h-24 w-24 bg-[url(@cdn?30250b884f7a)] bg-cover duration-300" />
              <div class="ml-8 flex">
                <div class="line-clamp-1 max-w-180 text-14 font-500 text-#111">
                  {{ teamInfo.name }}
                </div>
                <div class="text-14 font-500 text-#111">（{{ teamNum }}）</div>
              </div>
            </div>
            <div
              class="mr-16 h-16 w-16 bg-cover"
              :class="{ 'bg-[url(@cdn?fffbfce88aaf)]': base.filter_type == 'team' }"
            />
          </div>
          <!-- 加入搜索框搜索 -->
          <div class="px-16 py-8">
            <div class="search-input-account relative">
              <el-input v-model="search" size="small" placeholder="输入昵称或备注" class="w-full" />
              <img
                src="@cdn?59e1390be8fe"
                class="absolute right-12 top-1/2 h-14 w-14 -translate-y-1/2"
                alt=""
              />
            </div>
          </div>
        </div>
        <div class="max-h-9999 overflow-hidden bg-#FAFAFA px-8 pb-8 duration-300">
          <user-node
            v-for="(item, index) in authorList"
            :key="index"
            :item="item"
            :item-index="index"
            :base="base"
            :default-unfold="search ? true : false"
            @node-click="nodeClick"
          />
          <div
            v-if="authorList.length === 0"
            class="pb-8 pt-16 text-center text-14 font-400 text-#999"
          >
            暂无数据～
          </div>
        </div>
      </div>
    </template>
    <template #reference>
      <div
        ref="referenceBox"
        class="group cursor-pointer border-1 rounded-4 border-solid duration-300"
        :class="{ check: popoverVisible }"
        :style="{
          borderColor: popoverVisible ? '#FF5628' : '#F2F3F5',
          background: popoverVisible ? '#fff' : '#F2F3F5',
          width: boxWidth
        }"
        @click="popoverVisible = !popoverVisible"
      >
        <div class="justify-between items-center flex px-8 py-4">
          <div class="items-center flex">
            <img
              v-if="['team', 'tiktok'].includes(base.filter_type)"
              :src="avatar"
              class="mr-8 h-24 w-24 rounded-full"
              alt=""
            />
            <div class="flex">
              <div
                class="line-clamp-1 max-w-270 select-none text-14 font-600 leading-24 text-#1D2129"
              >
                {{ currentChooseName }}
              </div>
              <div
                v-if="base.filter_type !== 'tiktok'"
                class="text-14 font-600 leading-24 text-#1D2129"
              >
                （{{ num }}）
              </div>
            </div>
          </div>
          <img
            src="@cdn?8fe962ef706d"
            class="h-12 w-12 rotate-180 duration-300 group-[.check]:rotate-0"
            alt=""
          />
        </div>
      </div>
    </template>
  </el-popover>
</template>

<script>
import { clone } from 'ramda'

import UserNode from './user-node.vue'
export default {
  components: {
    UserNode
  },
  props: {
    teamInfo: {
      type: Object
    },
    base: {
      type: Object
    },
    searchFields: {
      type: Array,
      default: () => ['name', 'author_remark_name', 'dy_nickname']
    },
    boxWidth: {
      type: String,
      default: '356px'
    }
  },
  data() {
    return {
      popoverVisible: false,
      popoverWidth: '356',
      authorList: [],
      authorListSearchEnd: [],
      unfold: true,
      douyinAllList: [],
      avatar: resolveCDN('@cdn?30250b884f7a'),
      currentChooseName: '',
      num: 0,
      teamNum: 0,
      dyCountList: [], // 用来统计的抖音数组
      search: ''
    }
  },
  watch: {
    teamInfo: {
      deep: true,
      immediate: true,
      handler(val) {
        this.currentChooseName = val.name
        this.teamNum = val.tiktok_count
        this.num = val.tiktok_count
        this.unfold = true
        this.avatar = resolveCDN('@cdn?30250b884f7a')
        if (val?.children.length > 0) {
          this.authorList = this.iterateNestadArray(clone(val.children))
        } else {
          this.authorList = []
        }
      }
    },
    search: {
      handler(val) {
        if (!val) {
          // 搜索为空时恢复原始数据
          this.authorList = this.iterateNestadArray(clone(this.teamInfo.children))
          return
        }
        // 执行搜索过滤
        this.authorList = this.filterTreeData(clone(this.teamInfo.children), val)
      }
    }
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside)
    // 添加获取元素宽度的逻辑
    this.$nextTick(() => {
      const elementWidth = this.$refs.referenceBox.offsetWidth
      if (elementWidth > this.popoverWidth) {
        this.popoverWidth = elementWidth
      }
    })
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside)
  },
  methods: {
    iterateNestadArray(arr, layer = 1) {
      let newArr = arr.map(item => {
        // 处理数组元素
        item.unfold = true
        item.layer = layer
        if (Array.isArray(item.children) && item.children.length > 0) {
          item.children = this.iterateNestadArray(item.children, layer + 1) // 递归调用
        }
        return item
      })
      return newArr
    },
    handleClickOutside(event) {
      const popover = this.$refs.popover.$el
      if (event.target.classList.contains('el-input__inner')) {
        return
      }
      if (popover && !popover.parentElement?.contains(event.target)) {
        this.popoverVisible = false
      }
    },
    checkHide() {
      this.popoverVisible = false
    },
    nodeClick(item) {
      const avatarMap = {
        team: resolveCDN('@cdn?30250b884f7a'),
        group: '',
        employee: '',
        tiktok: item.avatar ?? resolveCDN('@cdn?8db9293305e8')
      }
      const nameMap = {
        group: `小组-${item.name}`,
        employee: `成员-${item.name}`,
        tiktok: `抖音号-${item.name}`
      }
      this.currentChooseName = nameMap[item.node_type]
      this.avatar = avatarMap[item.node_type]
      this.num = item.tiktok_count
      const base = {
        filter_type: item.node_type, // team:团队 group 小组 employee:成员 tiktok:抖音号
        id: item.tid
      }
      if (item.node_type === 'employee') {
        base.group_id = item.group_id
      }
      // emit node_unique_id
      const nodeUniqueIdObj = {
        filter_type: item.node_type, // team:团队 group 小组 employee:成员 tiktok:抖音号
        id: item.node_unique_id
      }
      this.$emit('change', base)
      this.$emit('uniqueIdChange', nodeUniqueIdObj)
      this.$emit('currentChooseName', this.currentChooseName)
      this.emitIconTextNum()
      this.checkHide()
    },
    teamClick() {
      this.currentChooseName = this.teamInfo.name
      this.avatar = resolveCDN('@cdn?30250b884f7a')
      this.num = this.teamInfo.tiktok_count
      const base = {
        filter_type: 'team', // team:团队 member:成员 tiktok:抖音号
        id: ''
      }
      this.$emit('change', base)
      this.emitIconTextNum()
      this.$emit('currentChooseName', this.currentChooseName)
      this.checkHide()
    },
    filterTreeData(arr, keyword, layer = 1) {
      return arr
        .filter(item => {
          // 创建当前节点的副本
          const node = { ...item }

          // 检查当前节点是否匹配
          const isMatch = this.searchFields.some(field => {
            const fieldValue = node[field]
            return fieldValue && fieldValue.toLowerCase().includes(keyword.toLowerCase())
          })

          // 如果有子节点，递归过滤
          if (Array.isArray(node.children) && node.children.length > 0) {
            const filteredChildren = this.filterTreeData(node.children, keyword, layer + 1)
            // 更新过滤后的子节点
            node.children = filteredChildren
            item.children = filteredChildren
          }

          // 只有当前节点匹配或者过滤后的子节点数组不为空时才保留
          return isMatch || (node.children && node.children.length > 0)
        })
        .map(item => {
          // 设置层级和展开状态
          item.unfold = true
          item.layer = layer
          return item
        })
    },
    // 更新图标,文字,数量
    updateIconTextNum(item) {
      this.currentChooseName = item.currentChooseName
      this.avatar = item.avatar ?? resolveCDN('@cdn?8db9293305e8')
      this.num = item.num
    },
    // 传递出图标，文字，数量
    emitIconTextNum() {
      const obj = {
        avatar: this.avatar,
        currentChooseName: this.currentChooseName,
        num: this.num
      }
      this.$emit('iconTextNum', obj)
    }
  }
}
</script>

<style lang="scss">
.matrix-user-select {
  padding: 0;
}

.search-input-account {
  .el-input__wrapper {
    padding: 0 !important;
  }
  .el-input--small .el-input__inner {
    background-color: #f2f3f5;
    border: none;
    border-radius: 2px;
    height: 32px;
    line-height: 32px;
    padding: 1px 7px;
  }
}
</style>
