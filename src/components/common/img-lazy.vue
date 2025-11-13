<template>
  <div :key="src" v-lazy:background-image="src" class="img-lazy" :class="imgClass" :style="style" />
</template>

<script>
export default {
  name: 'ImgLazy',
  props: {
    width: {
      type: [String, Number]
    },
    height: {
      type: [String, Number]
    },
    loadingSize: {
      type: [String],
      default: '5'
    },
    errorSize: {
      type: [String],
      default: '5'
    },
    fit: {
      type: [String],
      default: 'cover'
    },
    src: {
      type: String
    }
  },
  computed: {
    style() {
      return {
        'background-size': this.fit,
        width: this.width ? parseInt(this.width) + 'px' : '100%',
        height: this.height ? parseInt(this.height) + 'px' : '100%'
      }
    },
    imgClass() {
      return {
        ['loading-size-' + this.loadingSize]: true,
        ['error-size-' + this.errorSize]: true
      }
    }
  }
}
</script>

<style scoped lang="scss">
.img-lazy.block {
  display: block;
}

.img-lazy {
  display: inline-block;
  overflow: hidden;
  background-position: center center;
  background-repeat: no-repeat;

  @for $i from 0 to 10 {
    &.loading-size-#{$i}[lazy='loading'] {
      background-size: #{$i * 10 + '%'} !important;
    }

    &.error-size-#{$i}[lazy='error'] {
      background-size: #{$i * 10 + '%'} !important;
    }
  }
}
</style>
