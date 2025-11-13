export function configBasePath() {
  const ossMode = !!(process.env.npm_config_oss ?? process.env.upload_oss)
  if (!ossMode) {
    return '/'
  }

  switch (process.env.VITE_API_MODE) {
    case 'prod':
      return 'https://cdn-static.chanmama.com/sub-module/chanxuan/cx-clip-tool'
    case 'stage':
      return 'https://cmm-noprod-stage.oss-cn-shanghai.aliyuncs.com/sub-module/chanxuan/cx-clip-tool'
    case 'test':
      return '//cmm-noprod-test.oss-cn-shanghai.aliyuncs.com/sub-module/chanxuan/cx-clip-tool'
    default:
      return '/'
  }
}
