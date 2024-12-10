<script setup>
import { ref, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import { useImageStore } from "../../store/imageStore";
import { useTimerStore } from "../../store/timerStore";
import { useStageStore } from "../../store/stickerStageStore";

import DialogConsent from "../../components/dialog/DialogConsent.vue";
import Keyboard from "../../components/keyboard/Keyboard.vue";

import tick from "../../assets/tick.svg";

import zhTw from "../../../locales/zh-tw";

import { postSendingEmail } from "../../api/apiSticker";

const router = useRouter();
const imageStore = useImageStore()
const timerStore = useTimerStore()
const stageStore = useStageStore()

const photo = ref(imageStore.finalImageData);
const optionList = [
  "@gmail.com",
  "@yahoo.com.tw",
];
const consentInfo = zhTw.Sticker.PhotoConfirm.consent

const imgWidth = ref("580px");
const imgMarginTop = ref("60px");
const toggleConsent = ref(false);
const sendOpacity = ref("50%");
const sendDisabled = ref(true);
const btnActive = ref(false);
const customEmail = ref('');
const emailSuffix = ref(optionList[0])
const closePrefixKeyboard = ref(false)
const closeSuffixKeyboard = ref(false)

async function apiPostSendingEmail(email, params) {
  try {
    const response = await postSendingEmail(email, params)
    console.log(response.data)
    // const saveImageUrl = setInterval(() => {
    //   imageStore.setImageUrl(response.data)
    //   if(response.data) {
    //     clearInterval(saveImageUrl)
    //   }
    // }, 1000)
  } catch (error) {
    console.error(error)
  }
}

function emitsGetPrefixInput(e) {
  customEmail.value = e
}

function emitsGetSuffixInput(e) {
  emailSuffix.value = e
}

function base64UrlEncode(img) {
  return img.replace('data:image/png;base64,', '')
}

function goTo(path, query) {
  if (path === "back") {
    router.go(-1);
  } else {
    router.push({
      path: path,
      query: query,
    })
  }
}
function closeModal() {
  btnActive.value = false;
}

function agreeConsent() {
  toggleConsent.value = !toggleConsent.value;
  if (toggleConsent.value) {
    sendOpacity.value = "100%";
    sendDisabled.value = false;
  } else {
    sendOpacity.value = "50%";
    sendDisabled.value = true;
  }
}
function showConsent() {
  btnActive.value = true
//   todo: 同意書 dialog
}

function clickSelect() {
  
  closePrefixKeyboard.value = !closePrefixKeyboard.value
}
function getSelectValue(e) {
  emailSuffix.value = e
}
function sendEmail() {
  const base64Img = imageStore.binaryImage
  console.log(imageStore.binaryImage)
  const Data = new FormData()
  Data.append('img', base64Img)
  apiPostSendingEmail({
    email:customEmail.value + emailSuffix.value,
    get_url: 0,
  }, Data)
  goTo("/Sticker/PhotoReceive", {
    email: customEmail.value + emailSuffix.value,
  })
}

onMounted(() => {
  stageStore.setStageToggle(true)
  timerStore.startListening(180000, router) // 閒置 3min 進待機畫面
  setTimeout(() => {
      // settimeout 用途 => 進入宏任務列隊
      imgWidth.value = "380px";
      imgMarginTop.value = "60px";
  }, 0);
})

watch(imageStore, (newValue) => {
  photo.value = newValue.finalImageData
})
</script>
<template>
  <div class="dialog-wrapper" v-show="btnActive">
    <DialogConsent
      :header="'個人資料提供同意書'"
      :infoList="consentInfo"
      :toggleButton="toggleConsent"
      @closeModal="closeModal"
      @agreeButton="agreeConsent"
    />
  </div>
  <div class="confirm-wrapper">
    <div>
      <div class="complete-photo">
        <img
          :src="photo"
          alt=""
          :style="{
            width: imgWidth,
            marginTop: imgMarginTop,
          }"
        />
      </div>
    </div>
  </div>
  <div class="email-info">輸入E-mail獲得照片電子檔</div>
  <div class="email-wrapper">
    <!-- <input
      class="custom-mail"
      type="text"
      placeholder="請輸入e-mail"
      v-model="customEmail"
    /> -->
    <div @click="closeSuffixKeyboard = !closeSuffixKeyboard">
      <Keyboard :inputStyle="{
        width: '395px',
        height: '78px',
        border: '2px solid #ebebeb',
        borderRadius: '12px 0 0 12px',
        fontSize: '36px'
      }"
      :keyboardMarginTop="'14px'"
      :placeholder="'請輸入e-mail'"
      :defaultLan="'en'"
      :noLan="['zh']"
      :closeKeyboard="closePrefixKeyboard"
      @value="emitsGetPrefixInput" />
    </div>
    <div @click="closePrefixKeyboard = !closePrefixKeyboard">
      <Keyboard :inputStyle="{
        width: '395px',
        height: '78px',
        border: '2px solid #ebebeb',
        borderRadius: '0 12px 12px 0',
      }"
      :keyboardMarginTop="'14px'"
      :defaultLan="'en'"
      :noLan="['zh']"
      :defaultValue="optionList[0]"
      :defaultResultList="optionList"
      :closeKeyboard="closeSuffixKeyboard"
      @value="emitsGetSuffixInput"
      />
    </div>
  </div>
  <div class="consent-wrapper">
    <button type="button" @click="agreeConsent">
      <img :src="tick" alt="" v-if="toggleConsent" />
    </button>
    <div @click="agreeConsent">我同意</div>
    <span class="T1-color text-underline" @click="showConsent"
      >個人資料提供同意書</span
    >
  </div>
  <div class="send">
    <button
      :style="{
        opacity: sendOpacity,
      }"
      :disabled="sendDisabled"
      @click="sendEmail"
    >
      傳送
    </button>
  </div>
