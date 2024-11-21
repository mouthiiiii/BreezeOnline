<script setup>
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router'

import floorData from "../../mockon/floorData.json"

const route = useRoute()
const router = useRouter()

const isDetailShow = ref(false)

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

const recommendList = getRandomItemsFromFloorData(floorData, 3);
console.log(recommendList)

function clickLink(query) {
    router.push({
        path: "/floorGuide/FloorGuideBrand",
        query: query
    })
    isDetailShow.value = false
}

function clickShowDetail() {
    isDetailShow.value = !isDetailShow.value
    
}

onMounted(() => {
    console.log(route.query.product)
})
</script>
<template>
    <div class="floor-guide-brand">
        <div class="logo-wrapper">
            <img :src="route.query.logo" alt="">
        </div>
        <hr>
        <div class="intro">
            <div class="info">
                <div class="title">{{ route.query.name }}</div>
                <pre v-html="route.query.detail" :class="{ show_all_detail:isDetailShow}"></pre>
                <button class="intro-btn" type="button" @click="clickShowDetail()">{{ isDetailShow ? '收起全文':'展開全文'}}<img src="../../assets/arrow-down.png" :style="{ rotate: isDetailShow ? '180deg': '0deg'}" alt=""></button>
            </div>
            <div class="extra">
                <div class="title">你可能有興趣</div>
                <ul class="brand-wrapper">
                    <li v-for="recommend in recommendList">
                        <button class="brand-link" type="button" @click="clickLink(recommend)">
                            <img :src="recommend.logo" alt="">
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.floor-guide-brand {
    margin-top: 128px;
    margin-right: 40px;
    margin-left: 40px;
    padding-right: 40px;
    padding-left: 40px;
    width: 920px;
    max-height: calc(100vh - 480px);
    overflow: auto;
    .logo-wrapper {
        width: 100%;
        margin-bottom: 36px;
        img {
            width: 100%;
            box-sizing: border-box;
            border: 1px solid #A9A9A9;
            border-radius: 12px;
        }
    }
    .intro {
        .info {
            margin-top: 36px;
            margin-bottom: 48px;
            .title {
                font-weight: 700;
                font-size: 64px;
                color: #303030;
                margin-bottom: 36px;
            }
            pre {
                font-weight: 500;
                font-size: 32px;
                line-height: 50px;
                color: #303030;
                white-space: pre-wrap;
                word-wrap: break-word;
                display: -webkit-box;
                -webkit-box-orient: vertical;
                -webkit-line-clamp: 4;
                overflow: hidden;
                margin-bottom: 16px;
            }
            .show_all_detail {
                -webkit-line-clamp: 100 !important;
            }
            .intro-btn {
                width: 200px;
                height: 40px;
                border-radius: 56px;
                background-color: #E0E0E0;
                font-size: 32px;
                color: #666666;
                font-weight: 500;
                display: flex;
                justify-content: center;
                align-items: center;
                img {
                    margin-left: 10px;
                }
            }
        }
        .extra {
            .title {
                font-weight: 700;
                font-size: 32px;
                color: #222222;
                margin-bottom: 24px;
            }
            .brand-wrapper {
                display: grid;
                column-gap: 28px;
                grid-template-columns: repeat(3, 1fr);
                grid-auto-flow: dense;
                .brand-link {
                    width: 288px;
                    background-color: transparent;
                    img {
                        width: 100%;
                        border: 1.2px solid #A9A9A9;
                        border-radius: 12px;
                    }
                }
            }
        }
    }
}
</style>