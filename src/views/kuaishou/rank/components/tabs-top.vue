<template>
  <div class="grid grid-cols-4 gap-x-16 pt-20">
    <div
      v-for="(item, index) in menu"
      :key="index"
      class="rounded-12 h-80 relative flex-1 cursor-pointer pl-24"
      :class="[
        props.modelValue === item.rank_type
          ? 'from-[#FF7854] to-[#FF537C] bg-gradient-to-r'
          : 'bg-#FFF'
      ]"
      @click="onTabs(item)"
    >
      <img :src="item.img" class="w-114 h-80 absolute right-0" />
      <div
        v-if="props.modelValue !== item.rank_type"
        class="text-#1D2129 font-700 text-18 h-80 flex items-center"
      >
        {{ item.name }}
      </div>
      <div v-else class="h-80 flex flex-col justify-center">
        <div class="font-900 text-#FFF text-18">
          {{ item.name }}
        </div>
        <div class="text-#FFF text-12 font-300 mt-4">新晋热销，高成长潜力品</div>
      </div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  modelValue: {
    type: Number,
    default: 1
  }
})
const menu = [
  {
    name: '昨日新兴榜',
    img: resolveCDN('@cdn?17085093719c'),
    rank_type: 1
  },
  {
    name: '3日潜力榜',
    img: resolveCDN('@cdn?d3231f2b877a'),
    rank_type: 2
  },
  {
    name: '7日热销榜',
    img: resolveCDN('@cdn?8f0723fa1819'),
    rank_type: 3
  },
  {
    name: '历史好货榜',
    img: resolveCDN('@cdn?9a43a5e2dc0e'),
    rank_type: 4
  }
]
const emit = defineEmits(['update:modelValue'])

const onTabs = item => {
  emit('update:modelValue', item.rank_type)
  emit('changeTabs')
}
</script>

<style scoped lang="scss"></style>
