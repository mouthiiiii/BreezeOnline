<script setup>
import { ref, onUnmounted, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useCameraStore } from "../../store/cameraStore";
import gifLoading from "../../assets/gif/loading.gif"

const router = useRouter();
const cameraStore = useCameraStore();

let analyzeTimeout;

const videoDom = ref(null);

const isAnalyzing = ref(false);

function clickAnalyze() {
  isAnalyzing.value = true;

  analyzeTimeout = setTimeout(() => {
    router.push({
      path: "/recommendation/RecommendationAnaylze",
    });
  }, 5000);
}

onMounted(() => {
  cameraStore.cameraOn(videoDom.value);
});

onUnmounted(() => {
  clearTimeout(analyzeTimeout);
});
</script>
<template>
  <div>
    <div class="camera">
      <video ref="videoDom" autoplay></video>
    </div>
    <div class="action-wrapper">
      <div class="analyze-wrapper" v-if="isAnalyzing">
        <div class="header">
          <div>分析中</div>
          <div class="loading-gif">
            <img :src="gifLoading" alt="">
          </div>
        </div>
        <div class="analyze-loading"></div>
      </div>
      <div v-if="!isAnalyzing">
        <div class="intro">請脫下口罩、帽子進行辨識</div>
        <div class="note">感測影像不會儲存，僅供現場使用，請放心體驗</div>
      </div>
      <div v-if="!isAnalyzing">
        <button
          class="btn-red intro"
          style="--unit: 64px"
          type="button"
          @click="clickAnalyze()"
        >
          開始分析
        </button>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.camera {
  width: 100%;
  aspect-ratio: 1/1;
  overflow: hidden;

  video {
    // width: 100%;
    height: 100%;
    margin-left: -180px;
    rotate: 90deg;
  }
}
.action-wrapper {
  margin-top: 48px;
  color: #222222;
  text-align: center;
  .analyze-wrapper {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .header {
      display: flex;
      justify-content: center;
      align-items: center;
      font-family: SourceHanSerifTC;
      font-weight: 700;
      font-size: 80px;
      height: 72px;
      color: #333333;
      margin-bottom: 36px;
      .loading-gif {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100px;
        height: 100px;
        img {

          width: 200px;
          height: 200px;
        }
      } 
    }
    .analyze-loading {
      width: 830px;
      height: 36px;
      margin-top: 36px;
      box-shadow: 1px 1px 4px 0px #00000040 inset;
      border-radius: 4px;
      &::after {
        content: '';
        display: block;
        position: relative;
        z-index: 10;
        width: 50%;
        height: 100%;
        background: linear-gradient(to right, #84DADE 0%, #67D5D9 100%);
        box-shadow: 0px 4px 16px 0px #68D3D9,2px 2px 4px 0px #22ACB2;
        animation: animationWidthGrow 5s forwards;
      }
      @keyframes animationWidthGrow {
        0% {
          width: 0%;
        } 50% {
          width: 20%
        } 70% {
          width: 50%
        } 100% {
          width: 100%;
        }
      }
    }
  }
  .intro {
    --unit: 48px;
    font-size: var(--unit);
    font-family: "SourceHanSerifTC";
    font-weight: 700;
    letter-spacing: calc(var(--unit) * 12 / 100);
  }
  .note {
    font-family: "SourceHanSerifTC";
    font-weight: 500;
    font-size: 32px;
  }
  .btn-red {
    width: 400px;
    height: 125px;
    background-color: #67d5d9;
    margin-top: 42px;
    color: #ffffff;
    font-family: "SourceHanSerifTC";
    font-weight: 900;
    &:active {
      box-shadow: 8px 8px 16px 0px #00000040 inset;
    }
  }
}
</style>
