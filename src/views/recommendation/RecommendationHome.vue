<script setup>
import { ref, onUnmounted, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useCameraStore } from "../../store/cameraStore";

const router = useRouter();
const cameraStore = useCameraStore();

let analyzeTimeout;

const videoDom = ref(null);

const isAnalyzing = ref(false);

function clickAnalyze() {
  isAnalyzing.value = true;

  analyzeTimeout = setTimeout(() => {
    isAnalyzing.value = false;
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
        <img
          class="analyze-loading"
          src="../../assets/gif/loading.gif"
          alt=""
        />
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
    margin-left: -185px;
    rotate: 90deg;
  }
}
.action-wrapper {
  margin-top: 48px;
  color: #222222;
  text-align: center;
  .analyze-wrapper {
    height: 300px;
    overflow: hidden;
    .analyze-loading {
      width: 100%;
      img {
        max-width: 100%;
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
