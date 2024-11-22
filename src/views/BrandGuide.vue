<script setup></script>
<template>
  <div class="header">
    <div class="intro">BRAND GUIDE</div>
    <div class="intro" style="--unit: 48px">品牌導覽</div>
  </div>
  <router-view />
</template>
<style lang="scss" scoped>
.header {
  margin-top: 48px;
  text-align: center;
  margin-bottom: 40px;
  .intro {
    --unit: 40px;
    font-family: "SourceHanSerifTC";
    font-weight: 700;
    font-size: var(--unit);
    font-weight: 700;
    color: #222222;
    letter-spacing: calc(var(--unit) * 12 / 100);
  }
}
</style>
