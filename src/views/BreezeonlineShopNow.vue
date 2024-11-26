<script setup>
import breezeonlineNow from '../assets/breezeonline_now.png'
</script>
<template>
    <div class="breezeonline-shop-now">
        <div class="header">
          <div class="intro">BREEZEONLINE SHOP NOW</div>
          <div class="intro" style="--unit: 48px">微風精品線上</div>
        </div>
        <div>
            <img class="breezeonline-now" :src="breezeonlineNow" alt="">
        </div>
    </div>
  <router-view />
</template>
<style lang="scss" scoped>
.breezeonline-shop-now {

    .header {
      margin-top: 48px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-bottom: 64px;
      .intro {
        --unit: 40px;
        font-family: "SourceHanSerifTC";
        max-width: 600px;
        text-align: center;
        margin-right: auto;
        margin-left: auto;
        font-weight: 700;
        font-size: var(--unit);
        font-weight: 700;
        color: #222222;
        letter-spacing: calc(var(--unit) * 12 / 100);
      }
    }
    .breezeonline-now {
      width: 100%;
    }
}
</style>