<script setup>
import { useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const modules = [Autoplay];

const router = useRouter();

const portalList = [
  {
    name: '會員專區',
    nameEn: 'MEMBERSHIP',
    image: '',
    link: '/MemberShip'
  },
  {
    name: '微風精品線上',
    nameEn: 'BREEZEONLINE SHOP NOW',
    image: '',
    link: ''
  },
  {
    name: '品牌導覽',
    nameEn: 'BRAND GUIDE',
    image: '',
    link: '/BrandGuide'
  },
  {
    name: '商品推薦',
    nameEn: 'RECOMMENDED ITEM',
    image: '',
    link: '/Recommendation'
  }
]

function clickLink(path) {
  router.push({
    path: path,
  });
}
</script>
<template>
  <div class="home">
      <swiper
        class="swiper"
        :loop="true"
        :modules="modules"
        :allowTouchMove="false"
        :autoplay="{
          delay: 2500,
        }"
      >
        <swiper-slide>
          <img src="../assets/banner/banner001.png" alt="" />
        </swiper-slide>
        <swiper-slide>
          <img src="../assets/banner/banner002.png" alt="" />
        </swiper-slide>
        <swiper-slide>
          <img src="../assets/banner/banner003.png" alt="" />
        </swiper-slide>
      </swiper>
      <ul class="portal">
        <li v-for="portal in portalList">
          <button type="button" @click="clickLink(portal.link)">
            <div class="name">{{ portal.name }}</div>
            <div class="name-en">{{ portal.nameEn }}</div>
          </button>
        </li>
      </ul>
    </div>
</template>
<style lang="scss" scoped>
.home {
  width: 1080px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .swiper {
    max-width: 1080px;
    width: 100vh;
    .swiper-slide {
      display: flex;
      align-items: end;
      img {
        width: 100%;
      }
    }
  }
  .portal {
    border: 2px solid black;
    width: calc(100% - 56px);
    height: calc(100vh - 1174px);
    display: grid;
    column-gap: 24px;
    row-gap: 24px;
    grid-template-columns: repeat(2, 1fr);
    grid-auto-flow: dense;
    background-color: #444444;
    padding: 28px;
    li {
      button {
        width: 100%;
        height: 100%;
        background-color: #FFFFFF;
        border-radius: 12px;
        box-shadow: -4px 4px 12px 0px #00000040;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        .name {
          font-weight: 700;
          font-size: 48px;
          letter-spacing: 9.6px;
          color: #333333;
        }
        .name-en {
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
