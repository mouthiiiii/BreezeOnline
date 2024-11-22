/**
 * 取得使用者的id
 * @description 當前台閒置一定秒數之後，會重新取得
 * @description 聊天機器人頁面只需要取得一次
 */
export default function getTraceId() {
  const uuid = self.crypto.randomUUID()
  sessionStorage.setItem('traceId', uuid)
  console.log('取得traceId', uuid)
}
