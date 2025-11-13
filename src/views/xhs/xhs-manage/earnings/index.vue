<template>
  <BoardFrame>
    <Earnings />
  </BoardFrame>
</template>

<script>
import BoardFrame from '@/views/xhs/components/pallet/board-frame.vue'
import Earnings from './earnings.vue'

export default {
  name: 'PalletBoardFrame',
  components: {
    BoardFrame,
    Earnings
  },
  computed: {
    pureView() {
      let v = this.$route?.query?.pureView
      if (v) {
        v = JSON.parse(v)
      }
      return !!v
    }
  }
}
</script>
