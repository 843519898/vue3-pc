<template>
  <div class="h-32 flex rounded-4 bg-[#f2f3f5] p-3">
    <template v-if="type === 'daterange'">
      <div
        v-for="item in fliDate"
        :key="item.value"
        class="day-item px-10 text-14 font-400 leading-26 text-#4E5969"
        :class="{ check: currentDateString === stringifyDate(item.dates) }"
        @click="dateCheck(item)"
      >
        {{ item.name }}
      </div>
    </template>
    <template v-else-if="type === 'groupdaterange'">
      <div
        v-for="(item, index) in list"
        :key="index"
        class="day-item px-10 text-14 font-400 leading-26 text-#4E5969"
        :class="{ check: currentDateString === stringifyDate(item.value) }"
        @click="dateValueCheck(item)"
      >
        {{ item.name }}
      </div>
    </template>
    <template v-else-if="type === 'diy'">
      <div
        v-for="item in list"
        :key="item.value"
        class="day-item px-10 text-14 font-400 leading-26 text-#4E5969"
        :class="{ check: item.value === value }"
        @click="dateValueCheck(item)"
      >
        {{ item.name }}
      </div>
    </template>
    <template v-else>
      <div
        v-for="item in valueDate"
        :key="item.value"
        class="day-item px-10 text-14 font-400 leading-26 text-#4E5969"
        :class="{ check: item.value === value }"
        @click="dateValueCheck(item)"
      >
        {{ item.name }}
      </div>
    </template>
  </div>
</template>

<script>
import { todayday, yesterday, lastNDay } from '@/utils/date.js'
import dayjs from 'dayjs'
export default {
  props: {
    value: {
      default: '',
      type: [String, Number]
    },
    startDate: {
      type: String,
      default: ''
    },
    endDate: {
      type: String,
      default: ''
    },
    type: {
      default: 'daterange',
      type: String
    },
    list: {
      default: () => [],
      type: Array
    }
  },
  data() {
    return {
      fliDate: [
        { name: '今天', value: 0, dates: todayday() },
        { name: '昨天', value: 1, dates: yesterday() },
        { name: '近7天', value: 4, dates: lastNDay(7, true, false) },
        { name: '近30天', value: 5, dates: lastNDay(30, true, false) },
        { name: '近60天', value: 6, dates: lastNDay(60, true, false) },
        { name: '近90天', value: 7, dates: lastNDay(90, true, false) }
      ],
      valueDate: [
        { name: '今日榜', value: 'today' },
        { name: '昨日榜', value: 'yesterday' },
        { name: '周榜', value: 'week' },
        { name: '月榜', value: 'mouth' }
      ]
    }
  },
  computed: {
    currentDateString() {
      return `["${this.startDate}","${this.endDate}"]`
    },
    stringifyDate() {
      return function (dates) {
        return JSON.stringify(dates)
      }
    }
  },
  methods: {
    dateCheck(item) {
      console.log(this.stringifyDate(item.dates))
      this.$emit('change', item.dates, item.name, item)
    },
    dateValueCheck(item) {
      this.$emit('change', item.value, item.name, item)
    }
  }
}
</script>
<style lang="scss" scoped>
.day-item {
  position: relative;
  cursor: pointer;
  transition: all 0.3s;

  &.check {
    font-weight: 500;
    color: #ff5628;
    background: #fff;
    border-radius: 2px;

    &:not(:first-child)::before {
      position: absolute;
      top: 0;
      left: -1px;
      width: 1px;
      height: 100%;
      background: #f2f3f5;
      border-radius: 2px;
      content: '';
    }
  }

  &:not(.check, :last-child)::after {
    position: absolute;
    top: 7px;
    right: 0;
    width: 1px;
    height: 14px;
    background: #e5e6eb;
    content: '';
  }
}
</style>
