<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import floorData from '../../mockon/floorData.json'

const route = useRoute()
const router = useRouter()

const brandList = ref([1,2,3,4])

function clickLink(query) {
    router.push({
        path: "/floorGuide/FloorGuideBrand",
        query: query
    })
}

onMounted(() => {
    brandList.value = floorData[route.query.floor]
})
</script>

<template>
    <div class="floor-guide-inner">
        <div class="header">{{ route.query.floor }}</div>
        <div class="brand-wrapper">
            <ul>
                <li v-for="brand in brandList">
                    <button type="button" @click="clickLink(brand)">
                        <img :src="brand.logo" alt="">
                    </button>
                </li>
            </ul>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.floor-guide-inner {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .header {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 100px;
        margin-bottom: 32px;
        width: 150px;
        height: 150px;
        border: 4px solid #222222;
        border-radius: 8px;
        font-weight: 700;
        font-size: 80px;
        font-family: Arial, Helvetica, sans-serif;
        color: #222222;
    }
    .brand-wrapper {
        margin-top: 60px;
        ul {
            display: grid;
            column-gap: 28px;
            row-gap: 24px;
            grid-template-columns: repeat(3, 1fr);
            grid-auto-flow: dense;
            width: calc(100% - 160px);
            // height: fit-content;
            max-height: 1200px;
            padding-left: 80px;
            padding-right: 80px;
            overflow-y: auto;
            li {
                width: 288px;
                height: 192px;
                border: 2px solid #A9A9A9;
                border-radius: 4px;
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
                    height: 100%;
                    padding: 0;
                    img {
                        max-width: 100%;
                    }
                }

            }
        }
    }
}
</style>