<template>
  <div class="relative">
    <el-popover
      v-model:visible="showPopover"
      placement="bottom-start"
      popper-class="auto-width-popper"
      trigger="hover"
    >
      <template #reference>
        <div
          v-if="!hideSelect"
          class="min-h-32 flex cursor-pointer justify-between rounded-4 bg-#F7F8FA pl-14 pr-10 mr-24 flex items-center"
        >
          <span v-if="selectCategory.length === 0" class="text-13 text-#c1c5cd">请选择</span>
          <div v-else class="relative mt-4 flex flex-wrap -left-10">
            <div
              v-for="(item, index) in selectCategory"
              :key="index"
              class="mb-4 mr-6 h-24 flex flex-shrink-0 items-center border-1 border-#E5E6EB rounded-4 border-solid bg-#FFF pl-4 pr-4 text-12 text-#333"
            >
              {{ item.cat_name }}
              <img src="@cdn?f107529c8c36" class="ml-4 h-12 w-12" @click.stop="onClickDel(item)" />
            </div>
          </div>
          <img
            src="@cdn?e9939a676a9d"
            class="relative h-12 w-12 transition-transform"
            :class="[showPopover ? 'rotate-180' : '']"
          />
        </div>
        <div v-else class="flex items-center cursor-pointer ws-nowrap">
          <div class="text-#4E5969 text-13" :class="[category_id ? 'text-#FF5628' : '']">
            商品类目
          </div>
          <img v-if="category_id" src="@cdn?d715dc0ffebc" class="w-14 h-14 ml-2" />
          <img v-else src="@cdn?ad4ac0494fe2" class="w-14 h-14 ml-2" />
        </div>
      </template>
      <div class="p-12">
        <el-input
          v-model="search"
          size="small"
          placeholder="请输入"
          suffix-icon="el-icon-search"
          class="w100p"
        />
        <div v-if="search">
          <div
            v-for="(item, index) in searchResult"
            :key="index"
            class="link-hover c666 h-30 flex cursor-pointer items-center text-12"
            @click="onClickSearch(item)"
          >
            <span v-html="searchResultHtml(item)" />
          </div>
        </div>
        <div v-else class="mt-12 flex">
          <div
            v-for="(type, i) in list"
            :key="i"
            class="h-400 flex flex-shrink-0 flex-col overflow-y-auto pb-10"
          >
            <div
              v-for="item in type.sub_categories"
              :key="item.id"
              class="h-30 flex flex-shrink-0 cursor-pointer items-center rounded-4 pl-4 pr-10 hover:bg-#f5f5f5"
            >
              <el-checkbox v-model="item.checked" @change="val => onChangeCheck(val, item, i)" />
              <div
                class="ellipsis-1 c666 ml-6 w-80 flex-shrink-0 text-12"
                :class="isLineCategory(item)"
                @mouseenter="() => onMouseEnter(item, i)"
                @mouseleave="() => onMouseLeave(item, i)"
              >
                {{ item.cat_name }}
              </div>
              <i v-if="item.sub_categories.length !== 0" class="el-icon-arrow-right text-12" />
            </div>
          </div>
        </div>
      </div>
    </el-popover>
  </div>
</template>
<script>
import { take, map, indexOf, pluck, reject, join, split, find, propEq, init } from 'ramda'

