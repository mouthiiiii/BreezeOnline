<script setup>
import { onMounted, ref, watch } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import { useRecommendStore } from "../../store/recommendStore";

import { postRecommendUser } from "../../api/apiBrand";

// import AcneStudiosKids from "../../assets/brand/Acne-Studios-Kids.jpg";
// import AlexanderMcQueen from "../../assets/brand/Alexander-McQueen.jpg";
// import AMIParis from "../../assets/brand/AMI-Paris.jpg";
// import Aquascutum from "../../assets/brand/Aquascutum.jpg";
// import AspinalOfLondon from "../../assets/brand/Aspinal-of-London.jpg";
// import Balenciaga from "../../assets/brand/Balenciaga.jpg";
// import BERBRICK from "../../assets/brand/BE@RBRICK.jpg";
// import BreezeBeauty from "../../assets/brand/BreezeBeauty.jpg";
// import BurberryKids from "../../assets/brand/Burberry-kids.jpg";
// import BURBERRY from "../../assets/brand/BURBERRY.jpg";
// import ByersChoice from "../../assets/brand/Byer_s-Choice.jpg";
// import Celine from "../../assets/brand/Celine.jpg";
// import CHANEL from "../../assets/brand/CHANEL.jpg";
// import DolceGabbanaKids from "../../assets/brand/Dolce&Gabbana-Kids.jpg";
// import EvaSolo from "../../assets/brand/Eva-solo.jpg";
// import FENDIKids from "../../assets/brand/FENDI-Kids.jpg";
// import Hermes from "../../assets/brand/Hermes.jpg";
// import HumanMade from "../../assets/brand/Human-Made.jpg";
// import Jacquemus from "../../assets/brand/Jacquemus.jpg";
// import Moncler from "../../assets/brand/Moncler.jpg";
// import NIKE from "../../assets/brand/NIKE.jpg";
// import OffWhiteKids from "../../assets/brand/Off-White KIDS.jpg";
// import OffWhite from "../../assets/brand/Off-White.jpg";
// import SCAB from "../../assets/brand/S.CAB.jpg";
// import SelfPortrait from "../../assets/brand/Self-portrait.jpg";
// import SergioRossi from "../../assets/brand/Sergio-Rossi--.jpg";
// import Spiegelau from "../../assets/brand/Spiegelau.jpg";
// import StellaMcCartney from "../../assets/brand/Stella-McCartney.jpg";
// import Stelton from "../../assets/brand/Stelton.jpg";
// import Supreme from "../../assets/brand/Supreme.jpg";
// import ToyoSasaki from "../../assets/brand/Toyo-Sasaki.jpg";
// import VEJA from "../../assets/brand/VEJA.jpg";
// import VivienneWestwood from "../../assets/brand/Vivienne-Westwood.jpg";
// import VOODOOMOI from "../../assets/brand/VÖODÖOMÖI.jpg";
// import YoungVersaceKids from "../../assets/brand/Young-Versace-Kids.jpg";
// import RAMPIECEPLUS from "../../assets/brand/孫麥傑｜RAM-PIECE-PLUS.jpg";
// import KuansLiving from "../../assets/brand/寬庭-Kuan_s-Living.jpg";

import "swiper/css";

const modules = [];
const recommendStore = useRecommendStore();

