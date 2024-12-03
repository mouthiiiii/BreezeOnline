<script setup>
import { onBeforeUnmount, ref, watch } from "vue";
import { useRoute } from "vue-router"
import QrcodeVue from "qrcode.vue";
import { useBrandQrcodeStore } from "../store/brandQrcode";
import { useCategoryStore } from "../store/brandCategory";

import LinkBreezeonline from "../assets/link_breezeonline.png";

const route = useRoute()
const brandQrcodeStore = useBrandQrcodeStore();
const categoryStore = useCategoryStore();

// 小白點的初始位置
const position = ref({ x: 902, y: 1440 });

// 是否正在拖動
const isDragging = ref(false);

// 用來記錄上一次觸控點的位置
const lastTouch = ref({ x: 0, y: 0 });

const isDialogOpen = ref(false);

const qrcodeValue = ref('')

// 開始觸控
const startDrag = (event) => {
  isDragging.value = true;

  // 獲取觸控點的初始位置
  const touch = event.touches[0];
  lastTouch.value = { x: touch.clientX, y: touch.clientY };
};

// 拖動過程
const onDrag = (event) => {
  if (!isDragging.value) return;

  const touch = event.touches[0];
  const deltaX = touch.clientX - lastTouch.value.x;
  const deltaY = touch.clientY - lastTouch.value.y;

  position.value.x += deltaX;
  position.value.y += deltaY;

  lastTouch.value = { x: touch.clientX, y: touch.clientY }; // 更新觸控點位置
};

// 結束觸控
const stopDrag = () => {
  isDragging.value = false;
};

function clickShowDialog() {
  isDialogOpen.value = !isDialogOpen.value;
}

function clickCloseDialog() {
  isDialogOpen.value = false;
}
watch(route, (newValue) => {
  isDialogOpen.value = false;
  console.log(newValue.fullPath)
  if(newValue.fullPath === '/BrandGuide') {
    brandQrcodeStore.setValue('https://www.breezeonline.com/')
  }
  setTimeout(() => {
    qrcodeValue.value = brandQrcodeStore.value
    console.log(brandQrcodeStore.value)
    
  }, 300);
}, {
  immediate: true
})

onBeforeUnmount(() => {
  categoryStore.setCategory('女士')
})
</script>
<template>
  <div class="drag-container">
    <div class="header">
      <div class="intro">BRAND GUIDE</div>
      <div class="intro" style="--unit: 48px">品牌導覽</div>
    </div>
    <!-- 小白點 -->
    <div
      class="draggable-dot"
      :style="{ left: position.x + 'px', top: position.y + 'px' }"
      @touchstart.passive="startDrag"
      @touchmove.passive="onDrag"
      @touchend="stopDrag"
      @touchcancel="stopDrag"
      @click="clickShowDialog"
    >
      <img
       class="dot-image"
       :style="{
        transform: isDialogOpen?'rotate(-5deg)': 'rotate(0)'
       }"
       :src="LinkBreezeonline" alt="" />
      <div class="draggable-scribe">前往官網</div>
    </div>
    <div
      class="qrcode-wrapper"
      :style="{
        left: isDialogOpen ? '280px' : position.x - 160 + 'px',
        top: isDialogOpen ? '575px' : position.y - 275 + 'px',
        transform: isDialogOpen ? 'scale(1)':'scale(0)'
      }"
    >
      <div class="qrcode-title">手機掃描QR code前往官網</div>
      <qrcode-vue
        :value="qrcodeValue"
        :size="428"
        level="M"
        foreground="black"
        background="transparent"
      />
      <button class="close-btn" type="button" @click="clickCloseDialog">
        <div class="cross"></div>
        關閉
      </button>
    </div>
    <router-view />
  </div>
</template>
<style lang="scss" scoped>
.header {
  margin-top: 48px;
  text-align: center;
  margin-bottom: 40px;
  .intro {
    --unit: 40px;
    font-family: "SourceHanSerifTC";
    font-weight: 700;
    font-size: var(--unit);
    font-weight: 700;
    color: #222222;
    letter-spacing: calc(var(--unit) * 12 / 100);
  }
}
/* 畫布區域 */
.drag-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

/* 小白點樣式 */
.draggable-dot {
  position: absolute;
  z-index: 999;
  left: 40px;
  top: 220px;
  width: 130px;
  height: 160px;
  cursor: grab;
  color: #23a1a7;
  display: flex;
  flex-direction: column;
  justify-content: center;
  .dot-image {
    transition: transform 0.3s;
  }
  .draggable-scribe {
    margin-top: -20px;
    font-size: 24px;
    text-align: center;
    text-shadow: 2px 2px 2px #ffffff;
  }
}

.qrcode-wrapper {
  position: absolute;
  z-index: 998;
  width: 520px;
  height: 590px;
  border: 1px solid #a9a9a9;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: top 0.3s, left 0.3s, transform 0.3s;
  .qrcode-title {
    font-family: Noto Sans TC;
    font-weight: 500;
    font-size: 32px;
    color: #333333;
    margin-top: 16px;
    margin-bottom: 26px;
  }
  .close-btn {
    display: flex;
    align-items: center;
    font-family: Noto Sans TC;
    font-weight: 500;
    font-size: 32px;
    color: #a9a9a9;
    background-color: transparent;
    .cross {
      --unit: 2px;
      width: 27px;
      height: 27px;
      clip-path: polygon(
        var(--unit) 0,
        50% calc(50% - var(--unit)),
        calc(100% - var(--unit)) 0,
        100% var(--unit),
        calc(50% + var(--unit)) 50%,
        100% calc(100% - var(--unit)),
        calc(100% - var(--unit)) 100%,
        50% calc(50% + var(--unit)),
        var(--unit) 100%,
        0 calc(100% - var(--unit)),
        calc(50% - var(--unit)) 50%,
        0 var(--unit)
      );
      background-color: #a9a9a9;
      margin-right: 12px;
    }
  }
}
</style>
