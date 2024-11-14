<script setup>
const floorList = [
    {
        floor: '1F',
        note: 'LOOK',
    },
    {
        floor: '2F',
        note: 'TOUCH',
    },
    {
        floor: '3F',
        note: 'STYLE',
    },
    {
        floor: '4F',
        note: 'HOME',
    },
    {
        floor: '5F',
        note: 'LISTEN',
    },
    {
        floor: '6F',
        note: 'GAME',
    },
    {
        floor: '7F',
        note: 'COLLECT',
    },
    {
        floor: '8F',
        note: 'EXPLORE',
    },
    {
        floor: '9F',
        note: 'DINE',
    },
    {
        floor: '10F',
        note: 'DREAM',
    },
    {
        floor: '11F',
        note: 'INSPIRE',
    },
    {
        floor: '12F',
        note: 'SHOW',
    },
    {
        floor: 'B2F',
        note: 'TASTE',
    },
]
</script>
<template>
    <div>
        <div></div>
        <div>
            <ul class="floor-wrapper">
                <li class="floor-item" v-for="floor in floorList">
                    <button type="button">
                        <div>{{ floor.floor }}</div>
                        <div>{{ floor.note }}</div>
                    </button>
                </li>
            </ul>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.floor-wrapper {
    .floor-item {
        display: inline-block;
        width: 200px;
        height: 244px;
    }
}
</style>