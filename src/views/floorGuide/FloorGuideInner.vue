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
    console.log(route.query)
})
</script>

<template>
    <div class="floor-guide-inner">
        <div class="header">{{ route.query.floor }}</div>
        <div class="brand-wrapper">
            <ul>
                <li v-for="brand in brandList">
                    <button type="button" @click="clickLink(brand)"></button>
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
    }
    .brand-wrapper {
        width: calc(100% - 160px);
        padding-left: 80px;
        padding-right: 80px;
        ul {
            display: grid;
            column-gap: 28px;
            row-gap: 24px;
            grid-template-columns: auto auto auto;
            width: (100%);
            margin-left: -14px;
            margin-right: -14px;
            margin-top: 60px;
            li {
                width: 288px;
                height: 168px;
                border: 2px solid #A9A9A9;
                border-radius: 4px;
                button {
                    width: 100%;
                    height: 100%;
                }
            }
        }
    }
}
</style>