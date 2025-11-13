<template>
  <div
    class="w-full flex flex-col transition-all duration-300"
    :style="{
      maxHeight: isExpanded ? '1000px' : '30px',
      overflow: 'hidden'
    }"
  >
    <div class="flex">
      <div class="text-#999999 text-14 ws-nowrap relative top-2 mr-24">商品类目</div>
      <div ref="contentRef" class="filter-content flex-1 flex flex-wrap items-center">
        <div
          class="rounded-full flex items-center transition-colors duration-200 cursor-pointer px-12 py-4 bg-#F7F8FA text-12 mr-8 mb-10 hover:bg-#fff3ef hover:text-#FF5628 text-#333"
          :class="[!state.category ? 'bg-#fff3ef text-#FF5628' : '']"
          @click="() => handleCategoryChange({ id: 0 })"
        >
          全部
        </div>
        <div v-for="(item, index) in state.categoryList" :key="index" class="relative mr-8 mb-10">
          <div
            :ref="
              el => {
                if (el) categoryRefs[index] = el
              }
            "
            class="rounded-full text-12 flex items-center transition-colors duration-200 cursor-pointer px-12 py-4 text-#333 bg-#F7F8FA category-trigger"
            :class="{
              'bg-#fff3ef text-#FF5628': item.id === state.category,
              'hover:bg-#fff3ef hover:text-#FF5628': item.id !== state.category
            }"
            @mouseenter="() => onMouseenter(index)"
            @mouseleave="() => onMouseleave(index)"
            @mousemove="() => onMouseenter(index)"
            @click="() => handleCategoryChange(item)"
          >
            {{ item.cat_name }}
          </div>
        </div>
      </div>
      <div
        class="flex mt-4 ws-nowrap relative cursor-pointer transition-all duration-200 hover:text-#FF5628"
        @click="toggleExpand"
      >
        <span class="text-#86909C text-12">{{ isExpanded ? '收起' : '展开' }}</span>
        <img
          src="@cdn?3ce7cb436307"
          class="w-14 h-14 ml-4 transition-transform duration-300"
          :style="{ transform: !isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }"
        />
      </div>
    </div>
  </div>

  <teleport to="body">
    <div
      v-if="state.numberCategory !== -1 && state.categoryList[state.numberCategory]"
      class="teleport-cascader-panel"
      :style="cascaderPosition"
      @mouseenter="handleCascaderMouseEnter"
      @mouseleave="handleCascaderMouseLeave"
    >
      <el-cascader-panel
        v-model="state.innerValue"
        :props="{
          checkStrictly: true,
          expandTrigger: 'hover',
          children: 'sub_categories',
          value: 'id',
          label: 'cat_name',
          emitPath: true
        }"
        :options="state.categoryList[state.numberCategory]?.sub_categories || []"
        @change="
          (value, value1) => changeHandler(state.categoryList[state.numberCategory], value, value1)
        "
      >
        <template #default="{ data }">
          <div class="flex items-center gap-2 py-1">
            <span class="truncate" :class="{ 'text-#FF5628 font-medium': isSelected(data.id) }">
              {{ data.cat_name }}
            </span>
          </div>
        </template>
      </el-cascader-panel>
    </div>
  </teleport>
</template>

<script setup>
import { productKsCategoryList } from '@/services/modules/kuai-shou/goods.js'

const props = defineProps({
  deep: {
    type: Number,
    default: 4
  }
})

const emit = defineEmits(['update:bigCategory', 'categoryProductChange'])

const state = reactive({
  category: '',
  innerValue: [],
  categoryList: [
    {
      id: 0,
      sub_categories: []
    }
  ],
  numberCategory: -1
})

const isExpanded = ref(false)
const contentRef = ref(null)
const categoryRefs = reactive({})
const isHoveringCascader = ref(false)

const cascaderPosition = computed(() => {
  if (state.numberCategory === -1 || !categoryRefs[state.numberCategory]) {
    return {
      display: 'none'
    }
  }

  const triggerEl = categoryRefs[state.numberCategory]
  const rect = triggerEl.getBoundingClientRect()

  return {
    position: 'fixed',
    top: `${rect.bottom}px`,
    left: `${rect.left + rect.width / 2}px`,
    transform: 'translateX(-50%)',
    zIndex: 2000,
    background: '#FFF',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    borderRadius: '4px'
  }
})

const handleCategoryChange = item => {
  state.category = item.id
  state.innerValue = []
  emit('categoryProductChange')
}

const isSelected = id => {
  return [state.category].includes(id)
}

