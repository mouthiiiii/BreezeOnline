<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useImageStore } from "../../store/imageStore";
import { useTimerStore } from "../../store/timerStore";
import { useStageStore } from "../../store/stickerStageStore";

import QrcodeVue from "qrcode.vue";

import KanBan from "../../components/KanBan.vue"

import GifEmailSended from "../../assets/gif/send.gif";
import QRCodeCard from "../../assets/QRCodeCard.png";

// import QRCodeCardnoQRCode from "../../assets/QRCodeCardnoQRCode.png"

import { postUploadCamera, postSendingEmail } from "../../api/apiSticker";

const route = useRoute();
const router = useRouter();
const imageStore = useImageStore();
const timerStore = useTimerStore();
const stageStore = useStageStore();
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

function emitsRebuild() {
  qrcodeUrl.value = ''
  const formData = dataToFormData(imageStore.binaryImage)
  apiPostSendingEmail({
    email: route.query.email,
    get_url: 1,
  }, formData)
}

function dataToFormData (data) {
  const Data = new FormData();
  Data.append("img", data)
  return Data
}

function base64UrlEncode(img) {
  return img.replace('data:image/png;base64,', '')
}

function statusChange(status) {
  viewsStatus.value = status;
  stageStore.setStageToggle(false);
}


function goTo(path, query) {
  if(path === 'back') {
    router.go(-1)
  } else {
    router.push({
      path: path,
      query: query,
    });
  }
}

onMounted(() => {

  const formData = dataToFormData(imageStore.binaryImage)
  apiPostSendingEmail({
    email: route.query.email,
    get_url: 1,
  }, formData)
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
    <div class="email-send_info">
      <div>照片將在幾秒鐘後傳送至您的電子信箱</div>
      <div class="email">{{ route.query.email }}</div>
    </div>
    <div class="email-btn-wrapper">
      <button class="btn-normal" type="button" @click="goTo('back')">
        上一步
      </button>
      <button class="btn-theme" type="button" @click="statusChange('gettingQRCode')">
        下一步
      </button>
    </div>
  </div>

  <div v-if="viewsStatus === 'gettingQRCode'">
    <div class="qrcode-wrapper">
      <KanBan class="kan-ban" :image="qrcodeUrl" @rebuild="emitsRebuild" />
    </div>
    <div class="QRCode-btn-wrapper">
      <button class="btn T4-color" type="button" @click="goTo('/Sticker');stageStore.setStageToggle(false)">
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
  font-family: Noto Sans TC;
  color: #000000;
  .email {
    color: #002BFF;
  }
}
.email-btn-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 110px;

  button {
    width: 240px;
    height: 90px;
    border: none;
    padding-left: 48px;
    padding-right: 48px;
    padding-top: 10px;
    padding-bottom: 10px;
    font-family: SourceHanSerifTC;
    font-weight: 900;
    font-size: 48px;
    line-height: 69.5px;
    box-shadow: 0px 0px 16px 0px #00000029;
  }
  .btn-normal {
    background-color: #FFFFFF;
    color: #A9A9A9;
    margin-right: 45px;
  }
  .btn-theme {
    background-color: #67D5D9;
    color: #FFFFFF;
  }
}
.kan-ban {
  margin-right: auto;
  margin-left: auto;
}
.qrcode-wrapper {
  position: relative;
  height: 1101px;
  transform: translateY(-1101px);
  animation: TopIn .5s forwards;
  @keyframes TopIn {
    0% {
      transform: translateY(-1101px);
    } 70% {
      transform: translateY(50px);
    } 100% {
      transform: translateY(0);
    }
  }
}
.QRCode-btn-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 120px;
  .btn {
    height: 90px;
    border: none;
    font-family: SourceHanSerifTC;
    font-weight: 900;
    font-size: 48px;
    line-height: 48px;
    padding-left: 48px;
    padding-right: 48px;
    padding-top: 21px;
    padding-bottom: 21px;
    margin-right: 25px;
    margin-left: 25px;
    box-shadow: -5px 5px 20px 0px #0000001A;

  }
}

.T4-color {
  color: #FFFFFF;
  background-color: #67D5D9;
}
.T1-color {
  color: #A9A9A9;
  background-color: #FFFFFF;
}
</style>