// const brandInfo = [
//   {
//     name: "Byer's Choice",
//     info: "Byers' Choice 為歐美知名品牌聖誕裝飾品牌，主要商品為聖誕佳音吟唱人偶與聖誕倒數盒，產品長銷美國與歐洲，常見於聖誕擺設店，各大博物館與節前的百貨通路。Byers' Choice 成立短短四十年，但已深植歐美市場，其長期與英國 Fortnum & Mason 英國限定版聯名聖誕倒數盒，去年更受白宮邀請，設計白宮版聖誕倒數盒，目前在白宮紀念品店販售。在聖誕節前夕，希望讓這個作工精緻的溫馨擺設，為每個家庭創造美好的佳節回憶，讓擁有 Byers' Choice 聖誕倒數盒的家，都有自己獨特的聖誕傳統，代代相傳。",
//     logo: ByersChoice
//   },
//   {
//     name: "ASPINAL of LONDON",
//     info: "連凱特王妃都默默包色！英國知名的精品品牌 ASPINAL of LONDON ，以高端皮革製品與優雅設計著稱。品牌致力於結合傳統工藝與現代風格，熱門單品有 Mayfair 和 Lottie 等包款，無論是為日常，還是特別場合搭配，都展現了英倫品牌的低調奢華與精緻品味。",
//     logo: AspinalOfLondon
//   },
//   {
//     name: "Burberry",
//     info: "源自英國的奢華時尚品牌，品牌以其經典的格紋圖案而聞名，設計風格融合了英倫傳統與現代創新，並始終強調高品質的手工製作，深受世界各地名人和時尚愛好者的喜愛。",
//     logo: BURBERRY
//   },
//   {
//     name: "Sergio Rossi",
//     info: "Sergio Rossi 品牌建立於 1960 年代義大利 San Mauro Pascoli，有著豐富的經驗和悠久的歷史。靈巧的工匠們在過去 50 多年一直親手製造 Sergio Rossi 鞋履，義式工藝貫穿最初的構思、草圖及成品。一雙完美的 Sergio Rossi 鞋履需要經過 120 道工序和 14 小時工作製成。",
//     logo: SergioRossi
//   },
//   {
//     name: "Spiegelau",
//     info: "歷經五個世紀的淬鍊，Spiegelau 秉承德國嚴謹的製造工藝，結合卓越設計，打造出優美、晶瑩透亮的無鉛水晶玻璃杯。其白金專利技術讓產品更加耐用。傑出品質讓 Spiegelau 享有「酒杯中的賓士」美譽。",
//     logo: Spiegelau
//   },
//   {
//     name: "Jacquemus",
//     info: "來自法國的高級時尚品牌，由設計師 Simon Porte Jacquemus 創立。以其簡約、時尚且具有藝術感的設計風格而著稱。作品常以柔和的色調、創新的剪裁和獨特的線條設計為特色，呈現出一種前衛而不失優雅的美感。Jacquemus 同時也受到自然、農村生活等元素的啟發，將這些元素融入到他們的設計中，營造出一種質樸而富有詩意的氛圍。",
//     logo: Jacquemus
//   },
//   {
//     name: "Vivienne Westwood",
//     info: "作品常常融合前衛、叛逆、朋克與英國傳統元素，她的品牌設計中，對經典英國風格不斷創新 ，尤其是對格紋、碎花、軍事風和華麗裝飾等元素。 以大膽的色彩、非傳統的剪裁和細緻的手工藝技術，創造了許多引領潮流的服飾和配件。",
//     logo: VivienneWestwood
//   },
//   {
//     name: "AMI Paris",
//     info: "AMI 是由法國設計師 Alexandre Mattiussi 於 2011 年創立的巴黎品牌，其標誌性的紅色「Ami de Cœur」愛心刺繡，以簡約實穿的設計風格聞名，無論是休閒穿搭還是正式場合都游刃有餘。",
//     logo: AMIParis
//   },
//   {
//     name: "Aquascutum",
//     info: "被譽為「風衣之父」，來自英國的百年經典品牌 Aquascutum，憑藉優雅實用的風衣設計、標誌性的英倫格紋以及卓越的工藝聞名。曾多次獲得英國皇室的青睞，成為王室成員的御用品牌之一。",
//     logo: Aquascutum,
//   },
//   {
//     name: "Balenciaga",
//     info: "來自法國的奢侈品牌，被譽為「設計師中的設計師」，前衛設計、精湛剪裁和創新精神成為時尚界的翹楚。將奢華與實用完美融合，成為文化與時尚的標誌性符號。其成衣系列、皮包為品牌代表性商品。",
//     logo: Balenciaga
//   },
//   {
//     name: "Acne Studios Kids",
//     info: "Acne Studios 是瑞典時尚品牌，以現代、極簡和創新的設計風格聞名，並且常融入藝術、街頭文化以及高端時尚元素。童裝系列風格簡約大方，色彩多樣，注重細節和高品質的製作，並常以簡潔的線條和圖案呈現其品牌特色，讓孩子們也能展現獨特的品味和風格。",
//     logo: AcneStudiosKids,
//   },
//   {
//     name: "Burberry Kids",
//     info: "BURBERRY Kids 童裝和嬰兒系列以繽紛的精品呈現品牌標誌性的設計，如風衣和格紋羊絨圍巾，適合各年齡階段的女孩和男孩們，經典格紋與 Thomas 泰迪熊刺繡巧妙結合，完美搭配外套、洋裝和童鞋，為寶貝帶來最純真可愛的笑容。除了基本款單品外，BURBERRY Kids 還提供淺色經典格紋風格的單品，讓小朋友的穿搭更加具有品牌經典英倫風的特質。",
//     logo: BurberryKids,
//   },
//   {
//     name: "Dolce & Gabbana Kids",
//     info: "Dolce & Gabbana Kids 運用從花卉圖案到檸檬黃色等亮麗色彩提供了多種搭配，並加入刺繡細節和流行印花，為衣櫥增添趣味與功能性的完美融合。這種亮麗的色調搭配純白色，喚起夏日光影在面朝大海的西西里傳統建築上舞動的景象。這是品牌向小朋友自由生命的禮讚，邀請孩子們勇敢且無拘無束地進行混搭，創造個性風格。透過亮麗的色彩與輕盈的設計，讓小女孩們展現出令人驚豔的時尚感，散發著光采與朝氣。",
//     logo: DolceGabbanaKids
//   },
//   {
//     name: "Fendi Kids",
//     info: "Fendi Kids 將經典與創新巧妙結合，為孩子們的校園穿搭注入時尚與活力，精緻的剪裁和高品質的面料，打造出既實用又別具風格的單品，柔和的色調與經典印花相互輝映，既適合日常穿搭又不失品味，每一件單品都展現了品牌對細節的極致追求。",
//     logo: FENDIKids
//   },
//   {
//     name: "Moncler Enfant",
//     info: "Moncler Enfant 將數十年的專業技術融入兒童戶外及休閒服系列中。從日常必備單品到寒冷氣候專用服飾，Moncler Enfant 將運動奢華風格與科技面料和耐用材質結合，為小朋友們提供極致的性能、防風保暖穿搭。現代時尚的羽絨童裝，帥氣、可愛的設計剪裁風格讓小朋友穿上，在戶外趴趴走時，保暖之餘也能展現魅力，拍照更好看！",
//     logo: Moncler
//   },
//   {
//     name: "Off White (Kids)",
//     info: "Off-White 身為高端街頭時尚品牌，以其獨特的設計風格、標誌性的斜條紋圖案和引人注目的標籤而聞名。童裝系列以簡約的設計、鮮明的顏色、以及具有辨識度的圖案和字母為特色。這些服裝不僅注重時尚，還具有高品質的面料和精緻的做工，完美體現了 Off-White 品牌的獨特魅力，讓小朋友也能穿上與大人一樣時尚、潮流的服裝。",
//     logo: OffWhiteKids
//   },
//   {
//     name: "Young Versace",
//     info: "Young Versace 憑藉奢華與魅力在時尚界脫穎而出，以大膽的個性單品和獨特設計為特色。無論是男孩的上衣、女孩的洋裝還是嬰幼兒的連身衣，都採用了著名的巴洛克印花和美杜莎圖案，彰顯出品牌獨特的風格與工藝，並展現了義大利傳統奢華的精髓。",
//     logo: YoungVersaceKids
//   },
//   {
//     name: "孫麥傑｜RAM PIECE PLUS",
//     info: "在當代藝術文化的創意浪潮中，藝術家的創作結合流行時尚的公仔作品，所碰撞出來的火花，無疑是一個全新的新創藝術里程碑，值得大眾典藏。藝站當代藝廊將於 2022 年底重磅推出『RAM PIECE PLUS』迷你領頭羊實體公仔，身高 16.8 公分，取其諧音 168 象徵「一路發」，藉以祝福擁有者或藏家們事事一路發。我們同時將每一件迷你作品轉為動畫或影像的 NFT 領頭羊，讓藏家們一次擁有領頭羊實體作品及 NFT 內容，大大的豐富收藏價值。『RAM PIECE PLUS』領頭羊藝術公仔預計發行 365 款，象徵一年 365 天、 365 行，各行各業行行出狀元的領頭羊，此款全球限量 200 件，藏家將有機會收藏到和自己生日相同的藝術作品，請大家拭目以待！",
//     logo: RAMPIECEPLUS
//   },
//   {
//     name: "Alexander McQueen",
//     info: "Alexander McQueen 是英國知名時尚品牌，由時裝設計師 Lee Alexander McQueen 創立於 1992 年。設計充滿天馬行空的創意，極具戲劇性，作品常以狂野的方式表達情感力量、天然能量、浪漫但又決絕的現代感，具有很高的辨識度。現有產品線涵蓋男女成衣、配飾、眼鏡、香水等。",
//     logo: AlexanderMcQueen
//   },
//   {
//     name: "VEJA",
//     info: "VEJA 是創辦於 2004 年的法國鞋履品牌，以簡單斜「V」字 Logo 設計及繽紛顏色搭配稱霸名人鞋櫃。品牌以西班牙文命名，翻成中文即為「看」的意思，創辦人希望消費者不僅能看見設計巧思，同時也能看到品牌在設計與製造背後的流程與意義。在生產過程中，VEJA 一路保持支持環保原則、堅持永續概念！",
//     logo: VEJA
//   },
//   {
//     name: "BE@RBRICK",
//     info: "BE@RBRICK 庫柏力克熊是由日本玩具公司 MEDICOM TOY 主理人赤司龍彥所打造出的人氣公仔，經常攜手知名潮流、精品品牌以及藝術家聯名合作推出獨一無二限定款，吸引了不少死忠粉絲與公仔收藏家購買，成為瘋迷全球的夢幻收藏品。",
//     logo: BERBRICK
//   },
//   {
//     name: "Supreme",
//     info: "品牌初期以滑板文化為基礎，將街頭藝術、音樂和時尚巧妙融合，這樣的獨特組合迅速吸引了一眾年輕潮流追隨者，奠定了 Supreme 歷史的基石。以紅框白字的 Supreme 字樣著稱，這不僅僅是一個標誌，更是一種態度的象徵。",
//     logo: Supreme
//   },
//   {
//     name: "Human Made",
//     info: "HUMAN MADE 是由 A BATHING APE 的創辦人 NIGO 全新打造的時尚品牌，其風格主打古著，每一款服飾都散發著經典且充滿年代感的吸引力。這些設計靈感源自 NIGO 本人對 VINTAGE 服飾的熱愛與收藏，他作為一位狂熱的收藏家，善於在現有服飾基礎上進行重新組合和創新，呈現出嶄新的作品。",
//     logo: HumanMade
//   },
//   {
//     name: "S.CAB Design",
//     info: "S•CAB Design 始於 1957 年，位於義大利北部布雷西亞擁有三座工廠、從原料到成品製作過程 100% 來自義大利。一直以來對環境的關注引導我們採用尖端的技術設計與當代知名的建築師、設計師合作，70 年來從未停止研發開拓新的材料，並在高科技聚合物家具領域受到科思創專利材料認可，產品在探討永續、尊重環境方面獲得許多獎項的肯定。",
//     logo: SCAB
//   },
//   {
//     name: "VÖODÖOMÖI",
//     info: "起源於法文音韻裡的祈願自麗，好魔 VÖODÖOMÖI 期盼與您同行，告別寂寞，喚醒深埋在肌膚與心緒裡，獨一無二的美。",
//     logo: VOODOOMOI
//   },
//   {
//     name: "Off-White",
//     info: "Off-White 由 Virgil Abloh 於 2013 年創立，以都市奢華風格驚艷了眾人，並且「以典雅方法演繹當代風尚」，設計出一件又一件備受追捧的作品。前衛潮流的設計、充滿趣味的細節以及別出心裁的剪裁使 Off-White 傳達出濃厚的時尚氣質，是打造摩登造型不容忽視的品牌。",
//     logo: OffWhite
//   },
//   {
//     name: "Self-portrait",
//     info: "來自英國倫敦的 Self-Portrait 成立於 2013 年， 品牌精神充滿女人味同時結合了街頭元素。品牌設計使用大量拼接、蕾絲編織工藝以及俐落的版型設計，打造出女性化又帶點個性的獨特風格，相當有現代風格卻又保有浪漫感。",
//     logo: SelfPortrait
//   },
//   {
//     name: "Stella McCartney",
//     info: "英國設計師 Stella McCartney 於 2001 年成立同名品牌，致力於以「永續」和「合乎道德」的方式引領潮流。",
//     logo: StellaMcCartney
//   },
//   {
//     name: "CELINE",
//     info: "法國的奢侈品牌，創立於 1945 年，由設計師 Celine Vipiana 所創立。最初，Celine 專注於定制兒童鞋和皮革製品，隨著時間推移，品牌逐漸發展成為知名的高端時裝品牌，並以簡約、優雅且現代的設計風格著稱。Celine 在時尚界的地位不容小覷，無論是在服裝、皮具還是配飾方面，均深受全球時尚愛好者和名人的青睞。",
//     logo: Celine
//   },
//   {
//     name: "CHANEL",
//     info: "法國著名的奢侈時尚品牌，創立於 1910 年，由傳奇設計師 Coco Chanel（可可·香奈兒）創辦。香奈兒不僅是全球最具影響力的時尚品牌之一，其獨特的設計理念和不拘一格的創新精神，也深刻改變了 20 世紀的時尚面貌。香奈兒以其簡約優雅、永恆經典的設計風格聞名，尤其在女裝、香水、包袋、珠寶等領域擁有無與倫比的影響力。",
//     logo: CHANEL
//   },
//   {
//     name: "Hermès",
//     info: "是一家源自法國的奢侈品牌，創立於 1837 年，專注於高端皮革製品、時裝、香水、珠寶、配飾等領域。以卓越的工藝、極致的品質和經典的設計而聞名，愛馬仕是世界上最具代表性和最具影響力的奢侈品牌之一。品牌的每一件產品都體現了愛馬仕對傳統工藝和精緻設計的堅持，其包袋、絲巾、皮具等經典產品幾乎成為奢華和高端生活的象徵。",
//     logo: Hermes
//   },
//   {
//     name: "Toyo-Sasaki",
//     info: "日本高質量玻璃代表，主要以生產營業用的玻璃器皿為主，其生產的各式機器製的強化玻璃杯酒杯玻璃盤等因耐撞力佳以及破損率低，而受到世界各國的喜愛及認證。",
//     logo: ToyoSasaki
//   },
//   {
//     name: "Stelton",
//     info: "Stelton 是丹麥最知名的居家設計品牌之一。其設計核心為：永恆、簡約、功能、創新。品牌除了獨創工藝技術外，多年來致力於與才華橫溢的國際知名設計師合作，展現獨特且實用的風格，產品廣受喜愛。",
//     logo: Stelton
//   },
//   {
//     name: "Eva Solo",
//     info: "1913 年創立的丹麥品牌 Eva Solo 是全球國際設計獎項的常勝軍，承襲百年精湛的工藝技術，融合時代潮流的創新設計，堅持創造出「簡單、漂亮且真正有用途的產品」，讓生活成為經典，並將北歐設計哲學傳遞至你我家中。",
//     logo: EvaSolo
//   },
//   {
//     name: "寬庭 Kuan's Living",
//     info: "寬庭 Kuan's Living 是一個源自台灣的生活品牌，專注於提供高品質、現代化且具有設計感的家居與生活用品。該品牌的理念是結合美學、實用性與舒適感，為消費者創造出符合現代生活需求的家居體驗。",
//     logo: KuansLiving
//   },
// ];