const getCategory = async () => {
  try {
    const {
      data: { data, code, errMsg }
    } = await productKsCategoryList({
      deep: props.deep
    })
    if (code === 0 && data) {
      state.categoryList = data
    } else {
      console.error('获取分类列表失败：', errMsg)
    }
  } catch (error) {
    console.error('获取分类列表失败：', error)
  }
}

const handleCascaderMouseEnter = () => {
  isHoveringCascader.value = true
}

const handleCascaderMouseLeave = () => {
  isHoveringCascader.value = false
  setTimeout(() => {
    if (!isHoveringCascader.value) {
      state.numberCategory = -1
    }
  }, 100)
}

const onMouseenter = index => {
  state.numberCategory = index
}

const onMouseleave = () => {
  setTimeout(() => {
    if (!isHoveringCascader.value) {
      state.numberCategory = -1
    }
  }, 100)
}

const changeHandler = ({ id }, value, value1) => {
  console.log(value, value1)
  state.category = id
  emit('categoryProductChange')
  // state.numberCategory = -1
}

const getInnerText = (targetId = null) => {
  const idToFind = targetId || state.category
  if (!idToFind || idToFind === 0) {
    return ['全部']
  }

  const result = []

  const findCategoryPath = (categories, targetId, path = []) => {
    if (!categories || !categories.length) return false

    for (const category of categories) {
      const currentPath = [...path, category.cat_name]

      if (category.id === targetId) {
        result.push(...currentPath)
        return true
      }

      if (category.sub_categories && category.sub_categories.length) {
        if (findCategoryPath(category.sub_categories, targetId, currentPath)) {
          return true
        }
      }
    }

    return false
  }

  findCategoryPath(state.categoryList, idToFind)

  if (state.innerValue && state.innerValue.length > 0) {
    const findSubCategory = (categories, subId) => {
      if (!categories || !categories.length) return null

      for (const cat of categories) {
        if (cat.id === subId) return cat.cat_name

        if (cat.sub_categories && cat.sub_categories.length) {
          const found = findSubCategory(cat.sub_categories, subId)
          if (found) return found
        }
      }

      return null
    }

    for (const subId of state.innerValue) {
      if (subId !== idToFind) {
        const subName = findSubCategory(state.categoryList, subId)
        if (subName) result.push(subName)
      }
    }
  }

  return result
}

const getInnerValue = () => {
  const categoryNames = getInnerText()
  return {
    cmm_cid: state.category,
    cmm_cid_snd: state.innerValue[0] ?? '',
    categoryNames: categoryNames
  }
}

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value
}

const cleanupRefs = () => {
  Object.keys(categoryRefs).forEach(key => {
    delete categoryRefs[key]
  })
}

onMounted(() => {
  getCategory()

  const handleClickOutside = event => {
    if (state.numberCategory !== -1) {
      const cascaderEl = document.querySelector('.teleport-cascader-panel')
      if (cascaderEl && !cascaderEl.contains(event.target)) {
        const isClickOnTrigger = Object.values(categoryRefs).some(
          el => el && el.contains(event.target)
        )
        if (!isClickOnTrigger) {
          state.numberCategory = -1
        }
      }
    }
  }

  document.addEventListener('click', handleClickOutside)

  onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
    cleanupRefs()
  })
})

// 从路由参数中设置分类
const setCategoryFromRoute = categoryIdStr => {
  if (!categoryIdStr) return

  // 等待分类数据加载完成
  const waitForCategoryList = () => {
    if (state.categoryList.length > 1) {
      setCategory()
    } else {
      setTimeout(waitForCategoryList, 100)
    }
  }

  const setCategory = () => {
    const categoryParts = categoryIdStr.split('-')
    if (categoryParts.length > 0) {
      // 设置主分类
      const mainCategoryId = Number(categoryParts[0])
      state.category = mainCategoryId

      // 设置子分类（如果有）
      if (categoryParts.length > 1) {
        // 提取子分类ID
        const subCategoryIds = categoryParts.slice(1).map(Number)
        state.innerValue = subCategoryIds
      }
    }
  }

  waitForCategoryList()
}

// 清除分类选择
const clearCategory = () => {
  state.category = 0 // 全部
  state.innerValue = []
}

defineExpose({
  state,
  handleCategoryChange,
  isSelected,
  getInnerValue,
  toggleExpand,
  getInnerText,
  setCategoryFromRoute,
  clearCategory
})
</script>

<style lang="scss" scoped>
.filter-content {
  transition: max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: max-height;
}

.teleport-cascader-panel {
  transition: opacity 0.2s ease;
}

:deep(.el-cascader-panel) {
  max-height: 300px;
  overflow-y: auto;
}
</style>
