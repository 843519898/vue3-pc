<template>
  <el-popover
    v-model:visible="state.show"
    placement="bottom-start"
    trigger="contextmenu"
    width="240"
  >
    <template #reference>
      <div class="flex items-center cursor-pointer ws-nowrap" :class="customStyle" @click="onOpen">
        <span class="text-#4E5969 text-13">{{ state.nameTitle ? state.nameTitle : name }}</span>
        <!--        <el-icon class="ml-6"><CaretBottom color="#C9CDD4" class="text-12" /></el-icon>-->
        <img
          src="@cdn?35663afc88d5"
          class="w-14 h-14 ml-6 transition-all"
          :class="[state.show ? 'rotate-180' : '']"
        />
      </div>
    </template>
    <div class="h-250 overflow-y-auto">
      <div
        class="h-36 flex pl-12 items-center text-#1D2129 text-14 group cursor-pointer"
        :class="[!props.modelValue ? 'text-#FF5628' : '']"
        @click="onClearSelect"
      >
        不限
      </div>
      <div
        v-for="(item, index) in props.list"
        :key="index"
        class="h-36 flex pl-12 items-center text-#1D2129 text-14 group cursor-pointer"
        :class="[props.modelValue === item.value ? 'text-#FF5628' : '']"
        @click="onSelect(item)"
      >
        {{ item.name }}
      </div>
    </div>
    <div
      v-if="!hideFilter"
      class="h-82 pt-10 pb-10 pl-12 pr-12 border-t-1 border-t-solid border-t-#E5E6EB"
    >
      <div class="text-#4E5969 text-14">手动区间{{ props.cell ? `(${props.cell})` : '' }}</div>
      <div class="flex items-center mt-8">
        <el-input
          v-model="state.start"
          placeholder="请输入"
          class="mr-4"
          @input="handleInput('start', $event)"
          @blur="handleBlur('start')"
        />
        -
        <el-input
          v-model="state.end"
          placeholder="请输入"
          class="ml-4"
          @input="handleInput('end', $event)"
          @blur="handleBlur('end')"
        />
        <el-button class="ml-10" type="primary" @click="onSubmit"> 确定 </el-button>
      </div>
    </div>
  </el-popover>
</template>

<script setup>
import { CaretBottom } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
const emit = defineEmits(['update:modelValue', 'selectChange'])
const props = defineProps({
  list: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    default: () => ''
  },
  customStyle: {
    type: String,
    default: () => ''
  },
  cell: {
    type: String,
    default: () => ''
  },
  hideFilter: {
    type: Boolean,
    default: () => false
  }
})

const state = reactive({
  start: '',
  end: '',
  show: false,
  nameTitle: ''
})

watch(
  () => props.modelValue,
  () => {
    if (props.hideFilter) {
      state.nameTitle = props.list[props.modelValue]?.name
      return
    }
    if (props.modelValue) {
      const arr = props.modelValue.split('-')
      state.nameTitle = `${arr[0] ?? ''}${arr[0] ? props.cell : ''}-${arr[1] ?? ''}${arr[1] ? props.cell : ''}`
    } else {
      state.nameTitle = ''
    }
  }
)

const onOpen = () => {
  state.show = true
}

const onSelect = item => {
  state.start = ''
  state.end = ''
  emit('update:modelValue', item.value)
  emit('selectChange')
  state.show = false
}

const onClearSelect = () => {
  state.start = ''
  state.end = ''
  emit('update:modelValue', '')
  emit('selectChange')
  state.show = false
}

const onSubmit = () => {
  emit('update:modelValue', state.start || state.end ? `${state.start}-${state.end}` : '')
  emit('selectChange', state.start || state.end ? `${state.start}-${state.end}` : '')
  state.show = false
}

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

  // 在失去焦点时验证范围
  validateRange()
}

// 验证范围的函数
const validateRange = () => {
  if (state.start && state.end) {
    const startNum = parseFloat(state.start)
    const endNum = parseFloat(state.end)
    if (endNum < startNum) {
      ElMessage.warning('结束值不能小于开始值')
      state.end = state.start
      emit('update:end', state.start)
    }
  }
}
</script>

<style lang="scss" scoped>
.group {
  &:hover {
    background: rgb(147 197 253 / 10%);
    color: #ff5628;
  }
}
</style>
