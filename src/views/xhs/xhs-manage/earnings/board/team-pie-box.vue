<template>
  <div class="bg-#ffffff relative w-full rounded-8 p-16">
    <div class="justify-between items-center flex">
      <div class="text-16 font-500 leading-24">{{ title }}</div>
      <matrix-date-picker
        v-if="!only"
        :type="'diy'"
        :value="pickerType"
        :list="pieTypeList"
        @change="typeChange"
      />
    </div>
    <div v-if="!only" class="text-12 leading-20 text-#86909C">{{ subTitle }}： {{ saleCount }}</div>
    <div class="flex-col items-center flex">
      <div class="items-center justify-between mt-9 h-236 flex" :style="{ width }">
        <Echart class="h-186 w-186" :option="chartDataOptions" />
        <div>
          <div
            v-for="(item, index) in pieData"
            :key="index"
            class="items-center justify-between list-item w-238 flex"
          >
            <div class="items-center flex">
              <div class="h-6 w-6 rounded-full" :style="{ backgroundColor: item.itemStyle.color }"></div>
              <div class="ml-8 text-14 leading-20 text-#333">{{ item.name }}</div>
            </div>
            <div class="items-center flex">
              <div class="text-14 leading-20 text-#333">
                {{ getNumberShow(item.value) }}{{ isMoney ? '元' : '' }}
              </div>
              <div class="text-align-right w-60 text-14 leading-20 text-#86909C">{{ item.radio }}%</div>
              <!-- <img src="@cdn?2c65fd2b4bf0" class="ml-12 h-14 w-14" alt="" /> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { pieTypeList } from '@/components/dou/team-enum'
import matrixDatePicker from './matrix-date-picker.vue'
import { formatNumber, getNumberShow } from '@/utils/tools'
import Echart from '@/components/utils/echarts'
import teamBoardPieOptions from '@/charts-config/board/team-board-pie-options'
export default {
  components: { matrixDatePicker, Echart },
  props: {
    title: {
      default: '',
      type: String
    },
    only: {
      default: false,
      type: Boolean
    },
    saleCount: {
      default: 0,
      type: [Number, String]
    },
    list: {
      default: () => [],
      type: Array
    },
    list2: {
      default: () => [],
      type: Array
    },
    width: {
      default: null,
      type: [String, null]
    },
    subTitle: {
      default: '',
      type: String
    },
    isMoney: {
      default: false,
      type: Boolean
    }
  },
  data() {
    return {
      pieTypeList,
      pickerType: 0,
      colorList: ['#FFA071', '#7FD2B9', '#73A0FA', '#9580FF', '#C381DB', '#FFB200', '#E9E9E9']
    }
  },
  computed: {
    currentList() {
      return this.pickerType === 1 ? this.list2 : this.list
    },
    pieData() {
      let list = this.currentList.slice(0, 6)
      return list.map((item, index) => {
        return {
          name: item.name,
          value: this.isMoney ? item.value1 / 100 : item.value1,
          radio: item.value2,
          itemStyle: {
            color: item.name !== '其他' ? this.colorList[index] : this.colorList[this.colorList.length - 1]
          }
        }
      })
    },
    chartDataOptions() {
      return teamBoardPieOptions(this.pieData)
    }
  },
  methods: {
    typeChange(val) {
      this.pickerType = val
    },
    formatNumber,
    getNumberShow
  }
}
</script>

<style lang="scss" scoped>
.list-item {
  &:not(:last-child) {
    margin-bottom: 14px;
  }
}
</style>
