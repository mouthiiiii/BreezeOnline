<script setup>
import { ref, onUnmounted, onMounted } from "vue";
import { useRouter } from "vue-router";
import html2canvas from "html2canvas";
import { useCameraStore } from "../../store/cameraStore";
import { useRecommendStore } from "../../store/recommendStore";

import gifLoading from "../../assets/gif/loading.gif"

import { postRecommendUser } from "../../api/apiBrand";

const router = useRouter();
const cameraStore = useCameraStore();
const recommendStore = useRecommendStore();

let analyzeTimeout;

const videoDom = ref(null);

const isAnalyzing = ref(false);

async function apiPostRecommendUser(formData) {
  try {
    const response = await postRecommendUser({
      top_k: 10,
    }, formData)
    recommendStore.setRecommendList(response.data)
    console.log(response.data)
  } catch (error) {
    console.error(error)
  }
}

function base64UrlEncode(str) {
  return str.replace('data:image/png;base64,', '')
}

function getImage(image) {
  // 截圖功能
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")
  canvas.width = image.videoHeight;
  canvas.height = image.videoWidth;

  ctx.clearRect(0,0, canvas.width, canvas.height);
  
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(90 * Math.PI / 180);
  ctx.drawImage(image, -image.videoWidth / 2, -image.videoHeight / 2);

  // 將 Canvas 內容轉為 `File` 對象
  canvas.toBlob((blob) => {
    if (blob) {
      // 創建 `File` 對象
      const file = new File([blob], "rotated-image.png", {
        type: "image/png",
        lastModified: Date.now(),
      });

      console.log(file); // 這裡的 file 就像是上傳的文件
      // 接下來可以用 FormData 上傳到伺服器
      const Data = new FormData();
      Data.append("upload_file", file)
    
      apiPostRecommendUser(Data)
    }
  }, "image/png");
  
}

function clickAnalyze() {
  isAnalyzing.value = true;
  analyzeTimeout = setTimeout(() => {
    getImage(videoDom.value)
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
