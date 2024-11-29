<script setup>
import { onMounted, onUnmounted, watch } from "vue";
import { useRoute } from "vue-router"
import { useImageStore } from "../store/imageStore";
import { useStageStore } from "../store/stickerStage"

import stickerStage from "../assets/sticker_stage.png";

import "swiper/css";
import "swiper/css/pagination";

const route = useRoute()
const imageStore = useImageStore()
const stageStore = useStageStore()

onMounted(() => {
})

onUnmounted(() => {
  imageStore.clearImageData()
  stageStore.setStageToggle(false)
})
watch(stageStore.stage, (newValue) => {
  console.log('stage:' + newValue)
})
</script>
<template>
  <div class="bg-screenshot" v-if="route.fullPath !== '/Sticker'">
    <div class="stage" :style="{ width: stageStore.stage?'calc(100% - 170px)':'0'}"></div>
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
  display: flex;
  justify-content: center;
  .stage {
    position: relative;
    z-index: 3;
    height: calc(100vh - 320px);
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.7) 0.03%, rgba(255, 255, 255, 0) 100%);
    clip-path: polygon(calc(100% / 4) 0, calc(100% * 3 / 4) 0, 100% 100%, 0 100%);
    transition: width .3s;

  }
  .bottom-stage {
    position: fixed;
    z-index: 2;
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
  z-index: 999;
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
