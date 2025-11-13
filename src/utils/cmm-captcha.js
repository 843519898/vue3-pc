import match from 'babel-plugin-proposal-pattern-matching/match'
import Captcha from 'web-slide-verify'

const ENV = 'prod'
/* eslint-disable  @typescript-eslint/no-unused-vars */
let url = match(ENV)(
  (v = 'dev') => 'https://cmm-captcha-test.cds8.cn',
  (v = 'test') => 'https://cmm-captcha-test.cds8.cn',
  (v = 'stage') => 'https://captcha-service.chanmama.com',
  (v = 'prod') => 'https://captcha-service.chanmama.com',
  _ => ''
)

let appid = match(ENV)(
  (v = 'dev') => '2uerYd',
  (v = 'test') => '2uerYd',
  (v = 'stage') => 'CHANJIAN',
  (v = 'prod') => 'CHANJIAN',
  _ => ''
)
/* eslint-enable  @typescript-eslint/no-unused-vars */

export default function CmmCaptcha() {
  return new Promise((resolve, reject) => {
    new Captcha(
      url,
      appid,
      function (data) {
        if (data?.ticket) {
          resolve(data)
        }
      },
      function (msg) {
        console.log(msg)
        reject('close')
      }
    )
  })
}