// const recommendList = getRandomItemsFromFloorData(brandInfo, 10);

const recommendList = ref([])

const showMask = ref(true);
const airbotHide = ref(false);

async function apiPostRecommendUser() {
  try {
    const response = await postRecommendUser()
  } catch (error) {
    console.error(error)
  }
}

function getRandomItemsFromFloorData(floorData, itemCount) {
  const allItems = Object.values(floorData).flat();

  // 使用 Set 確保不重複選取
  const result = new Set();
  while (result.size < itemCount && result.size < allItems.length) {
    const randomItem = allItems[Math.floor(Math.random() * allItems.length)];
    result.add(randomItem);
  }

  return Array.from(result);
}

function clickMask() {
  showMask.value = false;
  airbotHide.value = true;
}

onMounted(() => {
  setTimeout(() => {
    recommendList.value = recommendStore.recommendList
    console.log(recommendList.value)
  }, 0);
})
watch(recommendStore.recommendList, (newValue) => {
  recommendList.value = newValue
})
</script>
<template>
  <div class="banner-wrapper">
    <div class="mask" @click="clickMask()" v-if="showMask">
      <img src="../../assets/gif/slide.gif" alt="" />
    </div>
    <div class="airbot-wrapper">
      <img
        class="airbot_info"
        src="../../assets/airbot_info.png"
        alt=""
        v-if="showMask"
      />
      <img
        class="airbot"
        :class="{ animation_hide: airbotHide }"
        src="../../assets/airobot_right-side.png"
        alt=""
      />
    </div>
    <div class="header">
      <div class="intro">RECOMMENDED BRAND</div>
      <div class="intro" style="--unit: 48px">品牌推薦</div>
    </div>
    <swiper
      class="swiper"
      :slidesPerView="2"
      :centeredSlides="true"
      :loop="true"
      :modules="modules"
      v-if="recommendStore.recommendList.length"
    >
      <swiper-slide v-for="(recommend, index) in recommendStore.recommendList">
        <div class="rank">TOP{{ index + 1 }}</div>
        <div class="logo-wrapper">
          <img :src="recommend.cover" alt="" v-if="recommend.cover" />
          <div class="logo-alt" v-if="!recommend.cover">{{ recommend.brand_name }}</div>
        </div>
        <div class="title">{{ recommend.brand_name }}</div>
        <div class="intro-wrapper">
          <pre v-html="recommend.info.intro"></pre>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>
