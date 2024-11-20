<script setup>
import { useRouter } from 'vue-router'
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const modules = [Autoplay];

const router = useRouter()

const floorList = [
    {
        floor: 'B2',
    },
    {
        floor: 'B1',
    },
    {
        floor: '1F',
    },
    {
        floor: '2F',
    },
    {
        floor: '3F',
    },
    {
        floor: '4F',
    },
    {
        floor: '5F',
    },
    {
        floor: '6F',
    },
    {
        floor: '7F',
    },
    {
        floor: '46F',
    },
    {
        floor: '47F',
    },
    {
        floor: '48F',
    },
]

function clickLink(floor) {
    console.log(floor)
    router.push({
        path: "/floorGuide/FloorGuideInner",
        query: {
            floor: floor
        },
    })
}
</script>
<template>
    <div class="floor-guide">
        <div>
            <div class="header">
                <div class="intro">BRAND GUIDE</div>
                <div class="intro" style="--unit: 48px">品牌導覽</div>
            </div>
            <div>
                <ul class="floor-wrapper">
                    <li class="floor-item" v-for="floor in floorList">
                        <button type="button" @click="clickLink(floor.floor)">
                            <div class="floor">{{ floor.floor }}</div>
                        </button>
                    </li>
                </ul>
            </div>
        </div>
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
          <img src="../../assets/banner/image 339.png" alt="" />
        </swiper-slide>
        <swiper-slide>
          <img src="../../assets/banner/image 340.png" alt="" />
        </swiper-slide>
        <swiper-slide>
          <img src="../../assets/banner/image 341.png" alt="" />
        </swiper-slide>
      </swiper>
    </div>
</template>
<style lang="scss" scoped>
.floor-guide {
    display: flex;
    justify-content: center;
    margin-top: 48px;
    margin-left: 80px;
    margin-right: 80px;
    .header {
        text-align: center;
        margin-bottom: 40px;
        .intro {
            --unit: 40px;
            font-size: var(--unit);
            font-weight: 700;
            color: #222222;
            letter-spacing: calc(var(--unit) * 12 / 100);
        }
    }
    .floor-wrapper {
        display: grid;
            column-gap: 0px;
            row-gap: 0px;
            grid-template-columns: repeat(4, 1fr);
            grid-auto-flow: dense;
        margin-left: -17px;
        margin-right: -17px;
        text-align: center;
        .floor-item {
            width: 200px;
            height: 182px;
            // margin-right: 17px;
            // margin-left: 17px;
            animation: largeIn 0.5s ;

            @keyframes largeIn {
                0% {
                    transform: scale(0.3);
                } 100% {
                    transform: scale(1);
                }
            }
            button {
                width: 100%;
                height: 182px;
                background-color: transparent;
                .floor {
                    width: 100%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 60px;
                    border-right: 2px solid black;
                }
                &:active {
                    .floor {
                        color: #E30013;
                    }
                }
            }
        }
    }
    .swiper {
  position: fixed;
  bottom: 0;
  width: 100%;
  .swiper-slide {
    display: flex;
    align-items: end;
    img {
    width: 100%;
  }

  }
}
}
</style>