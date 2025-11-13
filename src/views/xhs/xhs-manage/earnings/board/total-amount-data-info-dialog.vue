<template>
  <div class="dialog-container">
    <el-dialog title="数据说明" :visible.sync="dialogVisible" center width="880px" :before-close="handleClose">
      <div class="dialog-content">
        <div class="text-16 font-600 leading-24 text-#1D2129">
          所有订单付款金额的和（含主播券、平台券等优惠券）
        </div>
        <div class="text-14 font-400 leading-22 text-#4E5969">
          即官方的巨量百应-计佣金额，详见数据来源说明，如图所示，点击可放大
        </div>
        <div class="mt-12 flex">
          <div class="relative w-668 border-1 border-#F2F3F5 rounded-10 border-solid bg-#FCFCFC p-6">
            <img :src="pcImg" class="h-340 w-full cursor-pointer rounded-6" alt="" @click="openPreview(pcImg)" />
          </div>
          <div class="relative ml-8 w-156 border-1 border-#F2F3F5 rounded-10 border-solid bg-#FCFCFC p-6">
            <img :src="h5Img" class="h-340 w-full cursor-pointer rounded-6" alt="" @click="openPreview(h5Img)" />
          </div>
        </div>

        <!-- 全屏预览弹窗 -->
        <el-dialog :visible.sync="previewVisible" append-to-body fullscreen custom-class="preview-dialog">
          <div class="preview-container h-full w-full" @click="closePreview">
            <img :src="previewImage" class="preview-image" alt="" />
          </div>
        </el-dialog>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  data() {
    return {
      dialogVisible: false,
      previewVisible: false,
      pcImg: resolveCDN('@cdn?8cd430fb8fc6'),
      h5Img: resolveCDN('@cdn?d6f4352de7d0'),
      previewImage: ''
    }
  },
  methods: {
    open() {
      this.dialogVisible = true
    },
    handleClose() {
      this.dialogVisible = false
    },
    openPreview(imgSrc) {
      this.previewImage = imgSrc
      this.previewVisible = true
    },
    closePreview() {
      this.previewVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.dialog-container {
  ::v-deep .el-dialog {
    border-radius: 12px;

    .el-dialog__header {
      padding: 12px 20px;
      border-bottom: 1px solid #e5e6eb;

      .el-dialog__headerbtn {
        top: 10px;
      }
    }
  }
}

.preview-dialog {
  background: rgb(0 0 0 / 70%);

  ::v-deep .el-dialog__header {
    display: none;
  }

  ::v-deep .el-dialog__body {
    height: 100vh;
    padding: 0;
    background: rgb(0 0 0 / 70%);
  }
}

.preview-container {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
}

.preview-image {
  max-width: 100%;
  max-height: 100vh;
  object-fit: contain;
}
</style>
