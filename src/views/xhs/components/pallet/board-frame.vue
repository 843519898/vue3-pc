<template>
  <div class="full board-frame-block absolute" :class="expand ? 'expand' : ''">
    <div class="main-layout-block pb-16">
      <HeaderBar />
      <div class="relative flex-1 b">
        <div class="full flex">
          <SideBar v-if="!hideSideBar" class="side-bar-box" />
          <div class="relative flex-1">
            <div class="full content">
              <slot />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import HeaderBar from '../header-bar/index.vue'
import SideBar from './pallet-side-bar.vue'

export default {
  name: 'BoardFrame',
  components: {
    HeaderBar,
    SideBar
  },
  props: {
    hideSideBar: {
      type: Boolean,
      default: () => false
    },
    expand: {
      type: Boolean,
      default: () => false
    }
  },
  data() {
    return {
      currentSideBar: ''
    }
  },
  mounted() {},
  methods: {}
}
</script>

<style lang="scss" scoped>
.full {
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
.board-frame-block {
  min-width: 1200px;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  position: absolute;

  .side-bar-box {
    border-top-right-radius: 12px;
    border-top-left-radius: 12px;
  }

  .main-layout-block {
    &::before {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: #f2f2f2;
      content: '';
    }
  }

  .b {
    width: 1190px;
    margin: 16px auto 0;
  }

  .l {
    margin-right: 16px;
  }

  &.expand {
    .side-bar-box {
      border-top-right-radius: unset;
      border-top-left-radius: unset;
    }

    .b {
      width: 100%;
      min-width: 1190px;
      margin: 0 auto;
    }

    .l {
      margin-right: 0;
    }

    .content {
      padding: 16px;
    }
  }
}
</style>
