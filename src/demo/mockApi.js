// 展示模式（VITE_DEMO=true）專用：攔截所有 axios 請求，改回傳假資料，
// 讓作品可以在 GitHub Pages 上獨立試玩，不會連到任何真實後端。
// 一般開發與正式建置不會啟用，原本的行為完全不變。
import axios from 'axios'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

const CHAT_REPLIES = [
  { keys: ['樓', 'floor', '在哪', '位置'], answer: '各品牌的樓層位置可以在「品牌導覽」查看，點選品牌後會顯示所在樓層與介紹。' },
  { keys: ['時間', '營業', 'hour', 'open'], answer: '展示版的營業時間為 **每日 11:00 – 21:30**（假資料）。' },
  { keys: ['停車', 'park'], answer: '展示版：本館地下 B1–B3 提供停車，消費可折抵停車費（假資料）。' },
  { keys: ['推薦', 'recommend', '買'], answer: '可以試試「推薦」功能，拍照後系統會依照你的風格推薦品牌與商品。' },
  { keys: ['貼圖', 'sticker', '拍照', '照片'], answer: '「拍貼」功能可以拍一張照片並加上貼紙，完成後掃描 QR code 下載。' },
]

function chatAnswer(question = '') {
  const q = String(question).toLowerCase()
  const hit = CHAT_REPLIES.find((r) => r.keys.some((k) => q.includes(k)))
  return hit
    ? hit.answer
    : `這是**展示版**的聊天機器人，回答都是預先寫好的假資料。\n\n你可以試著問我：樓層、營業時間、停車、推薦或拍貼。`
}

// 拍貼 QR code 指向展示站本身
const demoUrl = () => location.href.split('#')[0]

function route(config) {
  const url = `${config.baseURL || ''}${config.url || ''}`
  if (url.includes('/get_chatbot_answer')) {
    return {
      data: {
        answer: chatAnswer(config.params?.question),
        record_id: `demo-${Date.now()}`,
        session_id: 'demo-session',
      },
    }
  }
  if (url.includes('/update_rating')) return { message: 'ok' }
  if (url.includes('/banner')) return []
  if (url.includes('/recommend/user')) return []
  if (url.includes('/upload_camera') || url.includes('/sending_email')) return demoUrl()
  if (url.includes('/click/')) return { message: 'ok' }
  return {}
}

if (import.meta.env.VITE_DEMO === 'true') {
  axios.defaults.adapter = async (config) => {
    await delay(300)
    const data = route(config)
    console.info('[demo] 假資料回應', config.method, config.url, data)
    return { data, status: 200, statusText: 'OK', headers: {}, config, request: {} }
  }
}
