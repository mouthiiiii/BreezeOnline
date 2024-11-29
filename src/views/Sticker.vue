<script setup>
import { onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router"
import { useImageStore } from "../store/imageStore";

import stickerStage from "../assets/sticker_stage.png";

import "swiper/css";
import "swiper/css/pagination";

const route = useRoute()
const imageStore = useImageStore()

onMounted(() => {
  console.log(route.fullPath)
})

onUnmounted(() => {
  imageStore.clearImageData()
})
</script>
<template>
  <div class="bg-screenshot" v-if="route.fullPath !== '/Sticker'">
    <div class="stage"></div>
    <div class="bottom-stage">
      <img :src="stickerStage" alt="">

    </div>
  </div>
  <router-view></router-view>
  <div class="tips">感測影像不會儲存，僅供現場使用，請放心體驗</div>
</template>
<style lang="scss" scoped>
.bg-screenshot {
  position: absolute;
  z-index: -1;
  width: 100%;
  height: 100vh;
  background: linear-gradient(0deg, #6D96AF 1.05%, #7EA2B8 8.07%, #A4BDCE 26.6%, #C3D2E0 44.96%, #D9E2EC 62.88%, #E6EBF3 80.15%, #EAEEF6 96.04%);
  .bottom-stage {
    position: fixed;
    bottom: 81px;
    width: 100%;
    height: 240px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(180deg, #6D96AF -73.71%, #7EA2B8 -51.63%, #A4BDCE 6.64%, #C3D2E0 64.39%, #D9E2EC 120.72%, #E6EBF3 175.03%, #EAEEF6 225%);
    img {
    }
  }
}
.tips {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 81px;
  color: #FFFFFF;
  font-family: "Noto Sans TC";
  font-size: 40px;
  font-weight: 400;
  background-color: #333333;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
