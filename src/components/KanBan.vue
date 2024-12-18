<script setup>
import { ref, onMounted } from "vue"
import QrcodeVue from "qrcode.vue";

import camera from "../assets/camera.svg"
import replay from "../assets/replay.svg"
import fb from "../assets/fb.png"
import ig from "../assets/ig.png"
import qrcodeLoading from "../assets/gif/qrcode-loading.gif"
import qrcodeFail from "../assets/qrcode-fail.svg"

const props = defineProps({
    image: String,
})

const emits = defineEmits(['rebuild'])

const fbText = ['B', 'r','e','e','z','e','o','n','l','i','n','e','.','c','o','m']
const igText = ['b','r','e','e','z','e','o','n','l','i','n','e','o','f','f','i','c','i','a','l']
const fbDOM = ref("")
const igDOM = ref("")
const qrcodeShow = ref(false)

function clickQrcodeRebuild () {
    emits('rebuild')
}

onMounted(() => {
    setTimeout(() => {

        for(let i=0;i<=Math.max(fbText.length, igText.length);i++) {
            setTimeout(() => {
                if(fbText[i]) {
                    fbDOM.value += fbText[i]
                }
                if(igText[i]) {
                    igDOM.value += igText[i]
                }
                if(fbDOM.value.length === fbText.length && igDOM.value.length === igText.length) {
                    qrcodeShow.value = true
                }
            }, i*10);
        }
    }, 500)
})

