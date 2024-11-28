<template>
  <div class="chatbot_intro_container">
    <div class="chatbot_intro_options">
      <p class="intro_options-title">{{ dialog }}</p>
      <!-- <div class="questions-options">
        <p
          class="options"
          v-for="(text, index) in options"
          :key="index"
          @touch="handleQuestionClick(text)"
          @click="handleQuestionClick(text)"
        >
          {{ text }}
        </p>
      </div> -->
    </div>
    <div class="chatbot-img-wrap">
      <img :src="robotIcon" alt="小三寶機器人gif" class="chatbot_img" />
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'

//picture
import robotIcon from '../assets/airobot.png'

const emits = defineEmits(['submitQuestion', 'TypeStatus'])
const options = ['西門', '交通', '活動', '景點']
const dialog = ref('')
const defaultQuestion = ref({
  西門: '請幫我介紹西門',
  交通: '前往西門的交通方式',
  活動: '西門最近有什麼活動',
  景點: '西門附近的有什麼好玩的景點'
})

function handleQuestionClick(question) {
  const full_text = defaultQuestion.value[question]
  emits('submitQuestion', full_text)
}

//打字機效果
function addWord(sentence) {
  emits('TypeStatus', true)
  for (let i = 0; i < sentence.length; i++) {
    setTimeout(() => {
      dialog.value += sentence[i]
      if (i === sentence.length - 1) {
        emits('TypeStatus', false) //狀態改為"完成打字"
      }
    }, 100 * i)
  }
}
onMounted(() => {
  addWord('你好，我是微風精品線上小助手請問有甚麼需求嗎?')
})
</script>
<style scoped>
.chatbot_intro_container {
  /* display: grid;
  grid-template-columns: 100%;
  grid-template-rows: 114px 200px; */
}
.chatbot-img-wrap {
  margin-top: 20px;
  width: 100%;
  max-height: 193px;
  display: flex;
  justify-content: center;
}
.chatbot_img {
  width: 159px;
  user-select: none;
}
.chatbot_intro_options {
  display: flex;
  align-items: center;
  margin-right: auto;
  margin-left: auto;
  height: 50px;
  width: fit-content;
  max-width: calc(100% - 96px);
  border-radius: 16px;
  border: 1px solid #00000020;
  position: relative;
  padding: 0 16px;
  position: relative;
  background: white;
  top: 0px;
  font-size: 1rem;
  color: black;
  line-height: 23px;
  font-weight: 700;
  padding-top: 17px;
  padding-bottom: 17px;
}
.chatbot_intro_options::after {
  --unit: 2px;
  content: '';
  position: absolute;
  width: 20px;
  height: 20px;
  left: calc(50% - 10px);
  bottom: -20px;
  clip-path: polygon(0 0, 50% calc(100% - var(--unit)), 100% 0, 100% var(--unit), 50% 100%, 0 var(--unit));
  background-color: #00000020;
  /* border: 10px solid;
  border-color: transparent transparent #00000020 transparent;
  transform: rotate(-180deg);
  box-sizing: border-box; */
}
.chatbot_intro_options::before {
  content: '';
  position: absolute;
  width: 5px;
  height: 5px;
  left: calc(50% - 10px);
  bottom: -19px;
  z-index: 1;
  border: 10px solid;
  border-color: transparent transparent white transparent;
  transform: rotate(-180deg);
  box-sizing: border-box;
}

.intro_options-title {
  font-weight: 700;
  display: flex;
  justify-content: center;

  /* margin-bottom: 1rem; */
}

.questions-options {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  text-align: center;
}
.options {
  background-color: var(--color-background-brown);
  border-radius: 42px;
  color: white;
  font-weight: 700;
  cursor: pointer;
}
</style>
