<template>
  <div class="grid grid-cols-4 gap-x-16 pt-20">
    <div
      v-for="(item, index) in menu"
      :key="index"
      class="rounded-12 h-80 relative flex-1 cursor-pointer pl-24"
      :class="[
        props.modelValue == item.bring_type
          ? 'from-[#FF7854] to-[#FF537C] bg-gradient-to-r'
          : 'bg-#FFF'
      ]"
      @click="onTabs(item)"
    >
      <img :src="item.img" class="w-114 h-80 absolute right-0" />
      <div
        v-if="props.modelValue != item.bring_type"
        class="text-#1D2129 font-700 text-18 h-80 flex items-center"
      >
        {{ item.name }}
      </div>
      <div v-else class="h-80 flex flex-col justify-center">
        <div class="font-900 text-#FFF text-18">
          {{ item.name }}
        </div>
        <div class="text-#FFF text-12 font-300 mt-4">{{ props.curRank.key }}</div>
      </div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  modelValue: {
    type: [Number, String],
    default: 1
  },
  curRank: {
    type: Object,
    default: () => {}
  }
})
const menu = [
  {
    name: '小红书 · 商品榜',
    img: resolveCDN('@cdn?6fce1ac1bbac'),
    bring_type: 0
  },
  {
    name: '笔记榜',
    img: resolveCDN('@cdn?e3144898c093'),
    bring_type: 1
  },
  {
    name: '直播榜',
    img: resolveCDN('@cdn?ca3a397208dc'),
    bring_type: 3
  },
  {
    name: '买手榜',
    img: resolveCDN('@cdn?73359510d835'),
    bring_type: 'author'
  }
]
const emit = defineEmits(['update:modelValue'])

const onTabs = item => {
  emit('update:modelValue', item.bring_type)
  emit('changeTabs', item.bring_type)
}
</script>

<style scoped lang="scss"></style>
