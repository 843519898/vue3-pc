<template>
  <el-dialog
    v-model:visible="visible"
    title="看板设置"
    custom-class="board-setting-dialog"
    width="360px"
  >
    <div class="flex items-start">
      <div class="flex items-center">
        <div class="flex-shrink-0 text-14 leading-22 text-#4E5969">实付金额</div>
        <el-tooltip
          effect="dark"
          content="所有订单付款金额的和（不包含主播券、平台券等优惠券）；即优惠券后用户实付金额合计"
          placement="top"
          popper-class="tooltip-width-limit"
          :open-delay="300"
        >
          <img src="@cdn?f288a55d37ab" class="ml-4 h-14 w-14 cursor-pointer" alt="" />
        </el-tooltip>
      </div>
      <div class="ml-16">
        <el-switch v-model="isRealPaySwitch" active-color="#FF5628" inactive-color="#86909C" />
        <div class="mt-2 text-12 leading-20 text-#86909C">
          开启后，「收益看板」内所有实付金额字段都会被展示
        </div>
      </div>
    </div>
    <div class="mt-32 flex justify-end">
      <el-button
        size="small"
        class="w-60 border-none bg-#f2f3f5 text-14 font-400 text-#4E5969"
        @click="close"
        >取消</el-button
      >
      <el-button
        type="primary"
        size="small"
        class="ml-8 w-60 text-14 font-400"
        :loading="loading"
        @click="save"
        >确定</el-button
      >
    </div>
  </el-dialog>
</template>

<script>
import { mapState } from 'pinia'
import { clone } from 'ramda'

import { userInfo } from '@/services/modules/user.js'
import { useUserStore } from '@/stores/user.js'

export default {
  data() {
    return {
      visible: false,
      isRealPaySwitch: false,
      loading: false
    }
  },
  computed: {
    ...mapState(useUserStore, ['info']),
    real_pay_switch() {
      return this.info?.sys_config?.real_pay_switch?.status === 2
    }
  },
  methods: {
    uSwitchSetConfig() {},
    open() {
      this.isRealPaySwitch = clone(this.real_pay_switch)
      this.visible = true
    },
    close() {
      this.visible = false
    },
    async save() {
      this.loading = true
      try {
        const {
          data: { code, msg }
        } = await this.uSwitchSetConfig({
          name: 'real_pay_switch',
          status: this.isRealPaySwitch ? 2 : 1
        })
        if (code === 0) {
          this.$message.success('设置成功')
          await this.getUserInfo()
          this.$emit('success')
          this.visible = false
        } else {
          this.$message.error(msg)
        }
      } catch (error) {
        console.log(error)
        this.$message.error('设置失败')
      } finally {
        this.loading = false
      }
    },
    async getUserInfo() {
      const {
        data: { data, errCode }
      } = await userInfo()
      if (errCode != 0) {
        return
      }
      store.dispatch('user/updateUserInfo', data)
    }
  }
}
</script>

<style lang="scss">
.board-setting-dialog {
  border-radius: 8px;

  .el-dialog__header {
    padding: 16px 16px 0;
  }

  .el-dialog__headerbtn {
    top: 16px;
  }

  .el-dialog__body {
    padding: 14px 16px 16px;
  }
}
</style>
