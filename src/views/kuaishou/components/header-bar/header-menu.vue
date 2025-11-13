<template>
  <el-menu
    :default-active="activeIndex"
    class="header-menu"
    mode="horizontal"
    :ellipsis="false"
    background-color="transparent"
    @select="handleSelect"
  >
    <el-menu-item index="1"> 首页 </el-menu-item>
    <el-sub-menu index="2">
      <template #title> 榜单 </template>
      <el-menu-item index="2-1"> 热销榜 </el-menu-item>
      <el-menu-item index="2-2"> 新兴榜 </el-menu-item>
      <el-menu-item index="2-3"> 潜力榜 </el-menu-item>
      <el-menu-item index="2-4"> 好货榜 </el-menu-item>
    </el-sub-menu>
    <el-menu-item index="3"> 选品库 </el-menu-item>
  </el-menu>
</template>

<script setup>
const router = useRouter()
const route = useRoute()

// 使用computed属性根据当前路由动态计算激活菜单项
const activeIndex = computed(() => {
  // 如果不在商品榜单页面，返回其他默认激活项
  if (route.name !== 'ksRank') {
    return getDefaultActiveIndex()
  }

  // 根据rank_type参数设置不同的激活菜单项
  const rankType = Number(route.query.rank_type)

  switch (rankType) {
    case 3:
      return '2-1' // 7日热销榜
    case 1:
      return '2-2' // 昨日新兴榜
    case 2:
      return '2-3' // 3日潜力榜
    case 4:
      return '2-4' // 历史好货榜，如果存在这个菜单项
    default:
      return '2-1' // 默认值
  }
})

// 获取默认激活菜单项的函数
const getDefaultActiveIndex = () => {
  // 根据其他路由名称返回对应的激活菜单项
  switch (route.name) {
    case 'ksHome':
      return '1'
    case 'ksRank':
      return '2-1'
    case 'ksLibrary':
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
      router.push({ name: 'ksHome' })
      break
    case '2-1':
      router.push({ name: 'ksRank', query: { rank_type: 3 } })
      break
    case '2-2':
      router.push({ name: 'ksRank', query: { rank_type: 1 } })
      break
    case '2-3':
      router.push({ name: 'ksRank', query: { rank_type: 2 } })
      break
    case '2-4':
      router.push({ name: 'ksRank', query: { rank_type: 4 } })
      break
    case '3':
      router.push({ name: 'ksLibrary' })
      break
    // 其他菜单项的处理...
  }
}
</script>

<style scoped lang="scss"></style>
