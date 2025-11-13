<template>
  <div class="xhs-hearder-menu">
    <el-menu
      :default-active="activeIndex"
      class="header-menu"
      mode="horizontal"
      :ellipsis="false"
      background-color="transparent"
      @select="handleSelect"
    >
      <el-menu-item index="1">首页</el-menu-item>
      <!-- <el-sub-menu index="2">
      <template #title>榜单</template>
      <el-menu-item index="2-1">商品榜</el-menu-item>
      <el-menu-item index="2-2">笔记榜</el-menu-item>
      <el-menu-item index="2-3">直播榜</el-menu-item>
      <el-menu-item index="2-4">买手榜</el-menu-item>
    </el-sub-menu> -->
      <el-menu-item index="3"> 选品库 </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
const router = useRouter()
const route = useRoute()

// 使用computed属性根据当前路由动态计算激活菜单项
const activeIndex = computed(() => {
  // 如果不在商品榜单页面，返回其他默认激活项
  if (route.name !== 'xhsRank') {
    return getDefaultActiveIndex()
  }

  // 根据rank_type参数设置不同的激活菜单项
  const bring_type = route.query.bring_type
  switch (bring_type) {
    case '0':
      return '2-1' // 商品
    case '1':
      return '2-2' // 笔记
    case '3':
      return '2-3' // 直播
    case 'author':
      return '2-4' // 买手
    default:
      return '2-1' // 默认值
  }
})

// 获取默认激活菜单项的函数
const getDefaultActiveIndex = () => {
  // 根据其他路由名称返回对应的激活菜单项
  switch (route.name) {
    case 'xhsHome':
      return '1'
    case 'xhsRank':
      return '2-1'
    case 'xhsLibrary':
      return '3'
    default:
      return '-1' // 默认首页
  }
}

// 处理菜单选择事件
const handleSelect = (key, keyPath) => {
  console.log(key, keyPath)

  // 根据选择的菜单项跳转到对应路由
  switch (key) {
    case '1':
      router.push({ name: 'xhsHome' })
      break
    case '2-1':
      router.push({ name: 'xhsRank', query: { bring_type: 0, rank_type: 3 } })
      break
    case '2-2':
      router.push({ name: 'xhsRank', query: { bring_type: 1, rank_type: 1 } })
      break
    case '2-3':
      router.push({ name: 'xhsRank', query: { bring_type: 3, rank_type: 3 } })
      break
    case '2-4':
      router.push({ name: 'xhsRank', query: { bring_type: 'author', rank_type: 1 } })
      break
    case '3':
      router.push({ name: 'xhsLibrary' })
      break
    // 其他菜单项的处理...
  }
}
</script>

<style lang="scss">
.xhs-hearder-menu {
  .el-menu-item {
    padding: 0 !important;
    margin-right: 20px !important;
    &:hover {
      background: unset !important;
    }

    &:active {
      background: unset !important;
    }

    &:focus {
      background: unset !important;
    }
  }
}
</style>
