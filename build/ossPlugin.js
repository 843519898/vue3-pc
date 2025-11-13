import VitePluginOss from 'vite-plugin-oss'

export function OSSPlugin() {
  const plugins = []
  const ossMode = !!(process.env.npm_config_oss ?? process.env.upload_oss)
  if (!ossMode) {
      return []
  }
  const cicdConf = getCICDConfigs()
  let accessKeyId = cicdConf.CMM_ACCESS_KEY_ID
  let accessKeySecret = cicdConf.CMM_ACCESS_KEY_SECRET
  let bucket = cicdConf.CMM_BUCKET
  switch (process.env.VITE_API_MODE) {
    case 'test':
      accessKeyId = cicdConf.CMM_TEST_ACCESS_KEY_ID
      accessKeySecret = cicdConf.CMM_TEST_ACCESS_KEY_SECRET
      bucket = cicdConf.CMM_TEST_BUCKET
      break
    case 'stage':
      accessKeyId = cicdConf.CMM_STAGE_ACCESS_KEY_ID
      accessKeySecret = cicdConf.CMM_STAGE_ACCESS_KEY_SECRET
      bucket = cicdConf.CMM_STAGE_BUCKET
      break
    case 'prod':
    default:
      accessKeyId = cicdConf.CMM_ACCESS_KEY_ID
      accessKeySecret = cicdConf.CMM_ACCESS_KEY_SECRET
      bucket = cicdConf.CMM_BUCKET
  }
  const isTestMode = !!process.env.npm_config_osstest

  plugins.push(
    VitePluginOss.default({
      from: './dist/**', // 上传那个文件或文件夹
      dist: '/sub-module/chanxuan/cx-clip-tool', // 需要上传到oss上的给定文件目录
      accessKeyId,
      accessKeySecret,
      bucket,
      region: 'oss-cn-shanghai',
      test: isTestMode, // 测试，可以在进行测试看上传路径是否正确, 打开后只会显示上传路径并不会真正上传。默认false
      // 因为文件标识符 "\"  和 "/" 的区别 不进行 setOssPath配置,上传的文件夹就会拼到文件名上, 丢失了文件目录,所以需要对setOssPath 配置。
      setOssPath: filePath => {
        let index = filePath.lastIndexOf('dist')
        let Path = filePath.substring(index + 4, filePath.length)
        return Path.replace(/\\/g, '/')
      }
    })
  )
  return plugins
}

function getCICDConfigs() {
  return cicdConfJson
}