</script>
<template>
  <div class="kan-ban">
    <div class="bracket_top">
      <div class="bracket"></div>
      <div class="bracket"></div>
    </div>
    <div class="screen">
        <div class="header">
            <div class="title">
                <img :src="camera" alt="">
                <div>拍貼機</div>
            </div>
            <div class="intro">
                <div>歡迎轉發社群分享</div>
                <div>也別忘了打卡標記</div>
            </div>
            <div class="footer">
                <div class="info">
                    <img :src="fb" alt="">
                    <div>{{ fbDOM }}</div>
                </div>
                <div class="info">
                    <img :src="ig" alt="">
                    <div>{{ igDOM }}</div>
                </div>
            </div>
        </div>
        <div class="qrcode-wrapper">
            <div class="wrapper" :style="{ opacity: qrcodeShow? '1':'0'}">
                <qrcode-vue
                    class="qr_img"
                    :value="image"
                    :size="265"
                    level="M"
                    foreground="black"
                    background="transparent"
                    v-if="image && image !== 'error'"
                />
                <div class="qr-placeholder" :style="{ opacity: !image || image === 'error'?'1':'0',
                marginTop: image === 'error'?'0':'48px'
                }">
                    <div class="placeholder-wrapper">
                        <img :src="qrcodeLoading" alt="" v-if="image !== 'error'">
                        <img :src="qrcodeFail" alt="" :style="{
                            width: image === 'error'?'200px':'100%'
                        }">
                    </div>
                    <div class="animation-building" v-if="image !== 'error'">
                        <span>生</span>
                        <span>成</span>
                        <span>中</span>
                    </div>
                    <div class="build-failed" v-if="image === 'error'">生成失敗</div>
                    <button class="rebuild" type="button" @click="clickQrcodeRebuild" :style="{
                        opacity: image === 'error'?'1':'0'
                    }" :disabled="image !== 'error'">
                        <img :src="replay" alt="">
                        <div>重新生成</div>
                    </button>
                </div>
            </div>
            <div class="footer">
                <div>沒有收到照片的email嗎?</div>
                <div>掃描上方QR Code獲取您的照片</div>
            </div>
        </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.kan-ban {
  width: 570px;
  .bracket_top {
    display: flex;
    justify-content: space-between;
    margin-right: 60px;
    margin-left: 60px;
    height: 140px;
    .bracket {
      --top-weight: 12px;
      --bottom-weight: 16px;
      --mid-weight: 33px;
      width: 108px;
      height: 100%;
      clip-path: polygon(
        0 0,
        100% 0,
        100% var(--top-weight),
        calc(50% + var(--mid-weight) / 2) var(--top-weight),
        calc(50% + var(--mid-weight) / 2) calc(100% - var(--bottom-weight)),
        92% calc(100% - var(--bottom-weight)),
        92% 100%,
        8% 100%,
        8% calc(100% - var(--bottom-weight)),
        calc(50% - var(--mid-weight) / 2) calc(100% - var(--bottom-weight)),
        calc(50% - var(--mid-weight) / 2) var(--top-weight),
        0 var(--top-weight)
      );
      background: linear-gradient(to bottom, #DAE0E8 0, #DAE0E8 var(--top-weight), #C5CBD8 var(--top-weight), #C5CBD8 calc(100% - var(--bottom-weight)), #DAE0E8 calc(100% - var(--bottom-weight)), #DAE0E8 100%);
    }
  }
  .screen {
    margin-top: 12px;
    box-shadow: 0 0 0 12px #C5CBD8;
    border: 12px solid #DAE0E8;
    height: 925px;
    background-color: #FFFFFF;
    .header {
        .title {
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: SourceHanSerifTC;
            font-weight: 700;
            font-size: 48px;
            color: #333333;
            margin-top: 57px;
            img {
                margin-right: 15px;
            }
        }
        .intro {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-family: Noto Sans TC;
            font-weight: 500;
            font-size: 32px;
            line-height: 48px;
            margin-top: 48px;
        }
        .footer {
            margin-top: 48px;
            margin-left: 25px;
            margin-right: 25px;
            border-bottom: 2px solid #C5CBD8;
            padding-bottom: 38px;
            .info {
                display: flex;
                justify-content: start;
                align-items: center;
                font-family: Noto Sans TC;
                font-weight: 700;
                font-size: 32px;
                letter-spacing: 6.4px;
                height: 50px;
                img {
                    margin-right: 12px;
                }
            }
        }
    }
    .qrcode-wrapper {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        .wrapper {
            position: relative;
            width: 100%;
            height: 335px;
            display: flex;
            justify-content: center;
            transition: opacity .3s;
            .qr_img {
                position: absolute;
                margin-top: 48px;
                transition: opacity .3s;
            }
            .qr-placeholder {
                display: flex;
                flex-direction: column;
                align-items: center;
                position: absolute;
                margin-top: 48px;
                width: 265px;
                overflow: hidden;
                transition: opacity .3s, margin-top .3s;
                .placeholder-wrapper {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 265px;
                    img {
                        width: 100%;
                        position: absolute;
                        transition: width .3s;
                    }
                }
                .animation-building {
                    display: flex;
                    justify-content: center;
                    margin-top: -30px;
                    font-family: Noto Sans TC;
                    font-weight: 500;
                    color: #333333;
                    font-size: 20px;
                    span {
                        @for $i from 1 through 3 {
                            &:nth-child(#{$i}) {
                                animation: jump 1.8s infinite;
                                animation-delay: $i * 0.3s;
                            }
                        }
                    }
                    @keyframes jump {
                        0% {
                            transform: translateY(0);
                        } 20% {
                            transform: translateY(-5px);
                        } 40%, 100% {
                            transform: translateY(0);
                        }
                    }
                }
                .build-failed {
                    display: flex;
                    justify-content: center;
                    margin-top: -30px;
                    font-family: Noto Sans TC;
                    font-weight: 500;
                    color: #333333;
                    font-size: 20px;
                }
                .rebuild {
                    width: 128px;
                    height: 45px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: Noto Sans TC;
                    font-weight: 500;
                    font-size: 20px;
                    color: #FFFFFF;
                    background-color: #67D5D9;
                    transition: opacity .3s;
                }
            }
        }
        .footer {
            margin-top: 16px;
            text-align: center;
            font-family: Noto Sans TC;
            font-weight: 500;
            font-size: 27px;
            color: #333333;
            line-height: 43.15px;
        }
    }
  }
}
</style>
