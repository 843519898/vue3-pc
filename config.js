export default {
  appId: ['prod', 'stage'].includes(process.env.VUE_APP_MODE) ? 10054 : 10054
}
