<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const time = ref('');
const date = ref('');
const dayOfWeek = ref();
const weekdays = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];

const updateTime = () => {
  let currentDateTime = new Date();
  time.value = ('0' + currentDateTime.getHours()).slice(-2) + ':'
     + ('0' + currentDateTime.getMinutes()).slice(-2); // 修改時間顯示格式
  date.value = currentDateTime.getFullYear() + '/'
    + ('0' + (currentDateTime.getMonth() + 1)).slice(-2) + '/'
    + ('0' + currentDateTime.getDate()).slice(-2);
  dayOfWeek.value = weekdays[currentDateTime.getDay()];
};

let intervalId;

onMounted(() => {
  updateTime();
  intervalId = setInterval(updateTime, 1000); // 每秒更新時間
});

onUnmounted(() => {
  clearInterval(intervalId); // 元件卸載時清除計時器
});
</script>
<template>
    <div class="header">
        <div class="logo">
            <img src="../assets/breeze-logo.png" alt="Logo">
        </div>
        <div class="local-time">
            <div class="time">
                {{ time }}
            </div>
            <div class="date">
                <div>{{ date }}</div>
                <div>{{ dayOfWeek }}</div>
            </div>
        </div>
    </div>
</template>
<style lang="scss" scoped>
:root {
    --padding-width: 48px;
}
.header {
    position: sticky;
    top: 0;
    z-index: 10000;
    width: calc(100% - calc(var(--padding-width)*2));
    height: 180px;
    background-color: var(--T3-color);
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 16px 0;
    padding-left: 48px;
    padding-right: 48px;

    .local-time {
        min-width: 382px;
        height: 60px;
        font-family: "Noto Sans TC";
        font-weight: 500;
        display: flex;
        justify-content: space-around;
        align-items: center;

        .time {
            font-family: "SourceHanSerifTC";
            font-weight: 600;
            font-size: 64px;
        }

        .date {
            font-family: "SourceHanSerifTC";
            font-weight: 600;
            font-size: 32px;
            line-height: 32px;
        }
    }
}
</style>