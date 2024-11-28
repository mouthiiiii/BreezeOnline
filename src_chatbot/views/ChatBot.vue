<template>
    <div class="chat-bot-container">
      <div class="header">
        <img src="../assets/breeze-logo.png" alt="" class="header-logo" />
        <img
          :src="threeDots"
          alt="三個點"
          class="contact_img d-none d-xs-block"
          @click="isShowContactUs = !isShowContactUs"
        />
        <div
          ref="dropdown"
          class="contact_us_btn-xs d-none d-xs-flex"
          :style="{ color: subwayCallColor === '#FFFFFF' ? '#FFFFFF':'black',
            backgroundColor: subwayCallColor === '#FFFFFF' ? '#67D5D9':'#FFFFFF'
          }"
          v-show="isShowContactUs"
          @touchstart="handleContactStart"
          @touchend="handleContactEnd"
          @click="trackClickRobot('聯絡我們')"
        >
          <SVGSubwayCall :color="subwayCallColor" />
          
          <a :href="`${link}`" target="_blank" class="contact_tag" :style="{ color: subwayCallColor === '#FFFFFF' ? '#FFFFFF':'black'
          }">聯絡我們</a>
        </div>
        <div
          ref="dropdown"
          class="contact_us_btn d-xs-none"
          :style="{ color: subwayCallColor === '#FFFFFF' ? '#FFFFFF':'black',
            backgroundColor: subwayCallColor === '#FFFFFF' ? '#67D5D9':'#FFFFFF'
          }"
          @touchstart="handleContactStart"
          @touchend="handleContactEnd"
          @click="trackClickRobot('聯絡我們')"
        >
          <SVGSubwayCall :color="subwayCallColor" />
          <a :href="`${link}`" target="_blank" class="contact_tag" :style="{ color: subwayCallColor === '#FFFFFF' ? '#FFFFFF':'black'}">聯絡我們</a>
        </div>
      </div>
      <div class="response-container" ref="responseContainer">
        <div class="bg-ximen">
          <!-- <img :src="ximen_x_small" alt=""> -->
        </div>
        <!------------初始畫面客服機器人導覽------------------>
        <ChatBotIntro
          class="chatbot_intro"
          v-if="isShowChatBot"
          @submitQuestion="(question) => handleIntroQuestion(question)"
          @TypeStatus="(boolean) => (isTyping = boolean)"
        ></ChatBotIntro>
        <!------------問答回應條------------------>
        <ChatResponseLists
          :question="answer_question"
          @TypeStatus="(boolean) => (isTyping = boolean)"
          @scrollToBottom="scrollToBottom()"
        ></ChatResponseLists>
      </div>
      <ul class="input-questions-container">
        <!-- <li class="hint-text" v-if="isShowChatBot">或使用下方輸入框輸入你的問題</li> -->
        <li class="user-input-wrap">
          <button class="speech-icon-wrap" ref="speechButton">
            <iconSpeech :isActive="isOpenMicrophone" @click="openMicrophone" />
          </button>
          <input
            ref="inputSearch"
            type="text"
            class="user-input"
            placeholder="Ask me anything."
            v-model="inputValue"
          />
        </li>
        <img
          class="send-icon"
          :src="sendIcon"
          alt="發送按鈕"
          @touch="sendQuestion"
          @click="sendQuestion"
        />
      </ul>
    </div>
  </template>
  
  <script setup>
  import ChatBotIntro from '../components/ChatBotIntro.vue'
  import ChatResponseLists from '../components/ChatResponseLists.vue'
  import { ref } from 'vue'
  import { postChatBotContactClick } from '../api/apiClickTrack'
  import { onClickOutside } from '@vueuse/core'
import '../assets/main.css'

  
  //picture
  import SVGSubwayCall from '../assets/SVGSubwayCall.vue'
  import sendIcon from '../assets/user_input_arrow.svg'
  import threeDots from '../assets/contact_dot_btn.svg'
  import iconSpeech from '../components/icons/iconSpeech.vue'
