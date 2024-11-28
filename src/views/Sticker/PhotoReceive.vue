<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useImageStore } from "../../stores/imageStore";
import { useTimerStore } from "../../stores/timerStore";

import QrcodeVue from "qrcode.vue";

import GifEmailSended from "../../assets/gif/GifEmailSended.gif";
import QRCodeCard from "../../assets/QRCodeCard.png";
import QRCodeCardnoQRCode from "../../assets/QRCodeCardnoQRCode.png"

import { postUploadCamera, postSendingEmail } from "../../api/apiSticker";

const route = useRoute();
const router = useRouter();
const imageStore = useImageStore();
const timerStore = useTimerStore();
// route.query = 用戶填入 email
const viewsStatus = ref("sendingEmail");

const qrcodeUrl = ref('')

async function apiPostUploadCamera (formData) {
  try {
    const response = await postUploadCamera(formData)
    qrcodeUrl.value = response.data

  } catch (err) {
    console.error(err);
  }
}

async function apiPostSendingEmail(email, params) {
  try {
    const response = await postSendingEmail(email, params)
    const getImgUrl = setInterval(() => {
        qrcodeUrl.value = response.data
        console.log(response.data)
        if(response.data) {
          clearInterval(getImgUrl)
        }
    }, 1000);
  } catch(error) {
    console.error(error)
  }
}

function dataToFormData (data) {
  const Data = new FormData();
  Data.append("base64_img", String(data))
  return Data
}

function base64UrlEncode(img) {
  return img.replace('data:image/png;base64,', '')
}

function statusChange(status) {
  viewsStatus.value = status;
}


function goTo(path, query) {
  router.push({
    path: path,
    query: query,
  });
}

onMounted(() => {

  const formData = dataToFormData(base64UrlEncode(imageStore.finalImageData))
  setTimeout(() => {
    apiPostSendingEmail({
      email: route.query.email,
      get_url: 1,
    }, formData)
  }, 2500);
  // apiPostUploadCamera(formData)
  timerStore.startListening(180000, router) // 閒置 3min 進待機畫面
});
onUnmounted(() => {
  // clearInterval(setQrcodeUrl)
})
</script>
<template>
  <div v-if="viewsStatus === 'sendingEmail'">
    <div class="gif-wrapper">
      <img :src="GifEmailSended" alt="" />
    </div>
    <div class="email-send_info">照片將在數分鐘後傳送至您的電子信箱</div>
    <div class="email-btn-wrapper">
      <button type="button" @click="statusChange('gettingQRCode')">
        下一步
      </button>
    </div>
  </div>

  <div v-if="viewsStatus === 'gettingQRCode'">
    <div class="QRCode-wrapper">
      <img :src="QRCodeCard" alt="" />
      <qrcode-vue
        class="qr_img"
        :value="qrcodeUrl"
        :size="120"
        level="M"
        foreground="black"
        background="transparent"
      />
    </div>
    <div class="QRCode-btn-wrapper">
      <button class="btn T4-color" type="button" @click="goTo('/Sticker')">
        再拍一次
      </button>
      <button class="btn T1-color" type="button" @click="goTo('/')">
        完成
      </button>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.gif-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  overflow: hidden;
  img {
    margin-top: 180px;
    height: 750px;
  }
}
.email-send_info {
  text-align: center;
  font-size: 48px;
  font-weight: 500;
  font-family: Noto Sans TC Medium;
  color: #000000;
}
.email-btn-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 110px;

  button {
    width: 240px;
    height: 90px;
    background-color: var(--T1-color);
    border-radius: 12px;
    border: none;
    padding-left: 48px;
    padding-right: 48px;
    padding-top: 10px;
    padding-bottom: 10px;
    font-family: Noto Sans TC Medium;
    font-weight: 500;
    font-size: 48px;
    line-height: 69.5px;
    color: var(--T5-color);
    box-shadow: 0px 0px 16px 0px #00000029;
  }
}

.QRCode-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 207px;
  .qr_img {
    position: absolute;
    margin-top: 560px;
    margin-left: 450px;
    width: 150px;
    height: 150px;
  }
}
.QRCode-btn-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 120px;
  .btn {
    height: 90px;
    border-radius: 12px;
    border: none;
    font-family: GenSenRounded;
    font-weight: 500;
    font-size: 48px;
    line-height: 48px;
    padding-left: 48px;
    padding-right: 48px;
    padding-top: 21px;
    padding-bottom: 21px;
    color: var(--T3-color);
    margin-right: 25px;
    margin-left: 25px;
  }
}

.T4-color {
  background: var(--T4-color);
}
.T1-color {
  background-color: var(--T1-color);
}
</style>
