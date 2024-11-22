<template>
  <div
    class="chat-box-container"
    v-for="data in chatBoxDataList"
    :key="data?.question"
    ref="chatBoxRef"
  >
    <!--問題條-->
    <ul class="question-row">
      <li class="chat-box-answer">
        <p v-html="marked.parse(formattedText(formatNumberList(data?.question)))"></p>
        <div class="user-avatar-wrap">
          <img :src="userAvatar" alt="使用者大頭貼" class="user-avatar-img" />
        </div>
      </li>
    </ul>
    <!--機器人回應row card-->
    <ul class="chatbot-response-row">
      <li class="chat-box-answer">
        <div class="robot-avatar">
          <img :src="robotAvatar" alt="小三寶大頭貼" />
        </div>
        <span class="carnet" v-if="data?.showCarnet"></span>
        <pre v-html="data?.answer" v-else></pre>
      </li>
      <!-- <li class="response-feedback" v-if="data?.finishedType && !data?.hasFeedback">
        <span v-html="data?.robotResponse?.ask"></span>
        <Rating v-model="data.star" :stars="4" class="rating" @click.prevent="clickStar(data)">
          <template #onicon="{ value }">
            <img :src="starOpen" height="24" width="24" v-if="value !== data.star" />
            <img :src="starOpen" height="24" width="24" v-else-if="!data?.showStarGif" />
            <img :src="starGif" height="24" width="24" v-else-if="data?.showStarGif" />
          </template>
          <template #officon>
            <img :src="starClose" height="24" width="24" />
          </template>
        </Rating>
      </li> -->
      <li
        v-if="data?.finishedType && data?.hasFeedback"
        class="finish-feedback"
        v-html="data?.robotResponse?.res"
      ></li>
      <li class="feedback-contact-us" v-if="data?.hasFeedback">
        <button
          v-html="data?.robotResponse?.button"
          @click="trackClickRobot('您可以選擇聯絡我們')"
        ></button>
      </li>
    </ul>
  </div>
</template>
<script setup>
import { ref, watch } from 'vue'
import { getChatBotResponse, postResponseRating } from '../api/apiChatBot'
import { postChatBotContactClick } from '../api/apiClickTrack'
//markdown套件
import { marked } from 'marked'

import Rating from 'primevue/rating'

//picture
import robotAvatar from '../assets/chatbot/chat_bot_avatar.svg'
import userAvatar from '../assets/chatbot/question_avatar.svg'
import starOpen from '../assets/chatbot/star_open.svg'
import starClose from '../assets/chatbot/star_close.svg'
import starGif from '../assets/chatbot/star.gif'

const emits = defineEmits(['TypeStatus', 'scrollToBottom'])
const props = defineProps({
  //問題
  question: {
    type: Object
  }
})

// 機器目前正在回應的問題id------------------
const activeResponseTypeId = ref(0)

// 問答資料集------------------
const chatBoxDataList = ref([
  // {
  //   id: 1,
  //   question: '西門最近有什麼活動',
  //   answer:
  //     '嗨！西門商圈一年四季都熱鬧非凡！',
  //   value: '75%',
  //   finishedType: false, //是否完成打字回應
  //   record_id: '6694ea5961d0aabe0fbd9076'
  // }
])
// 問答卡片DOM ref
const chatBoxRef = ref([])

let link =
  'https://docs.google.com/forms/d/e/1FAIpQLSc63PkiCXwACDuHleBNVnEq9iBlYioXgISByzmnS7AnBI-MIQ/viewform'

// 特殊段落文字粗體---------------------------
function formattedText(fullText) {
  // Define the word you want to make bold
  const keyword = ['西門', '景點', '交通', '活動']
  // Use a regular expression to find the keyword and wrap it with <strong> tags
  let result_text = fullText
  keyword.forEach((word) => {
    const regex = new RegExp(`(${word})`, 'g')
    result_text = result_text.replace(regex, `<strong>${word}</strong>`)
  })
  return result_text
}

/**
 * 當文本有數字條列式的時，要處裡避免被markdown套件解構成
 * @param {String} fullText 原始文本
 * @description 例如："1. 西門町"會解構成<ol><li>西門町</li></ol>
 */
function formatNumberList(fullText) {
  // 正規表達式匹配數字後面直接跟著小數點和空格
  const regex = /(\d+)\.\s/g

  let modifiedString = fullText
  let match

  // 使用正則表達式搜尋匹配的模式
  while ((match = regex.exec(fullText)) !== null) {
    //發現有數字條列方式
    const position = match.index + match[1].length + 1 // 加1是因為需要在點後面插入

    // 在小數點後面插入指定的字串
    modifiedString = modifiedString.slice(0, position) + '<!-- -->' + modifiedString.slice(position)
  }

  return modifiedString
}

