<template>
  <div class="no-team-container" :style="{ height }">
    <div class="flex-col items-center content flex">
      <img src="@cdn?cfffb786476b" alt="暂无团队" class="empty-icon" />
      <p class="tip-text">创建团队即可解锁员工、小组排行，关注团队动态</p>
      <el-button type="primary" size="mini" class="btn w-88 rounded-4 py-5!" @click="toMemberManage">
        <div class="flex items-center">
          <div>团队管理</div>
          <img src="@cdn?7bd6cdda9f60" class="ml-8 h-12 w-12" alt="" />
        </div>
      </el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NoTeamToProduct',
  props: {
    height: {
      type: String,
      default: '460px'
    }
  },
  methods: {
    toMemberManage() {
      this.$router.push({
        name: 'member-manage'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.no-team-container {
  display: flex;
  width: 100%;
  background-image: url('~@cdn?1485938dda2f');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  align-items: center;
  justify-content: center;

  .content {
    .empty-icon {
      display: block;
      width: 72px;
      height: 72px;
      margin-right: auto;
      margin-bottom: 16px;
      margin-left: auto;
    }

    .tip-text {
      margin-bottom: 24px;
      font-size: 14px;
      color: #666;
    }

    .team-manage-btn {
      display: inline-block;
      padding: 8px 24px;
      color: #fff;
      text-decoration: none;
      cursor: pointer;
      background-color: #ff4d4f;
      border-radius: 4px;
      transition: background-color 0.3s;

      &:hover {
        background-color: #ff7875;
      }
    }
  }
}
</style>
