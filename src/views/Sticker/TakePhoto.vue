<script setup>
import { ref, onUnmounted, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useImageStore } from "../../store/imageStore";
import { useCameraStore } from "../../store/cameraStore";
import { useTimerStore } from "../../store/timerStore";

import photoTake from "../../assets/photo/photoTake.svg";
import photoCancel from "../../assets/photo/photoCancel.svg";
import fingerLeft from "../../assets/fingerLeft.svg";
import doubleArrowLeft from "../../assets/doubleArrowLeft.svg";
import jiugonggeVer from "../../assets/jiugonggeVer.png";
import jiugonggeHor from "../../assets/jiugonggeHor.png";
import jiugonggeSquare from "../../assets/jiugonggeSquare.png"
import html2canvas from "html2canvas";

const route = useRoute();
const router = useRouter();
const imageStore = useImageStore();
const cameraStore = useCameraStore();
const timerStore = useTimerStore();

const photoAmount = route.query.photoNum;
const frameStyle = route.query.frameStyle;
const frame = route.query.img;

let countBackword; // 將倒計時提前放在可被調用的作用域
const isPhotoTaking = ref(false);
const activePhotoSlot = ref(1)
const backword = ref(5);
const videoDom = ref({}); // 攝像頭畫面

function cameraToggle(toggle) {
  isPhotoTaking.value = !isPhotoTaking.value;

  if (isPhotoTaking.value === true) {
    countBackword = setInterval(() => {
      if (backword.value > 1) {
        backword.value--;
      } else {
        getImage(videoDom.value)
        if(activePhotoSlot.value < photoAmount) {
          activePhotoSlot.value++;
          backword.value = 5
          isPhotoTaking.value = false
          clearInterval(countBackword);
        } else {
          goTo("/Sticker/PhotoConfirm", {
            frame: frame,
            photoAmount: photoAmount,
          })
        }
      }
    }, 1000);
  } else {
    backword.value = 5;
    clearInterval(countBackword);
  }
}

async function getImage(image) {
  // 截圖功能
  let imageWidth = 0, imageHeight = 0, cropX = 0, cropY = 0

  console.log(frameStyle)
  if(frameStyle === 'ver') {
    imageWidth = 1578;
    imageHeight = 900;
    cropX = 250;
    cropY = 380;
  } else
  if(frameStyle === 'hor') {
    imageWidth = 588;
    imageHeight = 1080;
    cropX = 700;
    cropY = 350;
  } else
  if(frameStyle === 'square') {
    imageWidth = 858;
    imageHeight = 1080;
    cropX = 590;
    cropY = 350;
  }

  const canvas = await html2canvas(image, {
    allowTaint: true,
    useCORS: true,
    width: imageWidth,
    height: imageHeight,
    x: cropX,
    y: cropY
  })

  const base64Img = canvas.toDataURL("image/png")
  imageStore.setImageData(base64Img)
}

function goTo(path, query) {
  router.push({
    path: path,
    query: query
  });
}

onMounted(() => {
  imageStore.clearImageData()
  imageStore.clearFinalImageData()
  timerStore.startListening(180000, router) // 閒置 3min 進待機畫面
  cameraStore.cameraOn(videoDom.value)
});

