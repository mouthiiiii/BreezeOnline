<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";

import airobot from "./assets/airobot.png";
import QRcode from "./assets/QRcode.png";
import home from "./assets/home.png";
import previousIcon from "./assets/previous_icon.png";
import { watch } from "vue";
import ChatBot from "./views/ChatBot.vue";

const route = useRoute();
const router = useRouter();

const showPublicRouter = ref(false);

function clickLink(path) {
  if (path === -1) {
    router.go(-1);
  } else {
    router.push({
      path: path,
    });
  }
}

watch(route, (newValue) => {
  console.log(newValue.fullPath)
  showPublicRouter.value = newValue.fullPath !== "/" && newValue.fullPath !== "/ChatBot";
});
</script>

<template>
  <div class="header" v-if="route.fullPath !== '/ChatBot'">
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
  <div class="public-router" v-if="showPublicRouter">
    <button type="button" @click="clickLink(-1)" v-if="route.fullPath !== '/recommendation/RecommendationAnaylze'">
      <img :src="previousIcon" alt="" />
    </button>
    <span class="divider"  v-if="route.fullPath !== '/recommendation/RecommendationAnaylze'"></span>
    <button type="button" @click="clickLink('/')">
      <img :src="home" alt="" />
    </button>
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
  background-color: #222222;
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
    margin-top: 12px;
    display: flex;
    align-content: center;
    .intro-en {
      font-weight: 500;
      font-size: 30px;
      letter-spacing: 1.8px;
      color: #f0f0f0;
    }
  }
}
.public-router {
  position: absolute;
  z-index: 999;
  display: flex;
  align-items: center;
  height: 100px;
  border-radius: 0 0 12px 0;
  background-color: #d2ba84;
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
</style>