<style lang="scss" scoped>
.banner-wrapper {
  .mask {
    position: absolute;
    z-index: 1000;
    top: 180px;
    width: 100%;
    height: calc(100% - 180px);
    background-color: #00000099;
    display: flex;
    justify-content: center;
    img {
      margin-top: 430px;
      width: 400px;
      height: 400px;
    }
  }
  .airbot-wrapper {
    position: absolute;
    z-index: 1001;
    right: 0;
    top: 180px;
    display: flex;
    .airbot {
      margin-right: -182px;
      animation: showFromRight 0.5s forwards;
      animation-delay: 0.5s;
    }
    .airbot_info {
      height: 215px;
      margin-right: -50px;
      opacity: 0;
      animation: showAllFromRight 0.5s forwards;
      animation-delay: 1s;
    }
    @keyframes showFromRight {
      0% {
        margin-right: -182px;
      }
      100% {
        margin-right: 0;
      }
    }
    .animation_hide {
      animation: hideToRight 0.5s forwards;
    }
    @keyframes hideToRight {
      0% {
        margin-right: 0;
      }
      100% {
        margin-right: -182px;
      }
    }
    @keyframes showAllFromRight {
      0% {
        opacity: 0;
      }
      100% {
        opacity: 100%;
      }
    }
  }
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
  .swiper {
    margin-top: 220px;
    overflow: visible;
    .swiper-slide {
      width: 570px !important;
      margin-left: -30px;
      height: 786px;
      border: 4px solid #222222;
      background-color: #ffffff;
      transition: transform 0.3s;
      transition-delay: 0.1s;
      overflow: hidden;
      .rank {
        position: absolute;
        width: 162px;
        height: 68px;
        background-color: #67d5d9;
        display: flex;
        justify-content: center;
        align-items: center;
        font-family: "Noto Sans TC";
        font-weight: 500;
        font-size: 43.2px;
        color: #ffffff;
      }
      .logo-wrapper {
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        border-bottom: 1px solid #A9A9A9;
        box-sizing: border-box;
        margin-bottom: 38px;
        img {
          width: 100%;
        }
        .logo-alt {
          font-size: 64px;
          line-height: 64px;
          text-align: center;
          color: black;
          margin-top: auto;
          margin-bottom: auto;
        }
      }
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 36px;
        letter-spacing: 5.76px;
        text-align: center;
        color: #222222;
        margin-bottom: 36px;
      }
      .intro-wrapper {
        display: flex;
        justify-content: center;
        pre {
          font-family: "Noto Sans TC";
          font-weight: 500;
          font-size: 27px;
          line-height: 40px;
          color: #222222;
          letter-spacing: 1.08px;
          white-space: pre-wrap;
          word-wrap: break-word;
          margin-top: 0;
          margin-left: 55px;
          margin-right: 13px;
          padding-right: 20px;
          height: 300px;
          overflow-y: auto;
          // display: -webkit-box;
          // -webkit-box-orient: vertical;
          // -webkit-line-clamp: 4;
          // overflow: hidden;
        }
      }
    }
    .swiper-slide-active {
      transform: scale(1.3) translateX(0px);
    }
    .swiper-slide-prev {
      // transform: translateX(-240px);
      transform: translateX(-220px);
    }
    .swiper-slide-next {
      transform: translateX(220px);
    }
  }
}
</style>
