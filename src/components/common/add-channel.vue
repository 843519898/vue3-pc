<template>
  <div />
</template>

<script>
import { includes, split } from 'ramda'
import { v4 as uuidv4 } from 'uuid'

import { ad_channelRecord } from '@/services/modules/common.js'
import { gc, sc } from '@/utils/storage'

import { getReferAdapterIframe } from '@/../cmm-common-lib/sem/solve-iframe-mode-refer'
import { isAdLinkV1 } from '@/../cmm-common-lib/sem/tools'

export default {
  name: 'AddChannel',
  data() {
    return {
      advertising_url: ''
    }
  },
  mounted() {
    this.init()
    this.initSem()
  },
  methods: {
    init() {
      this.advertising_url = window.location.href
      const l = split('?', this.advertising_url)
      const flag = includes('=', this.advertising_url)
      if (l.length > 1 && !flag) {
        if (!gc('addChanel')) {
          sc('addChanel', uuidv4())
        }
        this.addChanel()
      }
    },
    async addChanel() {
      try {
        const { advertising_url } = this
        const {
          data: { errCode, errMsg }
        } = await ad_channelRecord({
          id: gc('addChanel'),
          advertising_url,
          report_type: 1
        })
        if (errCode != 0) {
          console.log(errMsg)
          // this.$message.error(errMsg)
          return
        }
      } catch (e) {
        console.log(e)
      }
    },
    initSem() {
      const url = window.location.href
      if (isAdLinkV1(url)) {
        getReferAdapterIframe().then(data => {
          sc('SEM_REFERRER', data?.referrer)
          sc('SEM_HREF', data?.href)
        })
      }
    }
  }
}
</script>

<style scoped></style>
