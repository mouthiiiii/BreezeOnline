<script setup>
import { useRouter } from "vue-router"
import { Swiper, SwiperSlide } from "swiper/vue"
import { Autoplay } from "swiper/modules"

import "swiper/css"

const modules = []

const router = useRouter()

function clickLink(path) {
    router.push(path)
}

</script>
<template>
    <div>
        <div class="portal">
            <div>
                <button class="link-card top_link" type="button" @click="clickLink('/About')">
                    <div class="img-wrapper">
                        <img src="../assets//breezeLogo.png" alt="">
                    </div>
                    <div>
                        <div class="title">關於微風南山</div>
                        <div class="subtitle">About Breeze Nan Shan</div>
                    </div>
                </button>
                <div class="section_wrapper">
                    <button class="link-card section_link" type="button" @click="clickLink('/FloorGuide')">
                        <div>
                            <img src="../assets/ep_guide.png" alt="">
                        </div>
                        <div class="title">樓層導覽</div>
                        <div class="subtitle">Floor guide</div>
                    </button>
                    <button class="link-card section_link" type="button" @click="clickLink('/Recomendation')">
                        <div>
                            <img src="../assets/recommendation.png" alt="">
                        </div>
                        <div class="title">智能推薦</div>
                        <div class="subtitle">recommend</div>
                    </button>
                </div>
            </div>
        </div>
        <div>
            <swiper class="swiper" :loop="true">
                <swiper-slide>
                    <img src="../assets/banner/image 339.png" alt="">
                </swiper-slide>
                <swiper-slide>
                    <img src="../assets/banner/image 340.png" alt="">
                </swiper-slide>
                <swiper-slide>
                    <img src="../assets/banner/image 341.png" alt="">
                </swiper-slide>
            </swiper>
        </div>
    </div>
    
    <!-- <div class="test">
        <button @click="router.push('/FloorGuide')" type="button">FloorGuide</button>
        <button @click="router.push('/CategoryTour')" type="button">CategoryTour</button>
        <button @click="router.push('/Recommendation')" type="button">Recommendation</button>
    </div> -->
</template>
<style lang="scss" scoped>
.portal {
    width: 1080px;
    height: 790px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.link-card {
    border-radius: 12px;
    border: 4px solid #303030;
    box-shadow: -10px 10px 24px 0px #0000001A;
    background-color: #FFFFFF;
    color: #222222;
    &:active {
        background-color: #222222;
        color: #FFFFFF;
    }
}
.top_link {
    width: 820px;
    height: 187px;
    display: flex;
    justify-content: center;
    align-items: center;
    .img-wrapper {
        margin-right: 72px;
        img {
            width: 120px;
            height: 120px;
        }
    }
    .title {
        font-weight: 700;
        font-size: 64px;
        letter-spacing: 12.8px;
    }
    .subtitle {
        font-weight: 500;
        font-size: 32px;
        letter-spacing: 1.28px;
    }
}
.section_wrapper {
    display: flex;
    justify-content: space-between;
    margin-top: 63px;
    .section_link {
        width: 360px;
        height: 360px;
        .title {
            font-weight: 700;
            font-size: 48px;
            letter-spacing: 9.6px;
        }
        .subtitle {
            font-weight: 500;
            font-size: 36px;
            letter-spacing: 1.44px;
        }
    }
}
.swiper {
    width: 1080px;
    img {
        width: 100%;
    }
}
</style>