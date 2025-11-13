<template>
  <div>
    <div
      v-if="!userInfo.nickname"
      class="h-32 flex-center cursor-pointer whitespace-nowrap border-1 ml-30 rounded-40 border-solid bg-primary px-16 py-6 text-14 font-600 text-#ffffff hover:opacity-80"
      @click="onLogin"
    >
      登录/注册
    </div>
    <el-popover v-else placement="bottom-end" trigger="hover" width="260">
      <div class="h-88 flex items-center pl-16">
        <div class="flex-shrink-0">
          <img :src="userInfo.avatar" class="w-48 h-48 rounded-full" />
        </div>
        <div class="flex flex-col justify-between ml-12">
          <div class="text-#1D2129 text-16 font-500">
            {{ userInfo.nickname }}
          </div>
          <div class="text-#4E5969 text-12 mt-2">
            {{ userInfo.phone }}
          </div>
        </div>
      </div>
      <div class="h-.5 bg-#C9CDD4" />
      <div
        v-for="(item, index) in menuMain"
        :key="index"
        class="flex items-center cursor-pointer h-46 pl-16"
        @click="item.handleClick"
      >
        <img :src="item.icon" class="w-18 h-18" />
        <span class="text-#1D2129 text-14 ml-12 font-500">{{ item.name }}</span>
      </div>
      <div class="h-.5 bg-#C9CDD4" />
      <div
        v-for="(item, index) in menuSys"
        :key="index"
        class="flex items-center cursor-pointer h-46 pl-16 bg-#FAFAFA"
        @click="item.handleClick"
      >
        <img :src="item.icon" class="w-18 h-18" />
        <span class="text-#1D2129 text-14 ml-12 font-500">{{ item.name }}</span>
      </div>
      <template #reference>
        <img
          :src="userInfo.avatar"
          class="w-32 h-32 rounded-full cursor-pointer ml-30"
          @click="onJump"
        />
      </template>
    </el-popover>
  </div>
  <xiaochan-code-dialog ref="xiaochanCodeDialogRef" />
</template>
<script setup>
import { exitLogin, gotoLogin } from '@/common/login.js'
import { useUserStore } from '@/stores/user.js'
import { getCmmCdsUrl, getCxPcUrl } from '@/utils/tools.js'
import XiaochanCodeDialog from '@/views/kuaishou/components/common/xiaochan-code-dialog.vue'
const router = useRouter()
const userInfo = useUserStore()?.userInfo ?? {}
const xiaochanCodeDialogRef = ref()

const menuMain = ref([
  {
    name: '快手号管理',
    icon: resolveCDN('@cdn?9ff52c1af1b9'),
    handleClick: () => {
      router.push({ name: 'ksAuth' })
    }
  },
  {
    name: '联系客服',
    icon: resolveCDN('@cdn?80ab30b37246'),
    handleClick: () => {
      xiaochanCodeDialogRef.value.onOpen()
    }
  },
  {
    name: '我要合作',
    icon: resolveCDN('@cdn?a11c3ce4b9cf'),
    handleClick: () => {
      window.open(`${getCxPcUrl()}/merchant/home`)
    }
  }
])

const menuSys = ref([
  {
    name: '修改密码',
    icon: resolveCDN('@cdn?d19f96e46f78'),
    handleClick: () => {
      window.open(`${getCmmCdsUrl()}/account`)
    }
  },
  {
    name: '退出',
    icon: resolveCDN('@cdn?1c6794a7e442'),
    handleClick: () => {
      exitLogin()
    }
  }
])

const onJump = () => {
  router.push({ name: 'ksAuth' })
}

const onLogin = () => {
  gotoLogin()
}
</script>

<style scoped lang="scss"></style>
