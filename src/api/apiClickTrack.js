import axios from 'axios'
import moment from 'moment'
import 'moment-timezone'
import getTraceId from '../js/getTraceId.js'

const BASE_URL = 'https://ssp-dev.retailing-data.net/api/ximen/click'

/**
 * 紀錄點擊冷知識區域的事件
 * @param {String} id trace_id
 * @param {String} type 種類
 * @description 如果click下一頁的按鈕，則type = "next"
 * @description 如果click語言種類，則type = "language"
 * @returns
 */
export async function postTriviaClick(id, type) {
  const TaiwanTime = moment().tz('Asia/Taipei').format()
  const body = {
    trace_id: id || '',
    category: type || '',
    create_at: TaiwanTime,
    click_options: {}
  }
  try {
    const res = await axios.post(BASE_URL + `/trivia`, body)
    console.log('紀錄冷知識點擊事件傳送成功', res)
    return res
  } catch (err) {
    console.log('紀錄冷知識點擊事件傳送錯誤', err)
    handleError(err)
  }
}

/**
 * 紀錄首頁點擊事件
 * @param {String} id trace_id
 * @param {String} category 景點名稱
 * @returns
 */
export async function postHomePageClick(id, category) {
  const TaiwanTime = moment().tz('Asia/Taipei').format()
  try {
    const res = await axios.post(BASE_URL + `/homepage`, {
      trace_id: id,
      category: category,
      create_at: TaiwanTime,
      click_options: {}
    })
    console.log('傳送紀錄首頁點擊事件成功', res)
    return res
  } catch (err) {
    console.warn('傳送紀錄首頁點擊事錯誤', err)
    handleError(err)
  }
}

/**
 * 紀錄聊天機器人的點擊事件
 * @param {String} id trace_id
 * @param {String} category
 * @returns
 */
export async function postChatBotContactClick(id, category) {
  const TaiwanTime = moment().tz('Asia/Taipei').format()
  try {
    const res = await axios.post(BASE_URL + `/qa_bot`, {
      trace_id: id,
      category: category,
      create_at: TaiwanTime,
      click_options: {}
    })
    console.log('傳送聊天機器人-聯絡點擊事件成功', res)
    return res
  } catch (err) {
    console.log('傳送聊天機器人-聯絡點擊事件錯誤', err)
    handleError(err)
  }
}

//針對錯誤訊息的處裡
function handleError(err) {
  switch (err.response.status) {
    case 400:
    case 422:
      //trace_id有問題，必須重新取得
      getTraceId()
      break

    default:
      break
  }
}
