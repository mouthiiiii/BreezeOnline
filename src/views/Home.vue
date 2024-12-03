<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";

import RetailingData from "../assets/RetailingData.png"
import introRetailingData from "../assets/introRetailingData.png"
import BrandGuide from "../assets/home/BrandGuide.svg";
import BreezonlineShopNow from "../assets/home/BreezeonlineShopNow.svg";
import RecommendedBrand from "../assets/home/RecommendedBrand.svg";
import PhotoBooth from "../assets/home/PhotoBooth.svg";
import banner001 from "../assets/banner/banner001.jpg";
import banner002 from "../assets/banner/banner002.jpg";
import banner003 from "../assets/banner/banner003.jpg";
import banner004 from "../assets/banner/banner004.jpg";
import banner005 from "../assets/banner/banner005.jpg";
import banner006 from "../assets/banner/banner006.png";
import banner007 from "../assets/banner/banner007.mp4";

import { getBanner } from "../api/apiDisplay";

import "swiper/css";

const modules = [Autoplay];

const router = useRouter();

const portalList = [
  {
    name: "品牌導覽",
    nameEn: "BRAND GUIDE",
    image: BrandGuide,
    link: "/BrandGuide",
    fontSize: '36px',
  },
  {
    name: "品牌推薦",
    nameEn: "RECOMMENDED BRAND",
    image: RecommendedBrand,
    link: "/Recommendation",
    fontSize: '36px',
  },
  {
    name: "微風精品線上",
    nameEn: "BREEZEONLINE SHOP NOW",
    image: BreezonlineShopNow,
    link: "/BreezeonlineShopNow",
    fontSize: '24px',
  },
  {
    name: "拍貼機",
    nameEn: "PHOTO BOOTH",
    image: PhotoBooth,
    link: "/Sticker",
    fontSize: '36px',
  },
];

const slideList = [
  {
    type: "image",
    src: banner001,
    delay: 5000,
  },
  {
    type: "image",
    src: banner002,
    delay: 5000,
  },
  {
    type: "image",
    src: banner003,
    delay: 5000,
  },
  {
    type: "image",
    src: banner004,
    delay: 5000,
  },
  {
    type: "image",
    src: banner005,
    delay: 5000,
  },
  {
    type: "image",
    src: banner006,
    delay: 5000,
  },
  {
    type: "video",
    src: banner007,
    delay: 65000,
  },
];

const bannerList = ref(["", ""]);
const slideCustomDelay = ref([]);

// 小白點的初始位置
const position = ref({ x: 936, y: 1420 });

// 是否正在拖動
const isDragging = ref(false);

// 用來記錄上一次觸控點的位置
const lastTouch = ref({ x: 0, y: 0 });

const isDialogOpen = ref(false);

const qrcodeValue = ref('')

// 開始觸控
const startDrag = (event) => {
  isDragging.value = true;

  // 獲取觸控點的初始位置
  const touch = event.touches[0];
  lastTouch.value = { x: touch.clientX, y: touch.clientY };
};

// 拖動過程
const onDrag = (event) => {
  if (!isDragging.value) return;

  const touch = event.touches[0];
  const deltaX = touch.clientX - lastTouch.value.x;
  const deltaY = touch.clientY - lastTouch.value.y;

  position.value.x += deltaX;
  position.value.y += deltaY;

  lastTouch.value = { x: touch.clientX, y: touch.clientY }; // 更新觸控點位置
};

// 結束觸控
const stopDrag = () => {
  isDragging.value = false;
};

function clickShowDialog() {
  isDialogOpen.value = !isDialogOpen.value;
}

function clickCloseDialog() {
  isDialogOpen.value = false;
}

async function apiGetBanner() {
  try {
    const response = await getBanner();
    bannerList.value = response.data;
  } catch (err) {
    console.error(err);
  }
}

function onSlideChange(e) {
  const currentIndex = e.realIndex;
  const currentDelay = slideCustomDelay.value[currentIndex];

  // 动态更改 autoplay delay
  e.params.autoplay.delay = currentDelay || 5000;
  e.autoplay.start();

  // 暫停所有視頻
  const allVideos = document.querySelectorAll("video");
  allVideos.forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });

  // 播放當前視頻
  const activeVideo = document.getElementById(`video${currentIndex}`);
  if (activeVideo) {
    activeVideo.play();
  }
}

function clickLink(path) {
  router.push({
    path: path,
  });
}

