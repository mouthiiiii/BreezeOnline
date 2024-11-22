<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from "swiper/vue";

import floorData from "../../mockon/floorData.json";

import "swiper/css";

const modules = [];

const recommendList = getRandomItemsFromFloorData(floorData, 10);

const showMask = ref(true)
const airbotHide = ref(false)

function getRandomItemsFromFloorData(floorData, itemCount) {
  const allItems = Object.values(floorData).flat();

  // 使用 Set 確保不重複選取
  const result = new Set();
  while (result.size < itemCount && result.size < allItems.length) {
    const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
    result.add(randomItem);
  }

  return Array.from(result);
}

function clickMask() {
    showMask.value = false
    airbotHide.value = true
}
console.log(recommendList)

</script>
<template>
  <div class="banner-wrapper">
    <div class="mask" @click="clickMask()" v-if="showMask">
        <img src="../../assets/gif/slide.gif" alt="">
    </div>
    <div class="airbot-wrapper">
        <img class="airbot_info" src="../../assets/airbot_info.png" alt="" v-if="showMask">
        <img class="airbot" :class="{ animation_hide: airbotHide}" src="../../assets/airobot_right-side.png" alt="">
    </div>
    <div class="header">
        <div class="intro">RECOMMENDED BRAND</div>
        <div class="intro" style="--unit: 48px">品牌推薦</div>
      </div>
    <swiper
      class="swiper"
      :slidesPerView="2"
      :centeredSlides="true"
      :loop="true"
      :modules="modules"
    >
      <swiper-slide v-for="(recommend, index) in recommendList">
        <div class="rank">TOP{{ index + 1 }}</div>
        <div class="logo-wrapper">
          <img :src="recommend.logo" alt="">
        </div>
        <div class="title">{{ recommend.name }}</div>
        <div class="intro-wrapper">
            <pre v-html="recommend.detail"></pre>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>
<style lang="scss" scoped>
.banner-wrapper {
    .mask {
        position: absolute;
        z-index: 1000;
        top: 180px;
        width: 100%;
        height: calc(100% - 180px);
        background-color: #00000099;
        display: flex;
        justify-content: center;
        img {
            margin-top: 430px;
            width: 400px;
            height: 400px
        }
    }
    .airbot-wrapper {
        position: absolute;
        z-index: 1001;
        right: 0;
        top: 180px;
        display: flex;
        .airbot {
            margin-right: -182px;
            animation: showFromRight 0.5s forwards;
            animation-delay: 0.5s;
        }
        .airbot_info {
            height: 215px;
            margin-right: -50px;
            opacity: 0;
            animation: showAllFromRight 0.5s forwards;
            animation-delay: 1s;
        }
        @keyframes showFromRight {
            0% {
                margin-right: -182px;
            } 100% {
                margin-right: 0;
            }
        }
        .animation_hide {
            animation: hideToRight 0.5s forwards
        }
        @keyframes hideToRight {
            0% {
                margin-right: 0;
            } 100% {
                margin-right: -182px;
            }
        }
        @keyframes showAllFromRight {
            0% {
                opacity: 0;
            } 100% {
                opacity: 100%;
            }
        }
    }
    .header {
  margin-top: 48px;
  text-align: center;
  margin-bottom: 40px;
  .intro {
    --unit: 40px;
    font-family: "SourceHanSerifTC";
    font-weight: 700;
    font-size: var(--unit);
    font-weight: 700;
    color: #222222;
    letter-spacing: calc(var(--unit) * 12 / 100);
  }
}
  .swiper {
    margin-top: 220px;
    overflow: visible;
    .swiper-slide {
      width: 570px !important;
      margin-left: -30px;
      height: 786px;
      border: 4px solid #222222;
      background-color: #FFFFFF;
      transition: transform 0.3s;
      transition-delay: 0.1s;
      overflow: hidden;
      .rank {
        position: absolute;
        width: 162px;
        height: 68px;
        background-color: #67D5D9;
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: "Noto Sans TC";
        font-weight: 500;
        font-size: 43.2px;
        color: #ffffff;
      }
      .logo-wrapper {
        width: 100%;
        // height: 340px;
        img {
            width: 100%;
            border-bottom: 1px solid #a9a9a9;
        }
      }
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 36px;
        letter-spacing: 5.76px;
        text-align: center;
        color: #222222;
      }
      .intro-wrapper {
        display: flex;
        justify-content: center;
        pre {
                font-family: "Noto Sans TC";
                font-weight: 500;
                font-size: 28.8px;
                line-height: 40px;
                color: #222222;
                letter-spacing: 5.76px;
                white-space: pre-wrap;
                word-wrap: break-word;
                margin-top: 0;
                margin-left: 55px;
                margin-right: 45px;
                padding-right: 10px;
                height: 320px;
                overflow-y: auto;
                // display: -webkit-box;
                // -webkit-box-orient: vertical;
                // -webkit-line-clamp: 4;
                // overflow: hidden;
            }
      }
    }
    .swiper-slide-active {
      transform: scale(1.3) translateX(45px);
    }
    .swiper-slide-prev {
        // transform: translateX(-240px);
        transform: translateX(-110px);
    }
    .swiper-slide-next {
        transform: translateX(220px);
    }
  }
}
</style>
