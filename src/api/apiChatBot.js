import axios from 'axios'

const BASE_URL = 'https://a7axno5bz6fysmtpoun52rlrx40scjuq.lambda-url.ap-northeast-1.on.aws/api/breeze-nanshan/bot'

/**
 * 送出問題
 * @param {String} question 問題
 * @description 裝置第一次使用聊天機器人的時候，call完此api才會取得session_id，並存到localStorage
 * @description session_id。辨別裝置種類的id
 */
export async function getChatBotResponse(question) {
  const session_id = localStorage.getItem('session_id') || ''

  if (localStorage.getItem('session_id') !== undefined) {
    console.log('取得session_id:', localStorage.getItem('session_id'))
  }

  try {
    const res = await axios.get(BASE_URL + `/get_chatbot_answer`, {
      params: {
        question: question,
        session_id: session_id
      }
    })
    console.log('聊天機器人回應成功', res)

    //更新session_id
    localStorage.setItem('session_id', res.data.data.session_id)
    console.log('session_id:', res.data.data.session_id)
    return res
  } catch (err) {
    console.log('聊天機器人回應錯誤', err)
  }
}

/**
 * 更新指定的回答星等
 * @param {String} id 機器人回答的id
 * @param {Number} rating 星等
 * @returns
 */
export async function postResponseRating(id, rating) {
  try {
    const formData = new FormData()
    formData.append('record_id', id)
    formData.append('rating_value', rating)
    const res = await axios.post(BASE_URL + `/update_rating`, formData)
    console.log('傳送回應評級成功', res)
    return res
  } catch (err) {
    console.log('評級回應錯誤', err)
  }
}
