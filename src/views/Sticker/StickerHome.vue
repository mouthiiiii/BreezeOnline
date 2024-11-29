<script setup>
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";

import frame001 from "../../assets/frame/frame001.png";
import frame002 from "../../assets/frame/frame002.png";
import frame003 from "../../assets/frame/frame003.png";
import frame004 from "../../assets/frame/frame004.png";
import frame005 from "../../assets/frame/frame005.png";
import frame006 from "../../assets/frame/frame006.png";
import borderCamera from "../../assets/border-camera.png";

import "swiper/css";
import "swiper/css/pagination";

const router = useRouter();

const modules = [];

const opacity = ref(0)
const borderWidth = ref('0%')
const cameraIconPosition = ref('translateY(96px)')
const currentIndex = ref(1);

const slideList = [
  {
    img: frame001,
    photoNum: 1,
    frameStyle: "ver",
  },
  {
    img: frame002,
    photoNum: 1,
    frameStyle: "ver",
  },
  {
    img: frame003,
    photoNum: 2,
    frameStyle: "square",
  },
  {
    img: frame004,
    photoNum: 3,
    frameStyle: "hor",
  },
  {
    img: frame005,
    photoNum: 4,
    frameStyle: "ver",
  },
  {
    img: frame006,
    photoNum: 4,
    frameStyle: "ver",
  },
];

function activeIndexChange(e) {
  currentIndex.value = e.realIndex + 1;
}

function goTo(path, query) {
  router.push({
    path: path,
    query: query,
  });
}

onMounted(() => {
  setTimeout(() => {
    opacity.value = 1
  }, 0);
  setTimeout(() => {
    borderWidth.value = '100%'
  }, 300);
  setTimeout(() => {
    cameraIconPosition.value = 'translateY(3px)'
  }, 600)
})
</script>
<template>
  <div class="sticker-home" :style="{ opacity: opacity}">
    <div class="header">
      <div class="title">
        <div class="intro">PHOTO BOOTH</div>
        <div class="intro" style="--unit: 48px">拍貼機</div>
      </div>
      <div class="border-camera" :style="{ width: borderWidth }">
        <div class="border-line"></div>
        <img :src="borderCamera" :style="{ transform: cameraIconPosition}" alt="" />
      </div>

      <div class="info">選&nbsp;&nbsp;擇&nbsp;&nbsp;相&nbsp;&nbsp;框</div>
    </div>
    <div class="slider">
      <div class="swiper-title">{{ currentIndex }} 號相框</div>
      <div class="action-buttons">
        <button class="btn bg-cancel" type="button" @click="goTo('/')">
          取消
        </button>
        <button
          class="btn bg-confirm"
          type="button"
          @click="
            goTo('/Sticker/TakePhoto', {
              photoNum: slideList[currentIndex - 1].photoNum,
              frameStyle: slideList[currentIndex - 1].frameStyle,
              img: slideList[currentIndex - 1].img,
            })
          "
        >
          確認
        </button>
      </div>
      <swiper
        class="my-swiper"
        :slidesPerView="2"
        :centeredSlides="true"
        :modules="modules"
        :loop="true"
        @activeIndexChange="activeIndexChange"
        v-if="slideList.length"
      >
        <swiper-slide v-for="slide in slideList">
          <img :src="slide.img" alt="" />
          <div class="reflection" :style="{ backgroundImage: `url(${slide.img})`}"></div>
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.sticker-home {
  transition: opacity 0.3s;
  .header {
    width: 100%;
    height: 240px;
    color: var(--T2-color);
    background-color: var(--T5-color);
    text-align: center;
    .title {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-size: 64px;
      margin-top: 48px;
      .intro {
        --unit: 40px;
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: var(--unit);
        font-weight: 700;
        color: #222222;
        letter-spacing: calc(var(--unit) * 12 / 100);
      }
      img {
        width: 82px;
        height: 86px;
        margin-right: 15px;
      }
    }
    .border-camera {
      position: relative;
      margin-top: -60px;
      height: 100px;
      transition: width 0.3s;
      display: flex;
      justify-content: end;
      overflow: hidden;
      padding-bottom: 2px;
      .border-line {
        width: 100%;
        border-bottom: 4px solid #A9A9A9;
      }
      img {
        position: absolute;
        right: 62.7px;
        transition: transform 0.3s;
      }
    }
    .info {
      font-size: 36px;
      font-weight: 500;
      font-family: SourceHanSerifTC;
      color: #333333;
      margin-top: 20px;
    }
  }
  .slider {
    height: 1444px;
    background-color: var(--T3-color);
    text-align: center;
    margin-top: 50px;
    .swiper-title {
      font-size: 64px;
      font-family: SourceHanSerifTC;
      font-weight: 600;
      color: #67d5d9;
      padding-top: 60px;
    }
    .action-buttons {
      position: absolute;
      z-index: 9999;
      width: 100%;
      margin-top: 900px;
      .btn {
        width: 192px;
        height: 90px;
        border: none;
        font-size: 48px;
        font-family: SourceHanSerifTC;
        font-weight: 900;
        box-shadow: -5px 5px 20px 0px #0000001a;
      }
      .bg-cancel {
        background-color: #ffffff;
        color: #a9a9a9;
      }
      .bg-confirm {
        background-color: #67d5d9;
        margin-left: 45px;
        color: #ffffff;
      }
    }
    .my-swiper {
      height: 1400px;
      padding-top: 60px;
      .swiper-slide {
        width: 430px;
        height: 765px;
        transform: scale(0.9);
        transition: transform 0.3s;
        img {
          max-width: 100%;
          max-height: 100%;
          box-shadow: 0px 5px 10px 0px #0000004d;
        }
        .reflection {
          position: absolute;
          top: 100%; /* 放在原圖下方 */
          left: 0;
          margin-left: 50px;
          width: 430px;
          height: 100%;
          background-size: cover;
          background-repeat: no-repeat;
          transform: scaleY(-1); /* 垂直翻轉 */
          opacity: 0.5;
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0));
          -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0));
        }
      }
      .swiper-slide-active {
        transform: scale(1);
        .reflection {
          margin-top: 30px;
        }
      }
    }
  }
}
</style>
