<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const floorList = [
    {
        floor: 'B2',
        note: 'NO'
    },
    {
        floor: 'B1',
        note: 'NO'
    },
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
        floor: '46F',
        note: 'EXPLORE',
    },
    {
        floor: '47F',
        note: 'DINE',
    },
    {
        floor: '48F',
        note: 'DREAM',
    },
]

function clickLink(floor) {
    console.log(floor)
    router.push({
        path: "/floorGuide/FloorGuideInner",
        query: {
            floor: floor
        },
    })
}
</script>
<template>
    <div class="floor-guide">
        <div>
            <div class="header">
                <div class="intro">FLOOR</div>
                <div class="intro" style="--unit: 48px">樓層導覽</div>
            </div>
            <div>
                <ul class="floor-wrapper">
                    <li class="floor-item" v-for="floor in floorList">
                        <button type="button" @click="clickLink(floor.floor)">
                            <div class="floor">{{ floor.floor }}</div>
                            <div class="motif">{{ floor.note }}</div>
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>
<style lang="scss" scoped>
.floor-guide {
    display: flex;
    justify-content: center;
    margin-top: 48px;
    margin-left: 80px;
    margin-right: 80px;
    .header {
        text-align: center;
        margin-bottom: 80px;
        .intro {
            --unit: 40px;
            font-size: var(--unit);
            font-weight: 700;
            color: #222222;
            letter-spacing: calc(var(--unit) * 12 / 100);
        }
    }
    .floor-wrapper {
        margin-left: -17px;
        margin-right: -17px;
        text-align: center;
        .floor-item {
            display: inline-block;
            width: 200px;
            height: 244px;
            margin-right: 17px;
            margin-left: 17px;
            animation: largeIn 0.5s ;

            @keyframes largeIn {
                0% {
                    transform: scale(0.3);
                } 100% {
                    transform: scale(1);
                }
            }
            button {
                width: 100%;
                background-color: transparent;
                .floor {
                    width: 100%;
                    height: 184px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 60px;
                }
                .motif {
                    height: 60px;
                    width: 200px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background-color: #222222;
                    border-radius: 12px;
                    font-size: 40px;
                    color: #F0F0F0;
                }
                &:active {
                    .floor {
                        color: #E30013;
                    }
                    .motif {
                        background-color: #E30013;
                        color: #FFFFFF;
                    }
                }
            }
        }
    }
}
</style>