<template>
  <div>
    <div
      class="relative cursor-pointer rounded-4 px-16 py-8 hover:bg-[#F2F3F5]"
      :style="{ paddingLeft: item.layer * 20 + 12 + 'px' }"
    >
      <!-- 小组 -->
      <div
        v-if="['group'].includes(item.node_type)"
        class="justify-between items-center flex cursor-pointer select-none"
        @click="nodeClick(item)"
      >
        <div class="items-center flex">
          <user-node-arrow :check="base.id == item.tid" :is-up="unfold" @click="unfoldSecond" />
          <div class="ml-8 flex" :class="[base.id == item.tid ? 'text-#FF5628' : 'text-#111']">
            <div class="line-clamp-1 max-w-170 text-14 font-500 leading-22">
              {{ item.name }}
            </div>
            <div
              class="text-14 font-500 leading-22"
              :class="[base.id == item.tid ? 'text-#FF5628' : 'text-#111']"
            >
              ({{ item.tiktok_count }})
            </div>
          </div>
        </div>
        <div
          class="h-16 w-16 bg-cover"
          :class="{
            'bg-[url(@cdn?fffbfce88aaf)]': base.id == item.tid
          }"
        />
      </div>
      <!-- 个人 -->
      <div
        v-if="['employee'].includes(item.node_type)"
        class="justify-between items-center flex cursor-pointer select-none"
        @click="nodeClick(item)"
      >
        <div class="items-center flex">
          <user-node-arrow :check="base.id == item.tid" :is-up="unfold" @click="unfoldSecond" />
          <div class="ml-8 flex">
            <div
              class="line-clamp-1 max-w-170 text-14 leading-22"
              :class="[base.id == item.tid ? 'text-#FF5628' : 'text-#1D2129']"
            >
              {{ item.name }}
            </div>
            <div
              class="line-clamp-1 max-w-170 text-14 leading-22"
              :class="[base.id == item.tid ? 'text-#FF5628' : 'text-#1D2129']"
            >
              ({{ item.tiktok_count }})
            </div>
          </div>
        </div>
        <div
          class="h-16 w-16 bg-cover"
          :class="{
            'bg-[url(@cdn?fffbfce88aaf)]': base.id == item.tid
          }"
        />
      </div>
      <!-- 抖音号 -->
      <div
        v-if="item.node_type === 'tiktok'"
        class="justify-between items-center flex select-none"
        @click="nodeClick(item)"
      >
        <div class="items-center flex">
          <img src="@cdn?cf94374ce608" class="h-14 w-14" alt="" />
          <img :src="item.avatar" class="ml-8 h-36 w-36 rounded-full" alt="" />
          <div class="ml-8 text-12 font-500 text-#111">
            <div class="line-clamp-1 max-w-140 font-400 leading-20 text-#1D2129">
              {{ item.name }}
            </div>
            <div class="font-400 leading-20 text-#4E5969">粉丝数：{{ item.total_fans_cnt }}</div>
          </div>
        </div>
        <div
          class="h-16 w-16 bg-cover"
          :class="{ 'bg-[url(@cdn?fffbfce88aaf)]': base.id == item.tid }"
        />
      </div>
    </div>
    <div
      class="overflow-hidden transition-all duration-300"
      :class="[unfold ? 'max-h-9999' : 'max-h-0']"
      :style="childrenHightStyle"
    >
      <div ref="childrenRef">
        <user-node
          v-for="(childrenItem, childrenIndex) in item.children"
          :key="childrenItem.id + childrenIndex"
          :item="childrenItem"
          :item-index="childrenIndex"
          :base="base"
          :default-unfold="defaultUnfold"
          @node-click="nodeClick"
        />
      </div>
    </div>
  </div>
</template>

<script>
import UserNodeArrow from './user-node-arrow.vue'
export default {
  name: 'UserNode',
  components: {
    UserNodeArrow
  },
  props: {
    item: {
      default: () => {
        return {
          unfold: false,
          children: []
        }
      },
      type: Object
    },
    itemIndex: {
      default: 0,
      type: Number
    },
    base: {
      type: Object
    },
    defaultUnfold: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      unfold: false,
      unfoldOpen: false,
      unfoldClose: false,
      childrenHeight: 9999
    }
  },
  computed: {
    childrenHightStyle() {
      if (this.unfoldOpen || this.unfoldClose) {
        return {
          maxHeight: this.childrenHeight + 'px'
        }
      }
      return {
        maxHeight: ''
      }
    }
  },
  watch: {
    defaultUnfold: {
      handler(val) {
        this.unfold = val
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    unfoldSecond() {
      this.childrenHeight = this.$refs.childrenRef.clientHeight
      this.unfold = !this.unfold
      if (this.unfold) {
        this.unfoldOpen = true
        setTimeout(() => {
          this.unfoldOpen = false
        }, 300)
      }
      if (!this.unfold) {
        this.unfoldClose = true
        setTimeout(() => {
          this.unfoldClose = false
        }, 300)
      }
    },
    nodeClick(item) {
      this.$emit('nodeClick', item)
    }
  }
}
</script>

<style lang="scss" scoped>
.left-bg {
  &:hover {
    &::before {
      position: absolute;
      top: 0;
      left: -20px;
      width: 20px;
      height: 52px;
      background: #fff6f0;
      content: ' ';
    }
  }
}
</style>
