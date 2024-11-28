<script setup>
import { ref, computed, onUnmounted, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useImageStore } from "../../store/imageStore";
import html2canvas from "html2canvas";

import bgSticker from "../../assets/bg-sticker.png";

const route = useRoute();
const router = useRouter();
const imageStore = useImageStore();

const photo = ref([]);
const frame = route.query.frame;
const photoAmount = route.query.photoAmount;

const backword = ref(10);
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
  await getImage(finalImage.value);
  clearInterval(idle);
  goTo("/Sticker/SendEmail");
}

async function getImage(image) {
  // 截圖功能
  const canvas = await html2canvas(image, {
    allowTaint: true, // 允许跨域图像
    useCORS: true, // 处理跨域
    width: image.scrollWidth, // 设置画布宽度为元素的实际宽度
    height: image.scrollHeight, // 设置画布高度为元素的实际高度
  });

  const resultDataURL = canvas.toDataURL("image/png");
  imageStore.setFinalImageData(resultDataURL);
}

const ulDynamicStyles = computed(() => {
  const styles = {
    paddingTop: '0'

    // Add more properties as needed
  };

  switch (photoAmount) {
    case "1":
      styles.paddingTop = "138px";
      break;
    case "2":
      styles.paddingTop = '295px'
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
    marginLeft: '0'

    // Add more properties as needed
  };

  switch (photoAmount) {
    case "1":
      styles.width = "575px";
      styles.height = "1000px";
      styles.marginLeft = "60px";
      break;
    case "2":
      styles.height = "420px"
      styles.width = "525px"
      styles.marginLeft = '85px'
      styles.marginBottom = '10px'

      break;
    case "3":
      styles.height = '320px'
      styles.width = "525px"
      styles.marginLeft = '55px'
      styles.marginBottom = '0px'
      break;
    case "4":
      styles.display = "inline-block"
      styles.width = "265px"
      styles.height = '480px'
      styles.marginRight = "10px"
      styles.marginLeft = "10px"
      styles.marginBottom = "15px"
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
      styles.marginTop = "-570px";
      break;
    case "2":
      styles.width = "415px"
      styles.height = "520px";
      styles.marginLeft = "50px"
      styles.marginTop = "-50px"
      break;
    case "3":
      styles.transformOrigin = "bottom left";
      styles.height = "550px"
      styles.marginTop = "-550px"
      break;
    case "4":
      styles.width = "480px"
      styles.marginLeft = "-110px"
      styles.marginTop = "100px"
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

const idle = setInterval(() => {
  // 10 秒自動返回首頁功能

  if (backword.value > 0) {
    backword.value--;
  } else {
    clearInterval(idle);
    router.push("/");
  }
}, 10000000);

onMounted(() => {
  photo.value = imageStore.imageData;
});

onUnmounted(() => {
  clearInterval(idle);
});
</script>
<template>
  <img class="position-absolute" :src="bgSticker" alt="">
  <div class="idle-reminder">{{ backword }}秒後自動返回首頁</div>
  <div class="confirm-wrapper">
    <div>
      <div class="complete-photo" ref="finalImage">
        <!-- <ul :style="{
          paddingTop: photoAmount === '2' ? '300px' : '170px',
        }">
          <li
            :style="liDynamicStyles"
            v-for="img in photo"
          >
          <img class="photo" :style="imgDynamicStyles" :src="img" alt="" />
          </li>
        </ul> -->
        <ul :style="ulDynamicStyles">
          <li :style="liDynamicStyles" v-for="img in photo">
            <img class="photo" :style="imgDynamicStyles" :src="img" alt="" />
          </li>
        </ul>
        <img class="img-frame" :src="frame" alt="" />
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
.position-absolute {
  position: absolute;
  z-index: -1;
}
.idle-reminder {
  font-family: GenSenRounded;
  font-weight: 500;
  font-size: 40px;
  color: var(--T4-color);
  text-align: center;
  margin-top: 96px;
  margin-bottom: 15px;
}
.confirm-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;

  .complete-photo {
    width: 688px;
    height: 1224px;
    overflow: hidden;
    text-align: center;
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
  }
  .btn_reshoot {
    color: #A9A9A9;
    background-color: #FFFFFF;
    margin-right: 25px;
  }
  .btn_confirm {
    color: #FFFFFF;
    background-color: #67D5D9;
    margin-left: 25px;
  }
}

.T1-color {
  color: var(--T1-color);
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