</template>
<style lang="scss" scoped>
.dialog-wrapper {
  position: absolute;
  z-index: 9999;
  width: 100%;
  height: calc(100% - 261px);
  overflow: hidden;
}
.confirm-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 109px;

  .complete-photo {
    max-width: 100%;
    max-height: 1200px;
    text-align: center;
    img {
      transition: width 0.7s;
    }
  }
}
.email-info {
  font-size: 48px;
  font-family: Noto Sans TC;
  font-weight: 500;
  text-align: center;
  box-sizing: border-box;
  margin-top: 30px;
}
.email-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  .custom-mail {
    width: 395px;
    height: 78px;
    font-size: 36px;
    border: 2px solid #ebebeb;
    border-radius: 12px 0 0 12px;
    padding-left: 30px;
    padding-top: 0;
    padding-bottom: 0;

    &::placeholder {
      color: #c8c8c8;
      font-family: Noto Sans TC Medium;
      font-size: 36px;
    }
  }
  .mail_suffix {
    width: 355px;
    height: 78px;
    border-radius: 0 12px 12px 0;
    background-color: #FFFFFF;
  }
}
.consent-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 36px;
  line-height: 36px;
  font-family: Noto Sans TC;
  margin-top: 30px;

  button {
    width: 22px;
    height: 22px;
    box-sizing: border-box;
    background-color: transparent;
    margin-right: 10px;
    display: flex;
    justify-content: center;
    border: 2.5px solid #333333;
    background-color: #FFFFFF;
    overflow: hidden;
    padding: 0;

    img {
      background-color: #67D5D9;
      width: 17px;
      height: 17px;
    }
  }
}
.send {
  display: flex;
  justify-content: center;
  margin-top: 50px;
  button {
    width: 192px;
    height: 90px;
    border: none;
    padding-top: 21px;
    padding-bottom: 21px;
    padding-left: 48px;
    padding-right: 48px;
    background-color: #67D5D9;
    box-shadow: 0px 0px 16px 0px #00000029;

    font-family: SourceHanSerifTC;
    font-weight: 500;
    font-size: 48px;
    color: #FFFFFF;
    line-height: 48px;
  }
}
.T1-color {
  color: #002BFF;
}
.text-underline {
  text-decoration: underline;
}
.mt-50 {
  margin-top: 50px;
}
.text-center {
  text-align: center;
}
</style>
