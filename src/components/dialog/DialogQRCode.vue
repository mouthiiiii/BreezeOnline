<script setup>
// 圖片+文字型 Dialog => 用於展示QR Code
import QrcodeVue from 'qrcode.vue';

const props = defineProps({
  dialogImage: String,
  dialogStyle: Object,
  tipToggle: Boolean,
  dialogInfo: String,
  maskOff: Boolean,
});
const emit = defineEmits(["closeModal"]);

function clickMask() {
  // 點擊到遮罩的訊息傳遞到父元件
  emit("closeModal");
}
</script>

<template>
  <div class="modal" :style="{ paddingTop: dialogStyle?.marginTop }">
    <div
      class="mask"
      @click="clickMask"
      :style="{ marginTop: '-' + dialogStyle?.marginTop }"
      v-if="!maskOff"
    ></div>
    <div class="modal-content" :style="{
      width: dialogStyle?.dialogWidth,
      backgroundColor: dialogStyle?.dialogBackgroundColor
      }">
      <qrcode-vue
          class="img"
          :value="dialogImage"
          :size="dialogStyle?.imgWidth || 250"
          level="M"
          :margin="3"
          foreground="black"
          background="#FFFFFF"
        />
      <div class="modal_intro">
        <slot />
        {{ dialogInfo }}
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal {
  position: absolute;
  z-index: 9999;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  .modal-content {
    position: absolute;
    width: 100%;
    height: 328px;
    display: flex;
    align-items: center;
    background-color: var(--T3-color);

    .img {
        width: 250px;
        height: 250px;
        margin-left: 48px;
        margin-right: 48px;
    }

    .modal_intro {
        font-family: Noto Sans TC Medium;
        font-weight: 500;
        font-size: 40px;
        color: var(--T2-color);
    }
  }
  .mask {
    position: absolute;
    width: 100%;
    min-height: 1920px;
    height: 100%;
    background-color: #00000066;
  }
}
</style>