// 替換回答答案url為a tag超連結------------
// function convertUrlsToLinksHtml(text) {
//   const split_text = text?.split(' ')
//   let result = ''
//   split_text.forEach((paragraph, index) => {
//     paragraph = convertUrlsToLinks(paragraph)
//     if (index) result += ` ${paragraph}`
//     else result += paragraph
//   })
//   return result
// }

// element scroll to visible
// function scrollToBeVisible(ele, container) {
//   // 目標元素
//   const eleTop = ele.offsetTop
//   const eleBottom = eleTop + ele.clientHeight
//   // 父層容器
//   const containerScrollBarTop = container.scrollTop // 捲軸離頂部距離
//   const containerTotalBottom = containerScrollBarTop + container.clientHeight

//   // 目標元素距離頂部小於轉軸高度 代表仍在可視範圍 scrollToTop
//   if (eleTop < containerScrollBarTop) {
//     // Scroll to the top of container
//     container.scrollTop -= containerScrollBarTop - eleTop
//   } else if (eleBottom > containerTotalBottom) {
//     // Scroll to the bottom of container
//     container.scrollTop += eleBottom - containerTotalBottom
//   }
// }

// 偵測是否有新問題輸入-------------------------
watch(
  () => props.question,
  async (newVal) => {
    console.log('有新問題', newVal?.text)
    emits('TypeStatus', true)

    const robotResponse = returnRobotResponse(newVal?.text)
    chatBoxDataList.value.push({
      id: activeResponseTypeId.value + 1,
      question: newVal?.text,
      answer: '',
      showCarnet: true, //顯示打字機閃爍效果
      finishedType: false, //是否完成打字
      robotResponse: robotResponse //回應的資料
    })
    // 問答集資料索引id-----------------
    activeResponseTypeId.value = activeResponseTypeId.value + 1
    
    const response = await getChatBotResponse(newVal?.text)
    //根據id，找到指定的問答集，並將機器人回應寫入
    addWord(response?.data?.data)
  }
)

/**
 * 打字機效果
 * @param {Object} response 機器人回應的資料
 */
function addWord(response) {
  if (!response?.answer) {
    //沒有回應內容
    console.warn('沒有機器人回應')
    noRobotResponse()
    return
  }
  const { answer, record_id } = response

  //根據id找到指定的問答集
  const targetObj = chatBoxDataList.value.find((item) => item?.id === activeResponseTypeId.value)
  targetObj.record_id = record_id || '' //回應的id
  targetObj.hasFeedback = false //是否有評價星等
  targetObj.star = 3 //預設星等
  delete targetObj.showCarnet //關閉打字機閃爍效果

  //解構markdown
  let parseText = answer
  parseText = marked.parse(parseText)

  for (let i = 0; i < parseText.length; i++) {
    setTimeout(() => {
      targetObj.answer += parseText[i]
      if (i === parseText.length - 1) {
        //當最後一個字打完，將問答集狀態改為true
        targetObj.finishedType = true
        emits('TypeStatus', false)
      }
      emits('scrollToBottom')
    }, 50 * i)
  }
}

/**
 * 當api沒有回傳機器人回答時的處裡
 * @description 要將最後一筆問答集finished改為true
 */
function noRobotResponse() {
  const lastData = Object.values(chatBoxDataList.value)[chatBoxDataList.value.length - 1]
  lastData.finishedType = true
  lastData.hasFeedback = false //是否有評價星等
  lastData.star = 3 //預設星等
  delete lastData.showCarnet //關閉打字機閃爍效果
  emits('TypeStatus', false)
}

/**
 * 評價星等
 * @param {Object} data 指定的問答集
 * @description 等一定秒數之後再關閉星等
 */
function clickStar(data) {
  //如果沒有評價星等，则改為預設3
  if (data.star === null) {
    data.star = 3
  }
  //顯示星星gif
  data.showStarGif = true

  postResponseRating(data?.record_id, data?.star)
  setTimeout(() => {
    delete data.showStarGif //關閉星星gif
    data.hasFeedback = true
  }, 1300)
}

/**
 * 根據問題的語言種類，回傳相同語言的回應
 * @param {String} question 提出的問題
 * @returns {Object} 機器人的回饋內容
 * @description ask: 請user評星等
 * @description res：user評價完星等的回應
 * @description button：第一個按鈕的html
 */

