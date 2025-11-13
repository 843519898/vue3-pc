<template>
  <div class="mt-20 mb-20 flex gap-16">
    <!-- <div
      class="pt-3px pb-10px bg-#fff rounded-12px overflow-hidden flex items-center justify-items-center"
    >
      <div
        v-for="(item, index) in toolsIconList"
        :key="index"
        class="group flex-col-center cursor-pointer w-71"
        @click="clickItem(item)"
      >
        <el-popover
          :disabled="!item.tip_img"
          popper-class="min-w-auto rounded-8 border-none px-0 py-4"
          placement="top"
          :width="item.description ? 130 : 114"
          trigger="hover"
          append-to-body
        >
          <template #reference>
            <div class="group relative h-full w-full flex-center-col">
              <div class="h-42 w-42 flex-center rounded-13">
                <img
                  :src="item.martet_img"
                  alt=""
                  class="h-42 w-42 group-hover:animate-bounce-in animate-duration-1200!"
                />
              </div>
              <div class="line-clamp-1 text-12 text-#111">{{ item.name }}</div>
              <img
                v-if="item.tag_img"
                :src="item.tag_img"
                alt=""
                class="absolute max-h-25 max-w-25 object-contain -right-9 -top-6"
              />
            </div>
          </template>
          <div class="flex flex-col items-center">
            <img :src="item.tip_img" alt="" class="h-104 w-104" />
            <div
              v-if="item.description"
              class="text-center text-11 text-#666"
              v-html="dealLine(item.description)"
            />
          </div>
        </el-popover>
      </div>
    </div> -->
    <div class="flex-1 relative overflow-hidden w-full h-72">
      <BannerList :banners="state.banners" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted } from 'vue'

import { getNewindexXhs } from '@/services/modules/xhs/column.js'

import BannerList from './banner-list.vue'

const router = useRouter()

// const toolsIconList = [
//   {
//     martet_img: resolveCDN('@cdn?371587840e0a'),
//     name: '热销榜',
//     route: { name: 'xhsRank', query: { bring_type: 0, rank_type: 3 } }
//   },
//   {
//     martet_img: resolveCDN('@cdn?bb18c9a87a45'),
//     name: '选品库',
//     route: { name: 'xhsLibrary' }
//   },
//   {
//     martet_img: resolveCDN('@cdn?04dce0bdfc41'),
//     name: '买手榜',
//     route: { name: 'xhsRank', query: { bring_type: 'author', rank_type: 1 } }
//   },
//   {
//     martet_img: resolveCDN('@cdn?5a6bfb83abd2'),
//     name: '笔记榜',
//     route: { name: 'xhsRank', query: { bring_type: 1, rank_type: 1 } }
//   },
//   {
//     martet_img: resolveCDN('@cdn?5403b08441c0'),
//     name: '高佣榜',
//     route: { name: 'xhsRank', query: { bring_type: 0, rank_type: 5 } }
//   },
//   {
//     martet_img: resolveCDN('@cdn?6e1de03cffca'),
//     name: '新兴榜',
//     route: { name: 'xhsRank', query: { bring_type: 0, rank_type: 1 } }
//   },
//   {
//     martet_img: resolveCDN('@cdn?0bedc4c58a39'),
//     name: 'AI文案',
//     tip_img: 'https://cdn-static.chanmama.com/sub-module/static-file/0/1/b2d695e938',
//     description: '一键生成小红书风格文案\\n微信扫一扫'
//   },
//   {
//     martet_img: resolveCDN('@cdn?319d547a4b57'),
//     name: '直播榜',
//     route: { name: 'xhsRank', query: { bring_type: 3, rank_type: 3 } }
//   }
// ]

const state = reactive({
  banners: {}
})

const dealLine = (text: string) => {
  return text.replace(/\\n/g, '<br>')
}

const clickItem = (item: any) => {
  if (item.route) {
    router.push(item.route)
  }
}

const getBanner = async () => {
  try {
    const {
      data: { data }
    } = await getNewindexXhs({})
    console.log(data, 'data')

    state.banners = data.banners
  } catch (error) {
    console.error(error)
  }
}

onMounted(() => {
  getBanner()
})
</script>
