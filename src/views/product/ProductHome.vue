<script setup>
import { useRouter } from 'vue-router'
import productData from '../../mockon/productData.json'

const router = useRouter()

function clickLink(product) {
    router.push({
        path: '/product/ProductInner',
        query: product
    })
}

</script>
<template>
    <div class="products">
        <div class="header">
            <div class="title" style="--unit:40px">Products</div>
            <div class="title" style="--unit:48px">商品介紹</div>
        </div>
        <ul class="product-wrapper">
            <li v-for="product in productData">
                <button type="button" @click="clickLink(product)">
                    <img :src="product.image" alt="">
                    <div class="product-name">{{ product.name }}</div>
                </button>
            </li>
        </ul>
    </div>
</template>
<style lang="scss" scoped>
.products {
    .header {
        margin-top: 48px;
        .title {
            font-size: var(--unit);
            font-weight: 700;
            letter-spacing: calc(var(--unit) * 12 / 100);
            color: #222222;
            text-align: center;
        }
    }
    .product-wrapper {
        margin-top: 64px;
        margin-left: 76px;
        margin-right: 23px;
        padding-right: 53px;
        display: grid;
        column-gap: 32px;
        row-gap: 24px;
        grid-template-columns: repeat(3, 1fr);
        grid-auto-flow: dense;
        width: calc(100% - 152px);
        height: 1300px;
        overflow-y: auto;
        overflow-x: hidden;
        li {
            width: 288px;
            button {
                background-color: transparent;
                img {
                    max-width: 100%;
                    border: 2px solid #A9A9A9;
                    border-radius: 12px;
                }
                .product-name {
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 2;
                    overflow: hidden;
    
                    font-weight: 700;
                    font-size: 24px;
                    line-height: 32px;
                    letter-spacing: 2.88px;
                    color: #222222;
                }
            }
        }
    }
}
</style>