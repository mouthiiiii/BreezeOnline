<script setup>
import { ref, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";

import Header from "./components/Header.vue";

import airobot from "./assets/airobot.png";
import QRcode from "./assets/QRcode.png";
import home from "./assets/home.png";
import previousIcon from "./assets/previous_icon.png";
import ChatBot from "./views/ChatBot.vue";

import { useCameraStore } from "./store/cameraStore";

const route = useRoute();
const router = useRouter();
const cameraStore = useCameraStore();

const showPublicRouter = ref(false);
const videoDom = ref(null)

function clickLink(path) {
  if (path === -1) {
    router.go(-1);
  } else {
    router.push({
      path: path,
    });
  }
}

onMounted(() => {
  cameraStore.cameraOn(videoDom.value);
})

watch(route, (newValue) => {
  console.log(newValue.fullPath);
  showPublicRouter.value =
    newValue.fullPath !== "/" && newValue.fullPath !== "/ChatBot";
});
</script>

<template>
  <Header v-if="route.fullPath !== '/ChatBot'" />
  <router-view />
  <video class="video-dom" ref="videoDom" autoplay v-show="false"></video>
  <div class="public-router" v-if="showPublicRouter">
    <button
      type="button"
      @click="clickLink(-1)"
      v-if="route.fullPath !== '/recommendation/RecommendationAnaylze' && !route.fullPath.includes('/Sticker')"
    >
      <img :src="previousIcon" alt="" />
    </button>
    <span
      class="divider"
      v-if="route.fullPath !== '/recommendation/RecommendationAnaylze' && !route.fullPath.includes('/Sticker')"
    ></span>
    <button type="button" @click="clickLink('/')">
      <img :src="home" alt="" />
    </button>
  </div>
  <div
    class="footer"
    :class="{ hide_footer: route.fullPath !== '/' &&
      route.fullPath !== '/recommendation/RecommendationAnaylze'}"
  
  >
    <div>
      <img :src="airobot" alt="" />
    </div>
    <div class="info">
      <div class="intro">嗨~親愛的顧客您好</div>
      <div class="intro">歡迎使用智能客服機器人</div>
      <div class="link-wrapper">
        <div class="intro-en">
          Scan the QR code on the right to access smart customer service
        </div>
      </div>
    </div>
    <div>
      <img :src="QRcode" alt="" />
    </div>
  </div>
  <!-- <ChatBot /> -->
</template>

<style lang="scss" scoped>
.public-router {
  position: absolute;
  top: 180px;
  left: 0;
  z-index: 999;
  display: flex;
  align-items: center;
  height: 100px;
  background-color: #84dade;
  .divider {
    height: 48px !important;
    border-right: 2px solid #ffffff99;
  }
  button {
    width: 120px;
    height: 100px;
    background-color: transparent;
    img {
      width: 36px;
      height: 36px;
    }
  }
}
.footer {
  position: fixed;
  z-index: 10000;
  bottom: 0;
  left: 0;
  height: 330px;
  padding-left: 46px;
  padding-right: 46px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: #222222;
  transition: bottom 0.3s;

  &.hide_footer {
    bottom: -330px;
  }
  
  button {
    width: 224px;
    height: 68px;
    border-radius: 12px;
    background-color: #d2ba84;
    color: #ffffff;
    border: none;
    &.intro {
      display: flex;
      justify-content: center;
    }
  }
  .info {
    margin-left: 23px;
  }
  .intro {
    --unit: 40px;
    --color: #ffffff;
    font-size: var(--unit);
    font-weight: 500;
    letter-spacing: calc(var(--unit) / 5);
    color: var(--color);
    display: flex;
    align-items: center;
  }
  .link-wrapper {
    margin-top: 36px;
    display: flex;
    align-content: center;
    .intro-en {
      font-weight: 500;
      font-size: 30px;
      letter-spacing: 1.8px;
      color: #f0f0f0;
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
}
</style>
