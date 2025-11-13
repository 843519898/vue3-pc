<template>
  <div class="absolute left-0 top-0 bottom-0 right-0">
    <div
      v-if="allowSlidePrev"
      class="cursor-pointer absolute left-0 top-0 bottom-0 w-33 z-1000 flex flex-col items-center justify-center"
      style="background: linear-gradient(90deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%)"
      @click="clickLeft"
    >
      <div class="bg-white w-14 h-14 rounded-full flex items-center pl-1.5">
        <img src="@cdn?8f00d9827692" class="w-9 h-9" alt="" />
      </div>
    </div>
    <swiper
      :modules="modules"
      :slides-per-view="'auto'"
      :space-between="8"
      @active-index-change="activeIndexChange"
      @swiper="initSwiper"
    >
      <swiper-slide
        v-for="(item, index) in iconList"
        :key="index"
        style="width: 215px; height: 100%"
      >
        <div
          class="relative flex cursor-pointer items-center rounded-12 bg-cover text-16 font-600"
          @click="clickItem(item)"
        >
          <img
            :src="item.martet_img"
            alt=""
            class="easy relative top-0 h-full w-214 transition-top duration-400 hover:-top-5"
          />
        </div>
      </swiper-slide>
    </swiper>
    <div
      v-if="allowSlideNext"
      class="cursor-pointer absolute right-0 top-0 bottom-0 w-33 z-10 flex flex-col items-center justify-center"
      style="background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, #ffffff 97.5%)"
      @click="clickRight"
    >
      <div class="bg-white w-14 h-14 rounded-full flex items-center pl-1.5">
        <img src="@cdn?21420848664c" class="w-9 h-9" alt="" />
      </div>
    </div>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue'

import { openWindow } from '@/router/index.js'

import 'swiper/css'
import { setUrlParams } from '@/utils/tools'

export default {
  name: 'BannerList',
  components: {
    Swiper,
    SwiperSlide
  },
  props: ['banners'],
  data() {
    return {
      allowSlidePrev: false,
      allowSlideNext: false,
      swiper: null,
      modules: [],
      bgList: [
        resolveCDN('@cdn?e7982cfa9f51'),
        resolveCDN('@cdn?f7b1c64fa8f9'),
        resolveCDN('@cdn?4711d38717f1'),
        resolveCDN('@cdn?e7982cfa9f51'),
        resolveCDN('@cdn?f7b1c64fa8f9')
      ]
    }
  },
  computed: {
    iconList() {
      return this.banners || []
    }
  },
  methods: {
    initSwiper(v) {
      this.swiper = v
    },
    openMore() {
      openWindow({
        name: 'xhsHotColumn'
      })
    },
    clickItem(item) {
      if (item.jump_link_pc) {
        let url = setUrlParams(item.jump_link_pc, 'trackIndex', 0)
        window.open(url, 'blank')
      }
    },
    getSEOLink(url) {
      return url
    },
    clickLeft() {
      this.swiper?.slidePrev()
    },
    clickRight() {
      this.swiper?.slideNext()
    },
    activeIndexChange() {
      this.allowSlideNext = this.swiper.length > 5
      this.allowSlidePrev = this.swiper.activeIndex > 0 && this.swiper.length > 5
    }
  }
}
</script>

<style scoped lang="scss">
.fadeInUp {
  animation-name: fadeInUp;
}
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(-5px);
  }

  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
