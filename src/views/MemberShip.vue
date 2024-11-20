<template>
    <div class="member-ship">
        <div class="intro">
            <div class="header">
                <div class="info" style="--unit:40px">MemberShip Breeze Nan Shan</div>
                <div class="info" style="--unit:48px">關於微風南山</div>
            </div>
            <ul>
                <li>
                    <div class="info-bolder">地址</div>
                    <div class="info">110台北市信義區松智路17號</div>
                    <div class="info">(捷運淡水信義線台北101/世貿站 4 號出口)</div>
                </li>
                <li>
                    <div class="info-bolder">營業時間</div>
                        <div class="info-bolder" style="--unit:32px">⊙百貨</div>
                        <div class="info-bold">週日 ~ 週三 11:00 ~ 21:30</div>
                        <div class="info-bold">週四 ~ 週六 (含例假日前夕) 11:00 ~ 22:00</div>
                        <div class="info-bolder mt-8" style="--unit:32px">⊙超市</div>
                        <div class="info-bold">週一 ~ 週五 10:00 ~ 同百貨閉店時間 週六 ~ 週日 09:00 ~ 同百貨閉店時間</div>
                </li>
                <li>
                    <div class="info-bolder">客服電話</div>
                    <div class="info">02-6638-9999</div>
                </li>
                <li>
                    <div class="info-bolder">聯絡我們</div>
                    <div class="info">customer@breeze.com.tw</div>
                </li>
            </ul>
            <img class="brezze-bg" src="../assets/brezze-bg.png" alt="">
        </div>
    </div>
</template>
<style lang="scss" scoped>
.member-ship {
    width: 100%;
    height: 1590px;
    background-color: #222222;
    .intro {
        padding-top: 48px;
        .header {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            margin-bottom: 64px;
            .info {
                font-weight: 700;
                font-size: var(--unit);
                letter-spacing: calc(--unit * 12 / 100);
                color: #FFFFFF;
            }
        }
        ul {
            padding-left: 80px;
            padding-right: 80px;
            position: relative;
            z-index: 1;
            li {
                margin-bottom: 40px;
                .info-bolder {
                    --unit: 36px;
                    font-weight: 700;
                    font-size: var(--unit);
                    line-height: 50px;
                    color: #FFFFFF;
                    margin-bottom: 8px;
                }
                .info {
                    font-weight: 400;
                    font-size: 32px;
                    line-height: 50px;
                    color: #FFFFFF;
                }
                .info-bold {
                    font-weight: 500;
                    font-size: 32px;
                    line-height: 50px;
                    color: #FFFFFF;
                }
                .mt-8 {
                    margin-top: 8px;
                }
            }
        }
    }
    .brezze-bg {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 100%;
    }
}
</style>