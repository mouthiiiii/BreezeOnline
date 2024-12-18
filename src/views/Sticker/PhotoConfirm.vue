<script setup>
import { ref, computed, onBeforeUnmount, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import html2canvas from "html2canvas";
import { useImageStore } from "../../store/imageStore";
import { useStageStore } from "../../store/stickerStageStore";

const route = useRoute();
const router = useRouter();
const imageStore = useImageStore();
const stageStore = useStageStore();

let observer;

const photo = ref([]);
const frame = route.query.frame;
const photoAmount = route.query.photoAmount;

// const backword = ref(10);
const showScreenShot = ref(false)

const finalImage = ref(null);

function goTo(path, query) {
  if (path === "back") {
    router.go(-1);
  } else {
    router.push({
      path: path,
      query: query,
    });
  }
}
async function photoConfirm() {
  // clearInterval(idle);
  goTo("/Sticker/SendEmail");
}

async function getImage(image) {
  // 截圖功能
  const canvas = await html2canvas(image, {
    allowTaint: true, // 允许跨域图像
    useCORS: true, // 处理跨域
    width: image.scrollWidth, // 设置画布宽度为元素的实际宽度
    height: 1224, // 设置画布高度为元素的实际高度
  });
  
  const resultDataURL = canvas.toDataURL("image/png");
  imageStore.setFinalImageData(resultDataURL);
  // 將 Canvas 內容轉為 `File` 對象
  canvas.toBlob((blob) => {
    if (blob) {
      // 創建 `File` 對象
      const file = new File([blob], "rotated-image.png", {
        type: "image/png",
        lastModified: Date.now(),
      });

      imageStore.setFile(file)
    }
  }, "image/png");

}

const ulDynamicStyles = computed(() => {
  const styles = {
    paddingTop: "0",
    // Add more properties as needed
  };

  switch (photoAmount) {
    case "1":
      styles.paddingTop = "138px";
      break;
    case "2":
      styles.paddingTop = "295px";
      break;
    case "3":
      styles.paddingTop = "187px";
      break;
    case "4":
      styles.paddingTop = "170px";
      break;
    default:
      break;
  }

  return styles;
});

const liDynamicStyles = computed(() => {
  const styles = {
    width: "auto",
    height: "auto",
    marginBottom: "0",
    marginLeft: "0",

    // Add more properties as needed
  };

  switch (photoAmount) {
    case "1":
      styles.width = "575px";
      styles.height = "1000px";
      styles.marginLeft = "60px";
      break;
    case "2":
      styles.height = "420px";
      styles.width = "525px";
      styles.marginLeft = "85px";
      styles.marginBottom = "10px";

      break;
    case "3":
      styles.height = "320px";
      styles.width = "525px";
      styles.marginLeft = "55px";
      styles.marginBottom = "0px";
      break;
    case "4":
      styles.display = "inline-block";
      styles.width = "265px";
      styles.height = "480px";
      styles.marginRight = "10px";
      styles.marginLeft = "10px";
      styles.marginBottom = "15px";
      break;
    default:
      break;
  }

  return styles;
});

const imgDynamicStyles = computed(() => {
  const styles = {
    marginBottom: "0",
    // Add more properties as needed
  };

  styles.transform = "rotate(90deg)";
  switch (photoAmount) {
    case "1":
      styles.transformOrigin = "bottom left";
      styles.height = "570px";
      styles.marginTop = "-573px";
      styles.marginLeft= "-1px";
      break;
    case "2":
      styles.width = "415px";
      styles.height = "520px";
      styles.marginLeft = "52px";
      styles.marginTop = "-50px";
      break;
    case "3":
      styles.transformOrigin = "bottom left";
      styles.height = "550px";
      styles.marginTop = "-550px";
      break;
    case "4":
      styles.width = "380px";
      styles.marginLeft = "-60px";
      styles.marginTop = "100px";
      break;
    default:
      break;
  }

  return styles;
});

function reshoot() {
  imageStore.clearImageData();
  goTo("back");
}

// const idle = setInterval(() => {
//   // 10 秒自動返回首頁功能

//   if (backword.value > 0) {
//     backword.value--;
//   } else {
//     clearInterval(idle);
//     router.push("/");
//   }
// }, 10000000);

onMounted(() => {
  photo.value = imageStore.imageData;
  stageStore.setStageToggle(true)
  setTimeout(() => {
    showScreenShot.value = true
  }, 500);
  observer = new MutationObserver(async (mutationsList) => {
    for (const mutation of mutationsList) {
      if (
        mutation.type === 'childList' &&
        document.querySelector('.complete-photo')
      ) {
        console.log('DOM init done');
        await getImage(finalImage.value);
        observer.disconnect();
        break;
      }
    }
  });

  observer.observe(finalImage.value, { childList: true, subtree: true });
});

onBeforeUnmount(() => {
  // clearInterval(idle);
  if (observer) {
    observer.disconnect(); // 清理 MutationObserver
  }
});
</script>
<template>
  <!-- <div class="idle-reminder">{{ backword }}秒後自動返回首頁</div> -->
  <div class="confirm-wrapper">
    <div>
      <div class="complete-photo" ref="finalImage">
        <ul :style="ulDynamicStyles">
          <li :style="liDynamicStyles" v-for="img in photo">
            <img class="photo" :style="imgDynamicStyles" :src="img" alt="" />
          </li>
        </ul>
        <img class="img-frame" :src="frame" alt="" />
      </div>
      <div class="final-image">
        <img :src="imageStore.finalImageData" alt="" />
        <div class="mask" :style="{ opacity: imageStore.finalImageData&&showScreenShot?'0':'1'}">
          <img :src="frame" alt="">
        </div>
      </div>

      <div class="mt-50 text-center">
        <button class="btn btn_reshoot" type="button" @click="reshoot">
          重新拍攝
        </button>
        <button class="btn btn_confirm" type="button" @click="photoConfirm">
          確認
        </button>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.idle-reminder {
  font-family: Noto Sans TC;
  font-weight: 500;
  font-size: 40px;
  color: #797979;
  text-align: center;
  margin-top: 96px;
  margin-bottom: 15px;
}
.confirm-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 169px;

  .complete-photo {
    width: 688px;
    height: 1224px;
    overflow: hidden;
    text-align: center;
    position: absolute;
    z-index: -2;
    .img-frame {
      position: relative;
      z-index: 2;
      width: 688px;
    }
    ul {
      position: absolute;
      z-index: 1;
      width: 688px;

      li {
        // overflow: hidden;
        display: flex;
        .photo {
        }
      }
    }
  }

  .final-image {
    width: 580px;
    height: 1031px;
    .mask {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      background-color: #FFFFFF;
      transition: opacity 2s;
    }
    img {
      position: absolute;
      z-index: 1;
      width: 580px;
    }
  }

  .btn {
    height: 90px;
    font-size: 48px;
    font-family: SourceHanSerifTC;
    line-height: 48px;
    font-weight: 500;
    border: none;
    padding-left: 48px;
    padding-right: 48px;
    padding-top: 21px;
    padding-bottom: 21px;
    box-shadow: -5px 5px 20px 0px #0000001A;

  }
  .btn_reshoot {
    color: #a9a9a9;
    background-color: #ffffff;
    margin-right: 25px;
  }
  .btn_confirm {
    color: #ffffff;
    background-color: #67d5d9;
    margin-left: 25px;
  }
}

.text-underline {
  text-decoration: underline;
}
.mt-50 {
  margin-top: 50px;
}
.text-center {
  text-align: center;
}
</style>