//   import titleIcon from '../assets/ximen-LOGO3.png'
//   import ximen_x_small from "../assets/ximen-x-small.jpg"
  
  const isShowContactUs = ref(false)
  const isShowChatBot = ref(true)
  const isOpenMicrophone = ref(false)
  const microStatus = ref(null) //麥克風的狀態
  const inputSearch = ref(null)
  const inputValue = ref('')
  const isTyping = ref(false)
  const answer_question = ref({
    text: ''
  })
  const subwayCallColor = ref('#898888')
  const dropdown = ref(null)
  const speechButton = ref(null)

  const responseContainer = ref(null)
  let link =
    'https://www.breezeonline.com/'
  
  onClickOutside(dropdown, () => {
    isShowContactUs.value = false
  })
  
  //關閉麥克風
  onClickOutside(speechButton, () => {
    isOpenMicrophone.value = false
    if (microStatus.value) {
      microStatus.value.stop()
    }
  })

  function handleContactStart() {
    subwayCallColor.value = '#FFFFFF'
  }
  function handleContactEnd() {
    subwayCallColor.value = '#898888'
  }
  
  // 機器人小助手自動提交問題-----------------
  function handleIntroQuestion(question) {
    answer_question.value = {
      text: question
    }
    isShowChatBot.value = false
  }
  
  function sendQuestion() {
    if (isTyping.value) {
      console.warn('前一個回應尚未打完')
      return
    }
    if (inputValue.value.trim() === '') {
      return
    }
    isShowChatBot.value = false
    console.log('送出的答案', inputValue.value)
    answer_question.value = {
      text: inputValue.value
    }
    inputValue.value = '' //送出清空input
    setTimeout(() => {
      scrollToBottom()
    }, 100);
  }
  
  /**
   * 追蹤點擊事件，作為後台數據
   * @param {String} type 點擊的種類
   */
  function trackClickRobot(type) {
    const traceId = sessionStorage.getItem('traceId') || ''
    postChatBotContactClick(traceId, type)
  }
  
  //開啟語音輸入
  async function openMicrophone() {
    //如果已經開啟麥克，則關閉麥克風
    if (isOpenMicrophone.value === true && microStatus.value) {
      isOpenMicrophone.value = false
      microStatus.value.stop()
      return
    }
    isOpenMicrophone.value = true
    inputSearch.value.focus()
  
    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      // const SpeechRecognitionEvent =
      //   window.SpeechRecognitionEvent || window.webkitSpeechRecognitionEvent;
  
      microStatus.value = new SpeechRecognition()
  
      //microStatus.value.lang = "zh-TW"; // 設置識別語言為繁體中文
      microStatus.value.continuous = true // 持續識別
      microStatus.value.interimResults = false // 返回臨時結果
      // microStatus.value.maxAlternatives = 1;
  
      microStatus.value.start()
  
      //將辨識結果新增到input，由User手動送出問題
      microStatus.value.onresult = function (event) {
        const index = Object.values(event.results).length - 1
        const lastSentence = event.results[index][0]?.transcript || ''
        inputValue.value = inputValue.value + lastSentence
      }
  
      microStatus.value.onend = function () {
        console.warn('語音識別結束')
        isOpenMicrophone.value = false
      }
  
      //辨識不到聲音之後，5秒後停止辨識
      microStatus.value.onsoundend = () => {
        console.warn('偵測不到任何聲音')
        setTimeout(() => {
          microStatus.value.stop()
        }, 5000)
      }
  
      microStatus.value.onerror = function (event) {
        console.warn('語音識別錯誤:', event.error)
      }
    } catch (error) {
      console.warn('沒有麥克風裝置')
      isOpenMicrophone.value = false
    }
  }
  
  function scrollToBottom() {
    responseContainer.value.scrollTo({
      top: responseContainer.value.scrollHeight,
      behavior: 'smooth'
    })
  }
  </script>
  
  <style scoped lang="scss">
  .chat-bot-container {
    width: 100dvw;
    height: 100dvh;
    padding: 0;
    gap: 0;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 80px 1fr;
  }
  .header {
    border-bottom: 1px solid #00000020;
    display: flex;
    justify-content: end;
    align-items: center;
    padding: 0 28px;
    box-shadow: 0px -4px 12px 0px #00000040;
    background-color: white;
    z-index: 1;
    position: relative;
    .header-logo {
      height: 40px;
      position: absolute;
      left: 24px;
      z-index: 1;
      right: 0;
    }
    .contact_img {
      width: 24px;
      height: 24px;
    }
  }
  
  .contact_us_btn, .contact_us_btn-xs {
    position: absolute;
    height: 40px;
    right: 30px;
    padding: 3px 16px;
    border-radius: 4px;
    border: 1px solid #00000020;
    display: flex;
    align-items: center;
    // justify-content: center;
    background-color: white;
    
    .contact_tag {
      font-size: 16px;
      font-weight: 700;
      color: black;
    }
  }
  .contact_us_btn-xs {
    bottom: -20px;
  }
  
  .response-container {
    display: flex;
    flex-direction: column;
    position: relative;
    overflow-y: auto;
    background-color: white;
    padding-bottom: 103px;
    &::-webkit-scrollbar {
      width: 5px;
    }
    &::-webkit-scrollbar-track {
      border-radius: 0;
    }
    &::-webkit-scrollbar-thumb {
      background: #c4c4c4;
      border-radius: 0px;
    }
    .bg-ximen {
      position: fixed;
      z-index: -1;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
      img {
        filter: blur(5px);
        opacity: 0.2;
        height: calc(100vh);
      }
      @media(min-width:1198.98px) {
        img {
          width: 100%;
          height: auto;
        }
      }
    }
  }
  .chatbot_intro {
    position: fixed;
    top: 30%;
    width: 100%;
    z-index: 3;
  }
  .input-questions-container {
    width: calc(100% - 24px);
    box-shadow: 0px 0px 8px 0px #00000029;
    background-color: #f8f8f8;
    z-index: 1;
    padding: 24px 12px 32px 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 12px;
    position: fixed;
    bottom: 0;
    z-index: 999;
    .user-input-wrap {
      height: 48px;
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      max-width: 1075px;
      border-radius: 50px;
      box-sizing: border-box;
      &:has(.user-input:focus) {
        outline: none;
        border: 1px solid #84DADE;
        box-shadow: 0px 0px 0px 4px #84DADE40;
      }
      .speech-icon-wrap {
        background-color: #fff;
        width: 50px;
        height: 100%;
        border-radius: 40px 0 0 40px;
        border: 1px solid #00000020;
        box-sizing: border-box;
        padding: 5px 0px 0 5px;
      }
      .user-input {
        width: 90%;
        height: 100%;
        bottom: 5%;
        display: flex;
        align-items: center;
        border: 1px solid #00000020;
        border-left: 0;
        border-radius: 0 50px 50px 0;
        box-sizing: border-box;
        color: #333333;
        background-color: #fff;
        font-size: 1rem;
        line-height: 1.2rem;
        word-break: break-word;
        overflow-y: scroll;
        padding: 0 9px;
        flex-grow: 1;
        &:focus {
          outline: none; /*清除預設的focus樣式*/
          border-left: none;
        }
        &::-webkit-input-placeholder {
          color: #cccccc;
        }
      }
    }
    .send-icon {
      width: 32px;
      height: 32px;
      cursor: pointer;
    }
  }
  .hint-text {
    width: 100%;
    position: absolute;
    top: -32px;
    left: 0;
    font-size: 16px;
    font-weight: 700;
    line-height: 23px;
    text-align: center;
    color: #9f9f9f;
    letter-spacing: 3.2px;
  }
  .d-none {
    display: none;
  }
  @media(max-width:575.98px) {
    .d-xs-none {
      display: none;
    }
    .d-xs-block {
      display: block;
    }
    .d-xs-flex {
      display: flex;
    }
  }
  </style>
  