onMounted(() => {
  slideList.forEach((e, i) => {
    slideCustomDelay.value.push(e.delay);
  });
  // apiGetBanner()
});
</script>
<template>
  <div class="home">
    <!-- <video id="myVideo" preload="auto" style="display: none;">
      <source :src="banner007" type="video/mp4">
    </video> -->
    <div
      class="draggable-dot"
      :style="{ left: position.x + 'px', top: position.y + 'px' }"
      @touchstart.passive="startDrag"
      @touchmove.passive="onDrag"
      @touchend="stopDrag"
      @touchcancel="stopDrag"
      @click="clickShowDialog"
    >
      <img
       class="dot-image"
       :style="{
        transform: isDialogOpen?'rotate(-5deg)': 'rotate(0)'
       }"
       :src="RetailingData" alt="" />
      <div class="draggable-scribe">聚典資訊</div>
    </div>
    <div class="mask" v-if="isDialogOpen"></div>
    <div
      class="dot-content"
      :style="{
        transform: isDialogOpen ? 'scale(1)':'scale(0.3)',
        opacity: isDialogOpen ? '1':'0'
      }"
    >
    <div>
      <img :src="introRetailingData" alt="">
    </div>
      <button class="close-btn" type="button" @click="clickCloseDialog">
        <div class="cross"></div>
        關閉
      </button>
    </div>
    <swiper
      class="swiper"
      :loop="true"
      :modules="modules"
      :allowTouchMove="true"
      :autoplay="{
        delay: 5000,
      }"
      @slideChange="onSlideChange"
      v-if="bannerList.length"
    >
      <!-- <swiper-slide v-for="banner in bannerList">
        <img :src="banner" alt="">
      </swiper-slide> -->
      <swiper-slide v-for="(slide, index) in slideList">
        <img :src="slide.src" alt="" v-if="slide.type === 'image'" />
        <div class="video-wrapper" v-if="slide.type === 'video'">
          <video :id="'video' + index" preload="auto" muted>
            <source :src="slide.src" type="video/mp4" />
          </video>
        </div>
      </swiper-slide>
    </swiper>
    <ul class="portal">
      <!-- <li>
        <button
          class="rect"
          type="button"
          @click="clickLink(portalList[0].link)"
        >
          <div class="rect-wrapper">
            <img :src="portalList[0].image" alt="" />
            <div>
              <div class="name">{{ portalList[0].name }}</div>
              <div class="name-en">{{ portalList[0].nameEn }}</div>
            </div>
          </div>
        </button>
      </li> -->
      <li>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[0].link)"
        >
          <img :src="portalList[0].image" alt="" />
          <div class="name">{{ portalList[0].name }}</div>
          <div class="name-en">{{ portalList[0].nameEn }}</div>
        </button>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[1].link)"
        >
          <img :src="portalList[1].image" alt="" />
          <div class="name">{{ portalList[1].name }}</div>
          <div class="name-en">{{ portalList[1].nameEn }}</div>
        </button>
      </li>
      <li>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[2].link)"
        >
          <img :src="portalList[2].image" alt="" />
          <div class="name">{{ portalList[2].name }}</div>
          <div class="name-en" style="--unit: 24px">{{ portalList[2].nameEn }}</div>
        </button>
        <button
          class="square"
          type="button"
          @click="clickLink(portalList[3].link)"
        >
          <img :src="portalList[3].image" alt="" />
          <div class="name">{{ portalList[3].name }}</div>
          <div class="name-en">{{ portalList[3].nameEn }}</div>
        </button>
      </li>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.home {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .draggable-dot {
    position: absolute;
    z-index: 999;
    width: 136px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    img {
      width: 120px;
      // height: 120px;

    }
    .draggable-scribe {
      font-family: SourceHanSerifTC;
      font-weight: 900;
      font-size: 24px;
      color: #4197B9;
      margin-top: -20px;
    }
  }
  .mask {
    position: absolute;
    z-index: 1000;
    top: 180px;
    width: 100%;
    height: calc(100vh - 510px);
    background: #00000066;

  }
  .dot-content {
    position: absolute;
    z-index: 1001;
    width: 1000px;
    height: 1330px;
    background-color: #FFFFFF;
    border-radius: 10px;
    box-shadow: -8px 8px 24px 0px #0000001F;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    transition: transform 0.3s;
    .close-btn {
    display: flex;
    align-items: center;
    font-family: Noto Sans TC;
    font-weight: 500;
    font-size: 32px;
    color: #a9a9a9;
    background-color: transparent;
    .cross {
      --unit: 2px;
      width: 27px;
      height: 27px;
      clip-path: polygon(
        var(--unit) 0,
        50% calc(50% - var(--unit)),
        calc(100% - var(--unit)) 0,
        100% var(--unit),
        calc(50% + var(--unit)) 50%,
        100% calc(100% - var(--unit)),
        calc(100% - var(--unit)) 100%,
        50% calc(50% + var(--unit)),
        var(--unit) 100%,
        0 calc(100% - var(--unit)),
        calc(50% - var(--unit)) 50%,
        0 var(--unit)
      );
      background-color: #a9a9a9;
      margin-right: 12px;
    }
  }
  }
  .swiper {
    width: 100%;
    .swiper-slide {
      display: flex;
      align-items: end;
      img {
        width: 100%;
        // aspect-ratio: 135/76;
      }
      video {
      }
    }
  }
  .portal {
    width: 100%;
    height: calc(100% - 1118px);
    // display: grid;
    // column-gap: 24px;
    // row-gap: 24px;
    // grid-template-columns: repeat(2, 1fr);
    // grid-auto-flow: dense;
    // background-color: #444444;
    li {
      width: 100%;
      height: calc((100vh - 510px - 1080px * 76 / 135) / 2);
      display: flex;
      border-bottom: 1px solid #a9a9a9;
      button {
        background-color: #ffffff;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        &.rect {
          width: 100%;
          height: 353px;
          border-bottom: 1px solid #a9a9a9;
          .rect-wrapper {
            display: flex;
            img {
              margin-right: 36px;
            }
          }
        }
        &.square {
          width: 50%;
          height: 100%;
          &:not(:last-of-type) {
            border-right: 1px solid #a9a9a9;
          }
        }
        .name {
          font-family: "SourceHanSerifTC";
          font-weight: 700;
          font-size: 48px;
          letter-spacing: 9.6px;
          color: #333333;
        }
        .name-en {
          --unit: 36px;
          font-family: "SourceHanSerifTC";
          font-weight: 500;
          font-size: var(--unit);
          letter-spacing: 1.44px;
          color: #333333;
        }
      }
    }
  }
}
</style>