import { searchFuzzyCategory } from '@/services/modules/common.js'
/* eslint-enable  @typescript-eslint/no-unused-vars */
export default {
  name: 'SelectFiveCategory',
  model: {
    prop: 'value',
    event: 'changeValue'
  },
  props: {
    value: {
      type: String,
      default: () => ''
    },
    options: {
      type: Array,
      default: () => []
    },
    hideSelect: {
      type: Boolean,
      default: () => false
    },
    category_id: {
      type: String,
      default: () => ''
    }
  },
  data() {
    return {
      search: '',
      list: [
        {
          sub_categories: []
        }
      ],
      selectCategory: [], // 此参数没有与视图直接绑定，更新视图的勾选需要重新设置list的checked值
      searchResult: [],
      showPopover: false
    }
  },
  watch: {
    options() {
      this.selectCategory = []
      this.list = [
        {
          sub_categories: map(i => {
            return {
              cat_name: i.cat_name,
              id: i.id,
              sub_categories: i.sub_categories,
              checked: false
            }
          })(this.options)
        }
      ]
      if (!this.value) return
      this.funcFindSelectCategory(this.options, split('-')(this.value), 0, [])
    },
    search() {
      this.onSearchInput()
    }
  },
  methods: {
    onMouseEnter(item, index) {
      this.list = take(1 + index)(this.list)
      this.list.push({
        sub_categories: map(i => {
          return {
            cat_name: i.cat_name,
            id: i.id,
            sub_categories: i.sub_categories,
            checked: indexOf(i.id)(pluck('id')(this.selectCategory)) !== -1
          }
        })(item?.sub_categories)
      })
      this.list[index]['lineId'] = item.id
      this.list[index]['cat_name'] = item.cat_name
      // 这里可以执行鼠标进入时的逻辑
    },
    onMouseLeave() {
      // 这里可以执行鼠标离开时的逻辑
    },
    onChangeCheck(val, item, i) {
      const l = take(i)(this.list) ?? []
      if (val) {
        if (
          indexOf(this.selectCategory[0]?.id ?? 0)(pluck('id')(this.list[i].sub_categories)) === -1
        ) {
          this.selectCategory = []
          this.list.map(n => {
            n.sub_categories.map(t => {
              if (t.id !== item.id) {
                t.checked = false
              }
            })
          })
        }
        // 一级类目单选逻辑不用可注释---开始
        if (i === 0) {
          this.selectCategory = []
          this.list[0]?.sub_categories.map(t => {
            if (t.id !== item.id) {
              t.checked = false
            }
          })
        }
        // 一级类目单选逻辑不用可注释---结束
        this.selectCategory.push({
          ...item,
          fatherList: JSON.parse(JSON.stringify(l))
        })
      } else {
        this.selectCategory = reject(n => n.id === item.id)(this.selectCategory)
      }
      this.emitInput() // 处理input数显示和传值
    },
    emitInput() {
      // const s = this.selectCategory[0]?.fatherList ?? [] |> pluck('cat_name') |> join('-')
      // const r = this.selectCategory |> pluck('cat_name') |> join('、')
      // this.input = s + (s ? '-' : '') + r
      const leftId = join('-')(pluck('lineId')(this.selectCategory[0]?.fatherList ?? []))
      const rightId = join('、')(pluck('id')(this.selectCategory))
      this.$emit('changeValue', leftId + (leftId ? '-' : '') + rightId)
      this.$emit('onSelect', leftId + (leftId ? '-' : '') + rightId, this.selectCategory)
    },
    isLineCategory({ id }) {
      return indexOf(id)(pluck('lineId')(this.selectCategory[0]?.fatherList ?? [])) !== -1
        ? 'text-#FF5628'
        : ''
    },
    onClickDel(item) {
      this.selectCategory = reject(n => n.id === item.id)(this.selectCategory)
      this.upDataDom(item)
      this.emitInput()
    },
    // 更新视图isNone打开将其他全部清了
    upDataDom(item, value = false, isNone = false) {
      this.list.map(n => {
        n.sub_categories.map(t => {
          if (t.id === item.id) {
            t.checked = value
          } else if (isNone) {
            t.checked = false
          }
        })
      })
    },
    async onSearchInput() {
      try {
        const {
          data: { data }
        } = await searchFuzzyCategory({
          keyword: this.search || '食品',
          deep: 4
        })
        this.searchResult = take(10)(data)
      } catch (e) {
        console.log(e)
      }
    },
    searchResultHtml({ label_path }) {
      console.log(
        label_path.replace(
          new RegExp(this.search || '食品', 'g'),
          `<span class="text-#ff5628">${this.search || '食品'}</span>`
        )
      )
      return label_path.replace(
        new RegExp(this.search || '食品', 'g'),
        `<span class="text-#FF5628">${this.search || '食品'}</span>`
      )
    },
    onClickSearch(item) {
      const arr = init()(split('-')(item.id_path_st))
      let fatherList = []
      this.funcFindFather(this.options, arr, 0, fatherList)
      this.selectCategory = [
        {
          id: item.id,
          cat_name: item.label,
          sub_categories: [],
          fatherList: fatherList
        }
      ]
      this.upDataDom(item, true)
      this.search = ''
      this.emitInput()
    },
    funcFindFather(options, arr, i = 0, fatherList = []) {
      const obj = find(propEq('id', arr[i] - 0))(options)
      fatherList.push({
        ...obj,
        lineId: obj?.id
      })
      if (arr.length - 1 > i) {
        this.funcFindFather(obj?.sub_categories, arr, i + 1, fatherList)
      }
    },
    funcFindSelectCategory(sub_categories, list, i = 0, fatherList = []) {
      if (list.length === 1) {
        const obj = find(propEq('id', list[i] - 0))(sub_categories)
        this.upDataDom(obj, true)
      }
      if (i === list.length - 1) {
        const arr = split('、')(list[i])
        arr.forEach(item => {
          const j = find(propEq('id', item - 0))(sub_categories)
          this.selectCategory.push({
            id: j?.id,
            cat_name: j?.cat_name,
            sub_categories: [],
            fatherList: fatherList
          })
        })
      } else {
        const obj = find(propEq('id', list[i] - 0))(sub_categories)
        fatherList.push({
          ...obj,
          lineId: obj?.id
        })
        this.funcFindSelectCategory(obj?.sub_categories, list, i + 1, fatherList)
      }
    }
  }
}
</script>

<style scoped lang="scss"></style>
