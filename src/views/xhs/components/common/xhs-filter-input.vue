<template>
  <div class="flex items-center">
    <div class="w-100 flex-shrink-0 relative">
      <el-input
        v-model="state.start"
        :class="[type]"
        @input="handleInput('start', $event)"
        @blur="handleBlur('start')"
        @keyup.enter="handleBlur('start')"
      />
      <span v-if="type == 'price'" class="absolute left-8 top-7 text-14 text-#1D2129">¥</span>
      <span v-if="type == 'ratio'" class="absolute right-8 top-7 text-14 text-#1D2129">%</span>
    </div>
    <span class="ml-8 mr-8">-</span>
    <div class="w-100 flex-shrink-0 relative">
      <el-input
        v-model="state.end"
        :class="[type]"
        @keyup.enter="handleBlur('end')"
        @input="handleInput('end', $event)"
        @blur="handleBlur('end')"
      />
      <span v-if="type == 'price'" class="absolute left-8 top-7 text-14 text-#1D2129">¥</span>
      <span v-if="type == 'ratio'" class="absolute right-8 top-7 text-14 text-#1D2129">%</span>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  type: {
    type: String,
    default: 'price'
  }
})

const emit = defineEmits(['update:start', 'update:end'])

const state = reactive({
  start: '',
  end: ''
})

// 限制只能输入数字和小数点
const handleInput = (field, value) => {
  // 移除非数字和小数点的字符
  let newValue = value.replace(/[^\d.]/g, '')

  // 确保只有一个小数点
  const dotCount = (newValue.match(/\./g) || []).length
  if (dotCount > 1) {
    newValue = newValue.replace(/\./g, (match, index, str) => {
      return index === str.indexOf('.') ? match : ''
    })
  }

  // 确保小数点后最多两位
  if (newValue.includes('.')) {
    const [integer, decimal] = newValue.split('.')
    if (decimal && decimal.length > 2) {
      newValue = `${integer}.${decimal.slice(0, 2)}`
    }
  }

  // 防止以小数点开头，自动补0
  if (newValue.startsWith('.')) {
    newValue = `0${newValue}`
  }

  state[field] = newValue
  emit(`update:${field}`, newValue)
}

// 失去焦点时的处理
const handleBlur = field => {
  let value = state[field]

  // 如果以小数点结尾，去掉小数点
  if (value.endsWith('.')) {
    value = value.slice(0, -1)
  }

  // 如果是空字符串，设置为空
  if (value === '') {
    state[field] = ''
    emit(`update:${field}`, '')
    return
  }

  // 转换为数字并格式化，保留两位小数
  const num = parseFloat(value)
  if (!isNaN(num)) {
    value = num.toFixed(2)
    // 如果是整数，去掉小数部分的.00
    if (value.endsWith('.00')) {
      value = value.slice(0, -3)
    }
  }

  state[field] = value
  emit(`update:${field}`, value)
}

defineExpose({
  state
})
</script>

<style scoped lang="scss">
::v-deep(.el-input) {
  &.price {
    .el-input__inner {
      padding-left: 10px;
    }
  }
  &.ratio {
    .el-input__inner {
      padding-right: 10px;
    }
  }
}
</style>
