<script setup>
// 圖片型 Dialog => 用於展示圖片
import activePosition from "../../assets/activePosition.png"
import closeIcon from "../../assets/close.svg"

import { useMachineLocationStore } from "../../stores/machineLocationStore";

const props = defineProps({
  dialogImage: String,
  dialogStyle: Object,
  tipToggle: Boolean,
  position: Boolean,
});
const emit = defineEmits(["closeModal"]);

const machineLocationStore = useMachineLocationStore();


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
    ></div>
    <div class="modal-content" :style="{ width: dialogStyle?.dialogWidth }">
      <img
        :src="dialogImage"
        alt=""
        :style="{ width: dialogStyle?.imgWidth }"
      />
      <button class="close-dialog_btn" @click="clickMask" v-if="tipToggle">
        <img :src="closeIcon" alt="">
        關閉
    </button>
    </div>
    <img class="active_position_B" :src="activePosition" alt="" v-if="position">
  </div>
</template>

<style lang="scss" scoped>
.modal {
  position: fixed;
  z-index: 9999;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: center;
  .modal-content {
    position: absolute;
    width: 90%;
    text-align: center;

    .close-dialog_btn {
        font-size: 64px;
        color: var(--T3-color);
        background-color:transparent;
        border: none;
    }
  }
  .mask {
    position: absolute;
    width: 100%;
    min-height: 1920px;
    height: 100%;
    background-color: #00000066;
  }
  .active_position_A {
    position:absolute;
    z-index: 100;
    right: 240px;
    top: 160px;
  }
  .active_position_B {
    position:absolute;
    z-index: 100;
    right: 490px;
    top: 230px;
  }
}
</style>
