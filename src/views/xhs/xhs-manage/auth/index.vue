<template>
  <BoardFrame>
    <div class="h-full bg-#FFF rounded-12">
      <div v-loading="state.loading" class=" px-16 py-22 min-h-500">
        <div class="flex items-center justify-between">
          <div>我的小红书号</div>
          <el-button type="primary" @click="handleAuth">
            <div class="flex items-center">
              <img src="@cdn?3f463bf51d8e" class="w-14 h-14 mr-4" />
              <span class="text-14 font-400">添加小红书号</span>
            </div>
          </el-button>
        </div>
        <div class="h-1 bg-#F2F3F5 mt-24" />
        <div
          v-for="(item, index) in state.authList"
          :key="index"
          class="border-b-#F2F3F5 border-b-solid border-b-1"
        >
          <div class="flex mt-24">
            <div class="flex items-center justify-between h-72 flex-1 ml-24">
              <div class="flex">
                <img :src="item.info.avatar_medium" class="w-48 h-48 rounded-full" />
                <div class="ml-8">
                  <div class="flex items-center">
                    <span class="font-500 text-14 text-#1D2129">{{ item.info.nickname }}</span>
                    <div
                      v-if="item.info.type === 2"
                      class="w-56 h-20 bg-#E8FFEA rounded-2 flex justify-center items-center text-12 text-#00B42A ml-8"
                    >
                      授权成功
                    </div>
                    <div
                      v-else
                      class="w-56 h-20 bg-#FFECE8 rounded-2 flex justify-center items-center text-12 text-#F53F3F ml-8"
                    >
                      授权过期
                    </div>
                  </div>
                  <div class="flex mt-4 items-center">
                    <span class="text-#86909C text-12"
                      >UID：<span class="text-#4E5969">{{ item.info.author_id }}</span></span
                    >
                  </div>
                </div>
              </div>
              <div class="flex">
                <div
                  class="flex items-center justify-center w-32 h-32 bg-#F7F8FA rounded-4 cursor-pointer"
                  @click="onDel(item)"
                >
                  <img src="@cdn?36fa3fba1489" class="w-16 h-16" />
                </div>
                <el-button
                  v-if="item.info.type !== 2"
                  type="primary"
                  class="ml-10"
                  @click="handleAuth"
                >
                  重新授权
                </el-button>
              </div>
            </div>
          </div>
        </div>
        <div v-if="state.authList.length === 0 && !state.loading" class="pt-100 pb-100">
          <no-data-com />
        </div>
      </div>
    </div>
    <auth-code-dialog ref="authCodeDialogRef" @ok="onSuccess" />
    <add-pid-dialog ref="addPidDialogRef" @ok="onResetPage" />
  </BoardFrame>
</template>
<script setup>
import { ref, reactive } from 'vue'
import BoardFrame from '@/views/xhs/components/pallet/board-frame.vue'
import { delXhsAuth, getKuaishouAuth, getKuaishouPidlist } from '@/services/modules/xhs/auth.js'
import AuthCodeDialog from '@/views/xhs/components/add-shelf-dialog/auth-code-dialog.vue'
import AddPidDialog from '@/views/xhs/xhs-manage/auth/components/add-pid-dialog.vue'

const authCodeDialogRef = ref()
const addPidDialogRef = ref()
const state = reactive({
  authList: [],
  loading: false
})

onMounted(() => {
  getXhsAuth()
})

const getXhsAuth = async () => {
  state.loading = true
  const {
    data: { data }
  } = await getKuaishouAuth()
  state.authList = data.list.map(item => ({
    ...item,
    isPromotionOpen: true // 为每个项添加独立的控制状态
  }))
  state.authList.forEach((item, index) => {
    getPidApi(item.author_id, index)
  })
  state.loading = false
}

const getPidApi = async (openId = '', index = 0) => {
  const {
    data: { data }
  } = await getKuaishouPidlist({
    openId: openId,
    page: 1,
    size: 40
  })
  state.authList[index]['pidTableList'] = data?.list ?? []
}

const onDel = async ({ info }) => {
  const {
    data: { code, errMsg }
  } = await delXhsAuth({
    author_id: info.author_id
  })
  if (code !== 0) {
    ElMessage.error(errMsg)
    return
  }
  ElMessage.success('删除成功')
  getXhsAuth()
}

const onSuccess = () => {
  getXhsAuth()
}

const handleAuth = () => {
  authCodeDialogRef.value.onOpen()
}

const togglePromotion = index => {
  state.authList[index].isPromotionOpen = !state.authList[index].isPromotionOpen
}

const addPromotion = (item, row) => {
  // 添加推广位的逻辑
  addPidDialogRef.value.onOpen(item, row)
}

const onResetPage = () => {
  getXhsAuth()
}
</script>

<style scoped lang="scss">
.rotate-90 {
  transform: rotate(90deg);
}
</style>
