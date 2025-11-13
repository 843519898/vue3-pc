<template>
  <div class="flex justify-center items-center flex-col" :class="[`h-${props.height}`]">
    <img src="@cdn?2687dd6e4c4b" class="w-120 h-120" />
    <div class="text-#86909C text-12 mt-8">
      {{ props.tip }}
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  tip: {
    type: String,
    default: () => '暂无数据'
  },
  height: {
    type: [String, Number],
    default: () => ''
  }
})
</script>

<style scoped lang="scss"></style>
