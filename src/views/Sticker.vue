<script setup>
import { onUnmounted } from "vue";
import { useImageStore } from "../store/imageStore";

import "swiper/css";
import "swiper/css/pagination";

const imageStore = useImageStore()

onUnmounted(() => {
  imageStore.clearImageData()
})
</script>
<template>
  <router-view></router-view>
  <div class="tips">感測影像不會儲存，僅供現場使用，請放心體驗</div>
</template>
<style lang="scss" scoped>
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
