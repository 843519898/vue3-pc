<template>
  <div class="list-box">
    <div class="list">
      <div class="title">联系我们</div>
      <el-popover trigger="hover" placement="right" popper-class="auto-width-popper">
        <div>
          <img src="@cdn?211ccf09dd4e" class="block" width="105px" height="105px" alt="" />
        </div>
        <template #reference>
          <div class="item cursor-pointer">
            <div class="wechat-icon-item text-12 text-#666">产品经理：陈先生</div>
          </div>
        </template>
      </el-popover>
      <el-popover trigger="hover" placement="right" popper-class="auto-width-popper">
        <div>
          <img src="@cdn?8313cebc9739" class="block" width="105px" height="105px" alt="" />
        </div>
        <template #reference>
          <div class="item cursor-pointer">
            <div class="wechat-icon-item text-12 text-#666">达人合作：王先生</div>
          </div>
        </template>
      </el-popover>
      <el-popover trigger="hover" placement="right" popper-class="auto-width-popper">
        <div>
          <img src="@cdn?f43f0ff40161" class="block" width="105px" height="105px" alt="" />
        </div>
        <template #reference>
          <div class="item cursor-pointer">
            <div class="wechat-icon-item text-12 text-#666">商家合作：陈先生</div>
          </div>
        </template>
      </el-popover>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FooterContectList',
  data() {
    return {}
  }
}
</script>

<style scoped lang="scss">
.list-box {
  .list {
    .title {
      margin-bottom: 12px;
      font-size: 12px;
      font-weight: 600;
      color: #000;
    }

    margin-right: 70px;

    &.cmm {
      margin-right: 82px;
    }

    .item {
      margin-bottom: 12px;
      font-size: 12px;
      color: #666;

      .wechat-icon-item {
        position: relative;
        cursor: pointer;

        &::after {
          position: absolute;
          top: 0;
          right: -18px;
          width: 16px;
          height: 16px;
          background: url('~@cdn?aa7121114f8c');
          background-size: cover;
          content: ' ';
        }

        &:hover {
          color: #333;

          &::after {
            background: url('~@cdn?6e1fe97d805e');
            background-size: cover;
          }
        }
      }
    }
  }
}
</style>
<style>
.popover-box.el-popper {
  min-width: 130px;
  min-height: 130px;
  padding: 12px;
  border-radius: 6px;
}
</style>
