<template>
  <el-popover
    ref="popover"
    v-model="popoverVisible"
    placement="bottom"
    width="303"
    trigger="manual"
    popper-class="matrix-user-select"
    @hide="checkHide"
  >
    <div class="relative max-h-520 overflow-y-auto">
      <div class="px-16 py-8">
        <div class="relative">
          <el-input v-model="search" size="small" placeholder="请输入成员名称搜索" maxlength="15"></el-input>
          <img
            src="@cdn?a726ceb00b3b"
            class="absolute right-16 top-10 h-12 w-12 cursor-pointer hover:scale-105"
            alt=""
          />
        </div>
      </div>
      <div class="relative h-52">
        <div
          class="justify-between items-center h-full flex cursor-pointer select-none px-16 hover:bg-[#FFF6F0]"
          @click="teamClick"
        >
          <div class="items-center flex">
            <div
              class="h-12 w-12 bg-[url(@cdn?241e271f3251)] bg-cover duration-300"
              :class="{ '-rotate-90': !unfold }"
              @click.stop="unfold = !unfold"
            ></div>
            <div class="ml-4 flex">
              <div class="line-clamp-1 max-w-180 text-14 font-500 text-#111">
                {{ teamInfo.team_name }}
              </div>
              <!-- <div class="text-14 font-500 text-#111">（{{ teamInfo.member_num }}）</div> -->
            </div>
          </div>
          <div
            class="h-16 w-16 bg-[url(@cdn?78ef123f5c8a)] bg-cover"
            :class="{ 'bg-[url(@cdn?ed71afcedee6)]': base.filter_type == 'team' }"
          ></div>
        </div>
      </div>
      <div class="max-h-9999 overflow-hidden overflow-hidden duration-300" :class="{ 'max-h-0!': !unfold }">
        <div v-for="(item, authorIndex) in authorListSearchEnd" :key="item.member_unique_id + authorIndex">
          <div>
            <div class="relative h-52">
              <div
                class="justify-between items-center h-full flex cursor-pointer select-none px-16 pl-40 pr-16 hover:bg-[#FFF6F0]"
                :class="{ 'cursor-not-allowed!': item.auth_num == 0 }"
                @click="chooseAuthor(item, authorIndex)"
              >
                <div class="items-center flex">
                  <div
                    class="h-12 w-12 bg-[url(@cdn?241e271f3251)] bg-cover duration-300"
                    :class="{ '-rotate-90': !item.unfold, 'bg-none!': item.auth_num == 0 }"
                    @click.stop="unfoldSecond(authorIndex)"
                  ></div>
                  <div class="ml-4 flex">
                    <div class="line-clamp-1 max-w-170 text-14 font-500 text-#111">
                      {{ item.member_name }}
                    </div>
                    <div class="text-14 font-500 text-#111">({{ item.auth_num }})</div>
                  </div>
                </div>
                <div
                  class="h-16 w-16 bg-[url(@cdn?78ef123f5c8a)] bg-cover"
                  :class="{
                    'bg-[url(@cdn?ed71afcedee6)]':
                      base.member_user_id == item.member_user_id && base.filter_type == 'member'
                  }"
                ></div>
              </div>
            </div>
            <div
              v-for="douyinItem in item.author_info"
              :key="douyinItem.author_id + authorIndex"
              class="relative h-52 max-h-9999 overflow-hidden duration-300"
              :class="{ 'max-h-0!': !item.unfold }"
            >
              <div
                class="justify-between items-center h-full flex cursor-pointer select-none pl-56 pr-16"
                @click="douyinChoose(douyinItem, item)"
              >
                <div class="items-center flex">
                  <img :src="douyinItem.author_avatar" class="h-36 w-36 rounded-full" alt="" />
                  <div class="ml-8 text-12 font-500 text-#111">
                    <div class="line-clamp-1 max-w-140 font-400 text-#333">{{ douyinItem.author_name }}</div>
                    <div class="mt-2 font-400 text-#999">抖音号：{{ douyinItem.author_short_id || '-' }}</div>
                  </div>
                </div>
                <div
                  class="h-16 w-16 bg-[url(@cdn?78ef123f5c8a)] bg-cover"
                  :class="{ 'bg-[url(@cdn?ed71afcedee6)]': base.author_id == douyinItem.author_id }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      slot="reference"
      class="group h-56 w-303 cursor-pointer border-1 border-[#E5E6EB] rounded-4 border-solid"
      :class="{ check: popoverVisible }"
      @click="popoverVisible = !popoverVisible"
    >
      <div class="justify-between items-center flex px-16 py-12">
        <div class="items-center flex">
          <img :src="avatar" class="h-32 w-32 rounded-full" alt="" />
          <div class="ml-8 flex">
            <div class="line-clamp-1 max-w-170 select-none text-14 font-600 leading-22 text-#333">
              {{ name }}
            </div>
            <!-- <div v-if="base.filter_type !== 'tiktok'" class="text-14 font-600 leading-22 text-#333">
              （{{ num }}）
            </div> -->
          </div>
        </div>
        <img src="@cdn?8fe962ef706d" class="h-12 w-12 rotate-180 duration-300 group-[.check]:rotate-0" alt="" />
      </div>
    </div>
  </el-popover>
