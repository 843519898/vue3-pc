<template>
  <div @click.stop="$emit('click')">
    <div
      v-show="check"
      class="h-12 w-12 bg-[url(@cdn?972c76b43dc4)] bg-cover transition-all duration-300"
      :class="{ '-rotate-90': !isUp }"
    ></div>
    <div
      v-show="!check"
      class="h-12 w-12 bg-[url(@cdn?7911be2cc549)] bg-cover transition-all duration-300"
      :class="{ '-rotate-90': !isUp }"
    ></div>
  </div>
</template>

<script>
export default {
  props: {
    check: {
      default: false,
      type: Boolean
    },
    isUp: {
      default: false,
      type: Boolean
    }
  }
}
</script>
