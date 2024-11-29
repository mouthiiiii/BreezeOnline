<script setup>
import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";

import BrandGuide from "../assets/home/BrandGuide.svg";
import BreezonlineShopNow from "../assets/home/BreezeonlineShopNow.svg";
import RecommendedBrand from "../assets/home/RecommendedBrand.svg";
import PhotoBooth from "../assets/home/PhotoBooth.svg"

import { getBanner } from "../api/apiDisplay";

import "swiper/css";
import { ref, onMounted } from "vue";

const modules = [Autoplay];

const router = useRouter();

const portalList = [
  {
    name: "品牌導覽",
    nameEn: "BRAND GUIDE",
    image: BrandGuide,
    link: "/BrandGuide",
  },
  {
    name: "品牌推薦",
    nameEn: "RECOMMENDED BRAND",
    image: RecommendedBrand,
    link: "/Recommendation",
  },
  {
    name: "微風精品線上",
    nameEn: "BREEZEONLINE SHOP NOW",
    image: BreezonlineShopNow,
    link: "/BreezeonlineShopNow",
  },
  {
    name: "拍貼機",
    nameEn: "PHOTO BOOTH",
    image: PhotoBooth,
    link: "/Sticker"
  }
];

const bannerList = ref(["",""])

async function apiGetBanner() {
  try {
    const response = await getBanner()
    bannerList.value = response.data
  } catch (err) {
    console.error(err)
  }
}

function clickLink(path) {
  router.push({
    path: path,
  });
}

onMounted(() => {
  // apiGetBanner()
})
</script>
<template>
  <div class="home">
    <swiper
      class="swiper"
      :loop="true"
      :modules="modules"
      :allowTouchMove="true"
      :autoplay="{
        delay: 5000,
      }"
      v-if="bannerList.length"
    >
      <!-- <swiper-slide v-for="banner in bannerList">
        <img :src="banner" alt="">
      </swiper-slide> -->
      <swiper-slide>
        <img src="../assets/banner/banner001.jpg" alt="" />
      </swiper-slide>
      <swiper-slide>
        <img src="../assets/banner/banner002.jpg" alt="" />
      </swiper-slide>
      <swiper-slide>
        <img src="../assets/banner/banner003.jpg" alt="" />
      </swiper-slide>
      <swiper-slide>
        <img src="../assets/banner/banner004.jpg" alt="" />
      </swiper-slide>
      <swiper-slide>
        <img src="../assets/banner/banner005.jpg" alt="" />
      </swiper-slide>
      <swiper-slide>
        <img src="../assets/banner/banner006.png" alt="" />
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
          <div class="name-en">{{ portalList[2].nameEn }}</div>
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
  .swiper {
    width: 100%;
    .swiper-slide {
      display: flex;
      align-items: end;
      img {
        width: 100%;
        aspect-ratio: 135/76;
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
      height: calc((100vh - 510px - 1080px * 76 / 135)/2);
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
          font-family: "SourceHanSerifTC";
          font-weight: 500;
          font-size: 36px;
          letter-spacing: 1.44px;
          color: #333333;
        }
      }
    }
  }
}
</style>
