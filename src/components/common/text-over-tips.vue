<template>
  <el-tooltip
    :disabled="disabled"
    :content="context"
    :placement="placement"
    :open-delay="openDelay"
  >
    <template #content>
      <div :style="{ 'max-width': width + 'px' }">{{ context }}</div>
    </template>
    <div ref="boxWidth" class="font-box">
      <div :class="'ellipsis-' + row">{{ context }}</div>
      <div ref="text" class="comp-text">{{ context }}</div>
    </div>
  </el-tooltip>
</template>

<script>
export default {
  name: 'TextOverTips',
  props: {
    context: {
      type: String,
      default: ''
    },
    placement: {
      type: String,
      default: 'top'
    },
    row: {
      type: [Number, String],
      default: 1
    },
    width: {
      default: '400',
      type: [Number, String]
    },
    openDelay: {
      default: 300,
      type: [Number]
    }
  },
  data() {
    return {
      disabled: true
    }
  },
  watch: {
    context: {
      handler() {
        if (this.context) {
          this.$nextTick(() => {
            const avgWidth = (this.$refs.text.clientWidth + 5) / this.row
            const boxWidth = this.$refs.boxWidth.clientWidth
            if (boxWidth > avgWidth) {
              this.disabled = true
            } else {
              this.disabled = false
            }
          })
        }
      },
      immediate: true
    }
  },
  mounted() {},
  methods: {}
}
</script>

<style lang="scss" scoped>
.font-box {
  position: relative;
  overflow: hidden;
}

.comp-text {
  position: absolute;
  top: 0;
  left: 0;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  user-select: none;
}
</style>
