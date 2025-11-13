<template>
  <el-dialog
    v-model="state.dialogVisible"
    draggable
    header-class="hide-header"
    custom-class="custom-dialog"
    title="Tips"
    width="400"
  >
    <div class="bg-#FFF rounded-20 p-16">
      <div class="flex items-center justify-between">
        <div class="text-16 text-#333 font-600">
          {{ state.currentType === 'selection' ? '将商品加入选品' : '将商品加入小清单' }}
        </div>
        <img src="@cdn?d9c22a5f1d60" class="w-20 h-20 cursor-pointer" @click="onClose" />
      </div>
      <div v-if="state.kuaishouList.length">
        <div class="max-h-[400px] overflow-y-auto pl-8 pt-16">
          <div
            v-for="item in state.kuaishouList"
            :key="item.id"
            class="flex items-center justify-between py-12 border-b border-[#EBEEF5]"
          >
            <div class="flex items-center">
              <img :src="item.info.avatar_medium" class="w-40 h-40 rounded-full mr-12" />
              <span class="text-14 text-#333">{{ item.info.nickname }}</span>
              <div
                v-if="item.info.type !== 2"
                class="w-56 h-20 bg-#FFECE8 rounded-2 flex justify-center items-center text-12 text-#F53F3F ml-8"
                @click="handleAuth"
              >
                授权过期
              </div>
            </div>
            <el-checkbox v-model="item.isSelected" :disabled="item.info.type !== 2" />
          </div>
        </div>
        <div class="h-.5 bg-#E5E6EB" />
        <div class="flex items-center h-64 pl-8 cursor-pointer" @click="handleAuth">
          <img src="@cdn?18ff06fa26cb" class="w-40 h-40" />
          <span class="ml-8 text-#1D2129 text-14 font-500">新增小红书号</span>
        </div>
        <div class="h-.5 bg-#E5E6EB" />
        <div class="flex justify-end mt-20">
          <el-button class="!rounded-8 !text-14 !font-400 !h-36 w-92" @click="onClose">
            取消
          </el-button>
          <el-button
            type="primary"
            :loading="state.loading"
            class="!rounded-8 !text-14 !font-400 !h-36 w-92 ml-16"
            @click="handleSubmit"
          >
            确认
          </el-button>
        </div>
      </div>
      <div v-else class="pt-60">
        <no-data-com tip="暂无小红书达人，授权后即可添加商品至小清单" />
        <div class="flex justify-center">
          <el-button
            type="primary"
            class="mt-32 !rounded-8 !text-14 !font-400 mb-40 !h-36"
            @click="handleAuth"
          >
            授权小红书号
          </el-button>
        </div>
      </div>
    </div>
    <auth-code-dialog ref="authCodeDialogRef" @ok="onSuccess" />
  </el-dialog>
  <add-result-dialog ref="addResultDialogRef" />
</template>

<script setup>
import { ElMessage } from 'element-plus'

import { trackEvent } from '@/common/event.js'
import NoDataCom from '@/components/common/no-data-com.vue'
import {
  getKuaishouAuth,
  addShelvesProduct,
  addProductToSelection
} from '@/services/modules/xhs/auth.js'
import AddResultDialog from '@/views/xhs/components/add-shelf-dialog/add-result-dialog.vue'
import AuthCodeDialog from '@/views/xhs/components/add-shelf-dialog/auth-code-dialog.vue'
import { useUserStore } from '@/stores/user.js'
import { gotoLogin } from '@/common/login.js'

const props = defineProps({
  categoryTrackEvent: {
    type: String,
    default: 'GoodsDetail'
  },
  fromIndex: {
    type: String,
    default: '5006'
  },
  addSource: {
    type: String,
    default: '10005'
  }
})
const state = reactive({
  dialogVisible: false,
  itemList: [],
  kuaishouList: [], // 小红书号列表
  currentType: '',
  loading: false
})

const token = useUserStore()?.token ?? ''

const authCodeDialogRef = ref()
const addResultDialogRef = ref()

// 获取小红书授权列表
const getKuaishouList = async () => {
  try {
    const {
      data: { data }
    } = await getKuaishouAuth()
    state.kuaishouList = (data?.list || []).map(item => ({
      ...item,
      isSelected: false
    }))
  } catch (error) {
    console.error('获取小红书授权列表失败:', error)
  }
}

// 打开弹窗
const onOpen = (itemList, type = 'shelf') => {
  if (!token) {
    gotoLogin()
    return
  }
  state.dialogVisible = true
  state.itemList = itemList
  state.currentType = type
  getKuaishouList() // 获取小红书号列表
}

// 关闭弹窗
const onClose = () => {
  state.dialogVisible = false
}

// 提交选中的小红书号
const handleSubmit = async () => {
  const selectedItems = state.kuaishouList.filter(item => item.isSelected)
  if (!selectedItems.length) {
    ElMessage.warning('请选择至少一个小红书号')
    return
  }
  if (selectedItems.length > 5) {
    ElMessage.warning('最多选择5个小红书账号')
    return
  }

  try {
    trackEvent(
      props.categoryTrackEvent,
      'Click',
      'ConfirmAddShowcase',
      JSON.stringify({
        product: state.itemList
      })
    )
    state.loading = true
    const params = {
      account_ids: selectedItems.map(item => item.author_id),
      product: state.itemList.map(item => ({
        product_id: item.product_id,
        pre_activity_id: item.plan_id,
        activity_id: item.activity_id,
        product_url: item.detail_url || '',
        sku_id: item.sku_first?.sku_id_str || ''
      })),
      transfer: {
        add_source: props.addSource,
        from_index: '0',
        channel_id: ''
      }
    }

    const submitFunc = state.currentType === 'shelf' ? addShelvesProduct : addProductToSelection

    const {
      data: { data, code, errMsg }
    } = await submitFunc(params)
    if (code !== 0) {
      ElMessage.error(errMsg || '加入失败')
      return
    }
    if (state.currentType === 'shelf') {
      // 检查每个商品的所有账号是否都添加成功
      const allSuccess = data.data.every(item =>
        item.Account.every(account => account.status === 0)
      )

      if (allSuccess) {
        console.log('allSuccess')
        ElMessage.success('加入成功')
      } else {
        // 处理部分失败的情况
        addResultDialogRef.value.onOpen(data?.data, state.itemList)
      }
    } else if (state.currentType === 'selection') {
      // 检查每个商品的所有账号是否都添加成功
      const allSuccess = data.list.every(item =>
        item.account.every(account => account.status === 0)
      )

      if (allSuccess) {
        console.log('allSuccess')
        ElMessage.success('加入成功')
      } else {
        // 处理部分失败的情况
        addResultDialogRef.value.onOpen(
          data?.list.map(v => {
            return {
              ...v,
              Account: v.account // 兼容接口返回值account 大小写不一致
            }
          }),
          state.itemList
        )
      }
    }
    onClose()
  } catch (error) {
    console.error(error)
  } finally {
    state.loading = false
  }
}

// 授权小红书号
const handleAuth = () => {
  authCodeDialogRef.value.onOpen()
}

const onSuccess = () => {
  getKuaishouList()
}

defineExpose({
  onOpen
})
</script>

<style scoped lang="scss"></style>
