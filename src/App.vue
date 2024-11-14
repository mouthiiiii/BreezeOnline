<script setup>
import airobot from './assets/airobot.png'
import QRcode from './assets/QRcode.png'
import floorData from './mockon/floorData.json'

</script>

<template>
  <div class="header">
    <div>
      <img :src="airobot" alt="">
    </div>
    <div>
      <div class="intro">嗨~帥哥你好</div>
      <div class="intro">歡迎使用智能客服機器人</div>
      <div class="link-wrapper">
        <button class="intro" style="--unit: 36.9px; --color: #FFFFFF" type="button">點擊進入</button>
        <div class="intro" style="--unit: 24px;margin-left: 24px;">或掃描右方QR code</div>
      </div>
    </div>
    <div>
      <img :src="QRcode" alt="">
    </div>
  </div>
  <router-view />
</template>

<style lang="scss" scoped>
.header {
  height: 330px;
  padding-left: 46px;
  padding-right: 46px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  border-bottom: 1px solid #CCCCCC;
  background-color: #222222;
  button {
    width: 224px;
    height: 68px;
    border-radius: 12px;
    background-color: #D2BA84;
    color: #FFFFFF;
    border: none;
    &.intro {
      display: flex;
      justify-content: center;
    }
  }
  .intro {
    --unit: 40px;
    --color: #FFFFFF;
    font-size: var(--unit);
    font-weight: 500;
    letter-spacing: calc(var(--unit) / 5);
    color: var(--color);
    display: flex;
    align-items: center;
  }
  .link-wrapper {
    margin-top: 48px;
    display: flex;
    align-content: center;
  }
}
</style>
