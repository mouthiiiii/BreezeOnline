<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";

import floorData from "../../mockon/floorData.json"

import "swiper/css";

const modules = [];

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

const recommendList = getRandomItemsFromFloorData(floorData, 10);
console.log(recommendList);
</script>
<template>
    <div class="banner-wrapper">
        <swiper
        class="swiper"
        :slidesPerView="2"
        :centeredSlides="true"
        :spaceBetween="120"
        :loop="true"
        :modules="modules"
      >
        <swiper-slide v-for="(recommend, index) in recommendList">
            <div class="rank">TOP{{ index + 1 }}</div>
            <div class="logo-wrapper">
                {{ recommend.name }}
            </div>
        </swiper-slide>
      </swiper>
    </div>
</template>
<style lang="scss" scoped>
.banner-wrapper {

    .swiper {
        margin-top: 364px;
        overflow: visible;
        .swiper-slide {
            width: 570px;
            height: 786px;
            border: 4px solid #222222;
            border-radius: 19.2px;
            transition: transform 0.3s;
            transition-delay: 0.1s;
            overflow: hidden;
            .rank {
                position: absolute;
                width: 180px;
                height: 75px;
                border-radius: 0 0 19.2px 0;
                background-color: #E30013;
                display: flex;
                justify-content: center;
                align-items: center;
                font-weight: 500;
                font-size: 48px;
                color: #FFFFFF;
            }
            .logo-wrapper {
                width: 100%;
                height: 454px;
                border-bottom: 1px solid #A9A9A9;
            }
        }
        .swiper-slide-active {
            transform: scale(1.3);
        }
    }
}
</style>