</template>

<script>
import { clone } from 'ramda'
export default {
  props: {
    teamInfo: {
      type: Object
    },
    base: {
      type: Object
    }
  },
  data() {
    return {
      popoverVisible: false,
      search: '',
      authorList: [],
      authorListSearchEnd: [],
      unfold: true,
      douyinAllList: [],
      avatar: require('@cdn?8db9293305e8'),
      name: '',
      num: 0
    }
  },
  watch: {
    teamInfo: {
      deep: true,
      immediate: true,
      handler(val) {
        this.name = val.team_name
        this.num = val.member_num
        // 未归属的放入auth_list列表
        const notBelongingList = val.not_belonging
        this.unfold = true
        this.avatar = require('@cdn?8db9293305e8')
        let douyinList = []
        if (val?.auth_list.length > 0) {
          this.douyinAllList = []
          this.authorList = val.auth_list.map((item) => {
            return {
              ...item,
              filter_type: 'member',
              unfold: true,
              author_info: item.author_info.map((autInfo) => {
                const forDouyin = {
                  ...autInfo,
                  filter_type: 'tiktok'
                }
                douyinList.push(forDouyin)
                return forDouyin
              })
            }
          })
          this.authorListSearchEnd = clone(this.authorList)
        } else {
          this.authorList = []
          this.authorListSearchEnd = []
          this.douyinAllList = []
        }
        this.douyinAllList = douyinList
        this.$emit('douyinFilterList', this.douyinAllList)
      }
    },
    search: {
      deep: true,
      handler(val) {
        if (!val) {
          this.authorListSearchEnd = clone(this.authorList)
        } else {
          this.authorListSearchEnd = this.authorList.filter((item) => item.member_name.includes(val))
        }
      }
    }
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside)
  },
  beforeDestroy() {
    document.removeEventListener('click', this.handleClickOutside)
  },
  methods: {
    handleClickOutside(event) {
      const popover = this.$refs.popover.$el
      if (!popover || !popover.contains(event.target)) {
        this.popoverVisible = false
      }
    },
    unfoldSecond(index) {
      this.authorListSearchEnd[index].unfold = !this.authorListSearchEnd[index].unfold
    },
    checkHide() {
      this.popoverVisible = false
    },
    teamClick() {
      this.name = this.teamInfo.team_name
      this.avatar = require('@cdn?8db9293305e8')
      this.num = this.teamInfo.member_num
      this.$emit('douyinFilterList', this.douyinAllList)
      const base = {
        filter_type: 'team', // team:团队 member:成员 tiktok:抖音号
        member_user_id: '',
        author_id: ''
      }
      this.$emit('change', base)
      this.checkHide()
    },
    chooseAuthor(item) {
      if (item.auth_num == 0) return false
      const base = {
        filter_type: 'member', // team:团队 member:成员 tiktok:抖音号
        member_user_id: item.member_user_id,
        author_id: ''
      }
      this.avatar = require('@cdn?5f604783468f')
      this.name = `成员-${item.member_name}`
      this.num = item.auth_num
      this.$emit('douyinFilterList', item?.author_info ?? [])
      this.$emit('change', base)
      this.checkHide()
    },
    douyinChoose(douyinItem, item) {
      this.avatar = douyinItem.author_avatar ?? require('@cdn?8db9293305e8')
      this.name = `抖音号-${douyinItem.author_name}`
      const base = {
        filter_type: 'tiktok', // team:团队 member:成员 tiktok:抖音号
        member_user_id: item.member_user_id,
        author_id: douyinItem.author_id
      }
      this.$emit('douyinFilterList', [douyinItem])
      this.$emit('change', base)
      this.checkHide()
    }
  }
}
</script>

<style lang="scss" scoped>
.check {
  border-color: #ff9275;
}
</style>

<style lang="scss">
.matrix-user-select {
  padding: 8px 0;
}
</style>
