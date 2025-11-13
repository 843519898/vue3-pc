<template>
  <el-config-provider :locale="locale">
    <router-view />
  </el-config-provider>
</template>
<script setup>
import { inject } from 'vue'
import { useUserStore } from '@/stores/user'

const locale = inject('LOCALE')
const route = useRoute()
const userStore = useUserStore()
onMounted(() => {
  window.addEventListener('storage', e => {
    if (e.key === 'token') {
      if (!e.newValue) {
        console.log('检测到token被清除，执行登出操作')
        userStore.logout()
      }
    }
  })
})
watch(
  () => route.name,
  () => {
    if (route.name == 'Introduce') {
      console.log(document.body, '22')
      document.body.classList.add('introduce')
    } else {
      document.body.classList.remove('introduce')
    }
  },
  { immediate: true }
)
function setRem() {
  // 设计稿范围
  const maxWidth = 3840 // 修改最大宽度为3840
  const minWidth = 0

  // 获取当前视口宽度
  const clientWidth = document.documentElement.clientWidth || document.body.clientWidth
  // 限制视口范围
  const width = Math.min(maxWidth, Math.max(minWidth, clientWidth))

  // 更新基准值范围(0px - 8px - 16px - 32px)
  const ultraSize = 32 // 新增3840px宽度下的值
  const maxSize = 16
  const midSize = 8
  const minSize = 0

  let baseSize
  if (width >= 1920) {
    // 1920-3840区间
    baseSize = maxSize + ((width - 1920) * (ultraSize - maxSize)) / (maxWidth - 1920)
  } else if (width >= 375) {
    // 375-1920区间
    baseSize = midSize + ((width - 375) * (maxSize - midSize)) / (1920 - 375)
  } else {
    // 0-375区间
    baseSize = minSize + (width * (midSize - minSize)) / 375
  }

  // 设置 rem
  document.documentElement.style.fontSize = `${baseSize}px`
}
// window.onresize 浏览器被重置大小执行事件
window.onresize = setRem
setRem()
</script>
<style lang="scss">
@use '@/style/base';

:root {
  /* 
  计算过程：
  1. 在1920px宽度时，基准值应该是64px（这样80px = 1.25rem）
  2. 在375px宽度时，基准值应该是32px（这样40px = 1.25rem）
  3. 所以基准值范围是：64px ~ 32px
  
  clamp()参数计算：
  最小值：32px
  最大值：64px
  中间值计算：
  - 斜率：(64 - 32) / (1920 - 375) ≈ 0.020725389
  - 转换为vw：0.020725389 * 100 ≈ 2.07vw
  */
  // font-size: clamp(12px, 0.4vw, 24px);
}

#app {
  font-size: 14px;
  height: 100%;
  position: absolute;
  width: 100%;
  left: 0;
  top: 0;
}

::selection {
  color: #fff;
  background: #2395f1;
}
// // 只在 introduce 页面隐藏滚动条
// body.introduce {
//     &::-webkit-scrollbar {
//         display: none;
//     }
//     -ms-overflow-style: none;
// }
// /* 定义滑块颜色、内阴影及圆角 */
// ::-webkit-scrollbar-thumb {
//   background-color: #40404a;
//   border-radius: 6px;
//   box-shadow: inset 0 0 6px rgb(0 0 0 / 30%);
// }

// // 定义背景色
// ::-webkit-scrollbar {
//   width: 6px; /* 对垂直流动条有效 */
//   height: 6px; /* 对水平流动条有效 */
// }

// /* 定义滚动条的轨道颜色、内阴影及圆角 */
// ::-webkit-scrollbar-track {
//   background-color: var(--bg-color);
//   border-radius: 3px;
//   box-shadow: inset 0 0 6px rgb(0 0 0 / 0%);
// }

// /* 定义右下角汇合处的样式 */
// ::-webkit-scrollbar-corner {
//   background: transparent;
// }
//
</style>
