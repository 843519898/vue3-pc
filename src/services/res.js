import { loginErrCodeList } from '@/services/axios'

export default class Res {
  data
  constructor(data) {
    this.data.data = data
    // this.errCode = errCode;
    // this.errMsg = errMsg;
    // this.ResponseDate = ResponseDate;
  }

  static isSuccess(res) {
    return res.data.errCode === 0
  }

  static isAuthorizationFailed(res) {
    return loginErrCodeList.includes(res.data.errCode)
  }
}

export function newErrResponse(code, msg, data) {
  const res = new Res({})
  res.data.errCode = code
  res.data.errMsg = msg
  res.data.data = data
  return res
}