function returnRobotResponse(question) {
  const isEnglish = new RegExp(/^[a-zA-Z0-9 .,?!'"-]+$/)
  if (isEnglish.test(question)) {
    return {
      ask: `<span class="font-[400]">Do you like the Answer?</span>`,
      res: `<span class="font-[400]">Thank you for feedback</span>`,
      button: `How about&nbsp;<a
              href="${link}"
              target="_blank"
              style="color:white; text-decoration: underline;"
              >contact us</a>`
    }
  } else {
    return {
      ask: `<span>這則回覆對您有幫助嗎？</span>`,
      res: `<span>感謝您的回饋</span>`,
      button: `您可以選擇<a
              href="${link}"
              target="_blank"
              style="color:white; text-decoration: underline; padding:0px;"
              >聯絡我們</a>`
    }
  }
}
/**
 * 追蹤點擊事件，作為後台數據
 * @param {String} type 點擊的種類
 */
function trackClickRobot(type) {
  const traceId = sessionStorage.getItem('traceId') || ''
  postChatBotContactClick(traceId, type)
}
</script>
<style scoped lang="scss">
.chat-box-container {
  width: 100%;
  height: auto;
  color: black;
  @media screen and (min-width: 1440px) {
    padding: 40px 15%;
  }
  &:last-child {
    margin-bottom: 50px;
  }
}
.question-row {
  display: flex;
  flex-direction: column;
  align-items: end;
  padding: 0px 10% 0 7%;
  margin: 50px 0;
  .chat-box-answer {
    border-radius: 4px;
    border: 1px solid #e5e5e5;
    padding: 20px;
    font-size: 18px;
    word-break: break-word;
    width: fit-content;
    user-select: none;
    background-color: #fff;
    position: relative; /*大頭貼錨點*/
  }
  .user-avatar-wrap {
    position: absolute;
    top: -22px;
    right: -15px;
  }
}

.chatbot-response-row {
  display: flex;
  flex-direction: column;
  padding: 0px 7% 0 10%;

  .chat-box-answer {
    border-radius: 4px;
    border: 1px solid #e5e5e5;
    padding: 20px;
    font-size: 18px;
    word-break: break-word;
    width: fit-content;
    user-select: none;
    background-color: #fff;
    position: relative; /*大頭貼錨點*/
    /* 小三寶的回應對話框 */
    :deep(pre) {
      text-wrap: wrap;
      font-family: 'Noto Sans TC', sans-serif;
      font-size: 16px;
      line-height: 24px;
      display: flex;
      flex-direction: column;
      white-space: normal; //會影響行距
      ol {
        padding-left: 20px;
        > li {
          list-style: auto !important;
        }
      }
    }
  }

  .response-feedback {
    height: 24px;
    display: flex;
    color: #9f9f9f;
    font-size: 14px;
    line-height: 14px;
    text-align: center;
    font-weight: 400;
    color: #9f9f9f;
    display: flex;
    align-items: center;
    margin-top: 4px;
  }

  .feedback-contact-us {
    width: fit-content;
    display: flex;
    align-items: start;
    margin-top: 10px;
    button {
      color: white;
      border: 0px solid transparent;
      background-color: var(--color-background-brown);
      font-weight: 400;
      font-size: 16px;
      padding: 3.5px 16px;
      display: flex;
      align-items: center;
      border-radius: 4px;
    }
    a {
      color: white;
      text-decoration: underline;
      padding: 0;
    }
  }

  .finish-feedback {
    color: var(--color-background-brown);
    font-size: 14px;
    font-weight: 400;
    line-height: 16px;
    margin-top: 10px;
  }
}

/* 光標打字效果*/
.carnet {
  display: inline-block;
  width: 10px;
  height: 16px;
  box-sizing: border-box;
  border-bottom: 3px solid #555151;
  animation: blink-caret 0.4s step-end infinite;
}
@keyframes blink-caret {
  from,
  to {
    opacity: 0;
  }

  50% {
    opacity: 1;
  }
}

.robot-avatar {
  position: absolute;
  top: -18px;
  left: -18px;
  img {
    object-fit: contain;
    width: 36px;
    height: 36px;
  }
}

.copy-btn {
  cursor: pointer;
  user-select: all;
}
.text-green {
  color: rgb(44, 196, 70);
}
.copy-btn::after {
  content: url('../assets/clipboard.svg');
  display: inline-block;
  position: relative;
  top: 2px;
  margin-left: 5px;
}
.already-copy::after {
  content: url('../assets/already_copy.svg');
}

.rating {
  color: #ffdc63; /*背景星星顏色*/
  font-size: 20px;
  column-gap: 5px;
  margin-left: 4px;
}

/* RWD 手機字體*/
.question-row,
.chat-box-answer,
.chat-box-typing {
  @media screen and (max-width: 475px) {
    font-size: 16px;
    line-height: 24px;
  }
}

.response-feedback {
  @media screen and (max-width: 475px) {
    font-size: 12px;
  }
}
</style>