onUnmounted(() => {
  clearInterval(countBackword);
});
</script>
<template>
  <div class="take-photo">
    <div class="header">
      <video class="video-dom" ref="videoDom" autoplay></video>
      <div class="frame-num">{{ activePhotoSlot }} / {{ photoAmount }}</div>
      <div class="backwards" v-if="isPhotoTaking">
        {{ backword }}
      </div>
    </div>
    <div class="lens-tips">
      <img :src="fingerLeft" alt="" />
      <div class="writing-mode">鏡頭在這裡唷</div>
    </div>
    
    <div class="camera camera-vertical" v-if="frameStyle === 'ver'">
      <img :src="jiugonggeVer" alt="" />
    </div>

    <div class="camera camera-horizontal" v-if="frameStyle === 'hor'">
      <img :src="jiugonggeHor" alt="" />
    </div>

    <div class="camera camera-square" v-if="frameStyle === 'square'">
      <img :src="jiugonggeSquare" alt="" />
    </div>

    <div class="btn-box">
      <button class="back" @click="goTo('/Sticker')">
        <img :src="doubleArrowLeft" alt="" />
      </button>
      <div>
        <div class="camera_tips" :style="{ opacity: !isPhotoTaking?'1':'0'}">按下拍照鈕</div>
        <div class="camera_tips">
          <div class="absolute" :style="{ opacity: !isPhotoTaking?'1':'0'}">倒數五秒後拍照</div>{{ !isPhotoTaking ? '倒數五秒後拍照':'取消拍照'}}
          <div class="absolute" :style="{ opacity: isPhotoTaking?'1':'0'}">取消拍照</div>
        </div>
        <button type="button" @click="cameraToggle(true)">
          <div class="photo-frame">
            <div class="inner-wrapper">
              <div class="line" style="--rotate: 45deg" :style="{ width: !isPhotoTaking?'60px':'0'}"></div>
              <div class="line" style="--rotate: -45deg" :style="{ width: !isPhotoTaking?'60px':'0'}"></div>
            </div>
          </div>
          <!-- <img :src="!isPhotoTaking?photoTake:photoCancel" alt="" /> -->
        </button>
      </div>
      <!-- <div v-if="!isPhotoTaking">
        <div class="camera_tips">按下拍照鈕</div>
        <div class="camera_tips">倒數五秒後拍照</div>
        <button type="button" @click="cameraToggle(true)">
          <img :src="photoTake" alt="" />
        </button>
      </div>
      <div v-if="isPhotoTaking">
        <div class="camera_tips">取消拍照</div>
        <button type="button" @click="cameraToggle(false)">
          <img :src="isPhotoTaking? photoCancel: ''" alt="" />
        </button>
      </div> -->
    </div>

    <div class="footer">感測影像不會儲存，僅供現場使用，請放心體驗</div>
  </div>
</template>
<style lang="scss" scoped>
.take-photo {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 99999;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  background-color: black;
  overflow: hidden;

  .video-dom {
    position: absolute;
    z-index: -1;
    rotate: 90deg;
    transform: translate(240px, 320px);
    width: 1920px;
  }
  .header {
    width: 100%;
    position: absolute;
    .frame-num {
      font-size: 64px;
      color: #FFFFFF;
      margin-top: 77px;
      margin-right: 50px;
      display: flex;
      justify-content: end;
    }
    .backwards {
      position: absolute;
      top: 70px;
      width: 100%;
      text-align: center;
      font-size: 128px;
      color: #FFFFFF;
    }
  }
  .lens-tips {
    position: absolute;
    top: calc(50% - 215px);
    left: 10px;
    font-size: 40px;
    letter-spacing: 20%;
    color: #FFFFFF;
    .writing-mode {
      writing-mode: vertical-rl;
    }
    text-align: center;
  }
  .camera {
    position: absolute;
    z-index: -1;


    // background-color: gray;
  }
  .camera-vertical {
    position: absolute;
    width: 900px;
    height: 1578px;
    border: 250px solid #00000080;
  }
  .camera-horizontal {
    width: 1080px;
    height: 588px;
    border: 700px solid #00000080;
  }
  .camera-square {
    width: 1080px;
    height: 858px;
    border: 700px solid #00000080;
    transform: translateY(-100px)
  }
  .btn-box {
    position: relative;
    z-index: 999;
    top: 1420px;
    width: 100%;
    height: 350px;
    display: flex;
    justify-content: center;
    align-items: end;
    text-align: center;
    margin-bottom: 50px;
    .back {
      position: absolute;
      left: 0;
      margin-bottom: 10px;
      width: 45px;
      height: 240px;
      background-color: #a2a2a24d;
    }
    .camera_tips {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      font-size: 48px;
      color: #FFFFFF;
      transition: opacity 0.3s;
      .absolute {
        position: absolute;
        transition: opacity 0.3s;
        white-space: nowrap;
      }
      &:last-of-type {
        margin-bottom: 10px;
      }
    }
    button {
      border: none;
      padding: 0;
      background-color: transparent;
      .photo-frame {
        width: 126px;
        height: 126px;
        border-radius: 50%;
        background-color: transparent;
        border: 7px solid #FFFFFF;
        padding: 10px;
        .inner-wrapper {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background-color: #FFFFFF;
          box-shadow: 0 0 0 10px rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          .line {
            position: absolute;
            rotate: var(--rotate);
            width: 60px;
            height: 10px;
            border-radius: 50px;
            background-color: #464545;
            transition: width 0.3s;
          }
        }
      }
    }
  }
  .footer {
    position: absolute;
    bottom: 10px;
    font-size: 24px;
    font-weight: 400;
    color: #FFFFFF;
  }
}
</style>
