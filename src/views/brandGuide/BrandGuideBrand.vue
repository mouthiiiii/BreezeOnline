<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useBrandQrcodeStore } from "../../store/brandQrcode";

import ImageShoppingBag from "../../assets/shopping-bag.png";
import ImageCloseCover from "../../assets/close-cover.png";

import AcneStudiosKids from "../../assets/brand/Acne-Studios-Kids.jpg";
import AlexanderMcQueen from "../../assets/brand/Alexander-McQueen.jpg";
import AMIParis from "../../assets/brand/AMI-Paris.jpg";
import Aquascutum from "../../assets/brand/Aquascutum.jpg";
import AspinalOfLondon from "../../assets/brand/Aspinal-of-London.jpg";
import Balenciaga from "../../assets/brand/Balenciaga.jpg";
import BERBRICK from "../../assets/brand/BE@RBRICK.jpg";
import BreezeBeauty from "../../assets/brand/BreezeBeauty.jpg";
import BurberryKids from "../../assets/brand/Burberry-kids.jpg";
import BURBERRY from "../../assets/brand/BURBERRY.jpg";
import ByersChoice from "../../assets/brand/Byer_s-Choice.jpg";
import Celine from "../../assets/brand/Celine.jpg";
import CHANEL from "../../assets/brand/CHANEL.jpg";
import DolceGabbanaKids from "../../assets/brand/Dolce&Gabbana-Kids.jpg";
import EvaSolo from "../../assets/brand/Eva-solo.jpg";
import FENDIKids from "../../assets/brand/FENDI-Kids.jpg";
import Hermes from "../../assets/brand/Hermes.jpg";
import HumanMade from "../../assets/brand/Human-Made.jpg";
import Jacquemus from "../../assets/brand/Jacquemus.jpg";
import Moncler from "../../assets/brand/Moncler.jpg";
import NIKE from "../../assets/brand/NIKE.jpg";
import OffWhiteKids from "../../assets/brand/Off-White KIDS.jpg";
import OffWhite from "../../assets/brand/Off-White.jpg";
import SCAB from "../../assets/brand/S.CAB.jpg";
import SelfPortrait from "../../assets/brand/Self-portrait.jpg";
import SergioRossi from "../../assets/brand/Sergio-Rossi--.jpg";
import Spiegelau from "../../assets/brand/Spiegelau.jpg";
import StellaMcCartney from "../../assets/brand/Stella-McCartney.jpg";
import Stelton from "../../assets/brand/Stelton.jpg";
import Supreme from "../../assets/brand/Supreme.jpg";
import ToyoSasaki from "../../assets/brand/Toyo-Sasaki.jpg";
import VEJA from "../../assets/brand/VEJA.jpg";
import VivienneWestwood from "../../assets/brand/Vivienne-Westwood.jpg";
import VOODOOMOI from "../../assets/brand/VÖODÖOMÖI.jpg";
import YoungVersaceKids from "../../assets/brand/Young-Versace-Kids.jpg";
import RAMPIECEPLUS from "../../assets/brand/孫麥傑｜RAM-PIECE-PLUS.jpg";
import KuansLiving from "../../assets/brand/寬庭-Kuan_s-Living.jpg";

import ACNESTUDIOSKIDS1 from "../../assets/productt/ACNE STUDIOS KIDS/1.jpg"
import ACNESTUDIOSKIDS2 from "../../assets/productt/ACNE STUDIOS KIDS/2.jpg"
import ACNESTUDIOSKIDS3 from "../../assets/productt/ACNE STUDIOS KIDS/3.jpg"
import ACNESTUDIOSKIDS4 from "../../assets/productt/ACNE STUDIOS KIDS/4.jpg"
import ACNESTUDIOSKIDS5 from "../../assets/productt/ACNE STUDIOS KIDS/5.jpg"
import ACNESTUDIOSKIDS6 from "../../assets/productt/ACNE STUDIOS KIDS/6.jpg"
import AlexanderMcQueen1 from "../../assets/productt/Alexander McQueen/1.jpg"
import AlexanderMcQueen2 from "../../assets/productt/Alexander McQueen/2.jpg"
import AlexanderMcQueen3 from "../../assets/productt/Alexander McQueen/3.jpg"
import AlexanderMcQueen4 from "../../assets/productt/Alexander McQueen/4.jpg"
import AlexanderMcQueen5 from "../../assets/productt/Alexander McQueen/5.jpg"
import AlexanderMcQueen6 from "../../assets/productt/Alexander McQueen/6.jpg"
import AMIParis1 from "../../assets/productt/AMI Paris/1.jpg"
import Aquascutum1 from "../../assets/productt/Aquascutum/1.jpg"
import Aquascutum2 from "../../assets/productt/Aquascutum/2.jpg"
import AspinalOfLondon1 from "../../assets/productt/Aspinal of London/1.jpg"
import AspinalOfLondon2 from "../../assets/productt/Aspinal of London/2.jpg"
import AspinalOfLondon3 from "../../assets/productt/Aspinal of London/3.jpg"
import AspinalOfLondon4 from "../../assets/productt/Aspinal of London/4.jpg"
import AspinalOfLondon5 from "../../assets/productt/Aspinal of London/5.jpg"
import AspinalOfLondon6 from "../../assets/productt/Aspinal of London/6.jpg"
import Balenciaga1 from "../../assets/productt/Balenciaga/1.jpg"
import BERBRICK1 from "../../assets/productt/BE@RBRICK/1.jpg"
import BERBRICK2 from "../../assets/productt/BE@RBRICK/2.jpg"
import BERBRICK3 from "../../assets/productt/BE@RBRICK/3.jpg"
import BERBRICK4 from "../../assets/productt/BE@RBRICK/4.jpg"
import BERBRICK5 from "../../assets/productt/BE@RBRICK/5.jpg"
import BERBRICK6 from "../../assets/productt/BE@RBRICK/6.jpg"
import BreezeBeauty1 from "../../assets/productt/Breeze Beauty/1.jpg"
import BreezeBeauty2 from "../../assets/productt/Breeze Beauty/2.jpg"
import BreezeBeauty3 from "../../assets/productt/Breeze Beauty/3.jpg"
import BreezeBeauty4 from "../../assets/productt/Breeze Beauty/4.jpg"
import BreezeBeauty5 from "../../assets/productt/Breeze Beauty/5.jpg"
import BreezeBeauty6 from "../../assets/productt/Breeze Beauty/6.jpg"
import BURBERRY1 from "../../assets/productt/BURBERRY/1.jpg"
import BURBERRY2 from "../../assets/productt/BURBERRY/2.jpg"
import BURBERRY3 from "../../assets/productt/BURBERRY/3.jpg"
import BURBERRY4 from "../../assets/productt/BURBERRY/4.png"
import BURBERRY5 from "../../assets/productt/BURBERRY/5.jpg"
import BURBERRY6 from "../../assets/productt/BURBERRY/6.jpg"
import BUBBERRYKids1 from "../../assets/productt/BURBERRY Kids/1.jpg"
import BUBBERRYKids2 from "../../assets/productt/BURBERRY Kids/2.jpg"
import BUBBERRYKids3 from "../../assets/productt/BURBERRY Kids/3.jpg"
import BUBBERRYKids4 from "../../assets/productt/BURBERRY Kids/4.jpg"
import BUBBERRYKids5 from "../../assets/productt/BURBERRY Kids/5.jpg"
import BUBBERRYKids6 from "../../assets/productt/BURBERRY Kids/6.jpg"
import ByersChoice1 from "../../assets/productt/Byers_ Choice/1.jpg"
import ByersChoice2 from "../../assets/productt/Byers_ Choice/2.jpg"
import ByersChoice3 from "../../assets/productt/Byers_ Choice/3.jpg"
import ByersChoice4 from "../../assets/productt/Byers_ Choice/4.jpg"
import ByersChoice5 from "../../assets/productt/Byers_ Choice/5.jpg"
import ByersChoice6 from "../../assets/productt/Byers_ Choice/6.jpg"
import Celine1 from "../../assets/productt/Celine/1.jfif"
import Celine2 from "../../assets/productt/Celine/2.jfif"
import Celine3 from "../../assets/productt/Celine/3.jfif"
import Celine4 from "../../assets/productt/Celine/4.jfif"
import Celine5 from "../../assets/productt/Celine/5.jpg"
import Celine6 from "../../assets/productt/Celine/6.jpg"
import Chanel1 from "../../assets/productt/Chanel/1.jpg"
import Chanel2 from "../../assets/productt/Chanel/2.jpg"
import Chanel3 from "../../assets/productt/Chanel/3.jpg"
import Chanel4 from "../../assets/productt/Chanel/4.jpg"
import Chanel5 from "../../assets/productt/Chanel/5.jpg"
import Chanel6 from "../../assets/productt/Chanel/6.jpg"
import DolceGabbanaKids1 from "../../assets/productt/Dolce & Gabbana Kids/1.jpg"
import DolceGabbanaKids2 from "../../assets/productt/Dolce & Gabbana Kids/2.jpg"
import DolceGabbanaKids3 from "../../assets/productt/Dolce & Gabbana Kids/3.jpg"
import DolceGabbanaKids4 from "../../assets/productt/Dolce & Gabbana Kids/4.jpg"
import DolceGabbanaKids5 from "../../assets/productt/Dolce & Gabbana Kids/5.jpg"
import DolceGabbanaKids6 from "../../assets/productt/Dolce & Gabbana Kids/6.jpg"
import EvaSolo1 from "../../assets/productt/Eva Solo/1.jpg"
import EvaSolo2 from "../../assets/productt/Eva Solo/2.jpg"
import EvaSolo3 from "../../assets/productt/Eva Solo/3.jpg"
import EvaSolo4 from "../../assets/productt/Eva Solo/4.jpg"
import EvaSolo5 from "../../assets/productt/Eva Solo/5.jpg"
import EvaSolo6 from "../../assets/productt/Eva Solo/6.jpg"
import FENDIKids1 from "../../assets/productt/FENDI Kids/1.jpg"
import FENDIKids2 from "../../assets/productt/FENDI Kids/2.jpg"
import FENDIKids3 from "../../assets/productt/FENDI Kids/3.jpg"
import FENDIKids4 from "../../assets/productt/FENDI Kids/4.jpg"
import FENDIKids5 from "../../assets/productt/FENDI Kids/5.jpg"
import FENDIKids6 from "../../assets/productt/FENDI Kids/6.jpg"
import Hermes1 from "../../assets/productt/Hermes/1.jfif"
import Hermes2 from "../../assets/productt/Hermes/2.jpg"
import Hermes3 from "../../assets/productt/Hermes/3.jpg"
import Hermes4 from "../../assets/productt/Hermes/4.jpg"
import Hermes5 from "../../assets/productt/Hermes/5.jfif"
import Hermes6 from "../../assets/productt/Hermes/6.jpg"
import HumanMade1 from "../../assets/productt/Human Made/1.jpg"
import HumanMade2 from "../../assets/productt/Human Made/2.jpg"
import HumanMade3 from "../../assets/productt/Human Made/3.jpg"
import HumanMade4 from "../../assets/productt/Human Made/4.jpg"
import HumanMade5 from "../../assets/productt/Human Made/5.jpg"
import HumanMade6 from "../../assets/productt/Human Made/6.jpg"
import Jacquemus1 from "../../assets/productt/Jacquemus/1.jpg"
import Jacquemus2 from "../../assets/productt/Jacquemus/2.jpg"
import Jacquemus3 from "../../assets/productt/Jacquemus/3.jpg"
import Jacquemus4 from "../../assets/productt/Jacquemus/4.jpg"
import Jacquemus5 from "../../assets/productt/Jacquemus/5.jpg"
import Jacquemus6 from "../../assets/productt/Jacquemus/6.jpg"
import MonclerEnfantKids1 from "../../assets/productt/Moncler Enfant Kids/1.jpg"
import MonclerEnfantKids2 from "../../assets/productt/Moncler Enfant Kids/2.jpg"
import MonclerEnfantKids3 from "../../assets/productt/Moncler Enfant Kids/3.jpg"
import MonclerEnfantKids4 from "../../assets/productt/Moncler Enfant Kids/4.jpg"
import MonclerEnfantKids5 from "../../assets/productt/Moncler Enfant Kids/5.jpg"
import MonclerEnfantKids6 from "../../assets/productt/Moncler Enfant Kids/6.jpg"
import Nike1 from "../../assets/productt/Nike/1.jpg"
import Nike2 from "../../assets/productt/Nike/2.jpg"
import Nike3 from "../../assets/productt/Nike/3.jpg"
import Nike4 from "../../assets/productt/Nike/4.jpg"
import Nike5 from "../../assets/productt/Nike/5.jpg"
import Nike6 from "../../assets/productt/Nike/6.jpg"
import OffWhiteKids1 from "../../assets/productt/Off White Kids/1.jpg"
import OffWhiteKids2 from "../../assets/productt/Off White Kids/2.jpg"
import OffWhiteKids3 from "../../assets/productt/Off White Kids/3.jpg"
import OffWhiteKids4 from "../../assets/productt/Off White Kids/4.jpg"
import OffWhiteKids5 from "../../assets/productt/Off White Kids/5.jpg"
import OffWhiteKids6 from "../../assets/productt/Off White Kids/6.jpg"
import OffWhite1 from "../../assets/productt/Off-White/1.jpg"
import OffWhite2 from "../../assets/productt/Off-White/2.jpg"
import OffWhite3 from "../../assets/productt/Off-White/3.jpg"
import OffWhite4 from "../../assets/productt/Off-White/4.jpg"
import OffWhite5 from "../../assets/productt/Off-White/5.jpg"
import OffWhite6 from "../../assets/productt/Off-White/6.jpg"
import SCABDesign1 from "../../assets/productt/S.CAB Design/1.jpeg"
import SCABDesign2 from "../../assets/productt/S.CAB Design/2.jpeg"
import SCABDesign3 from "../../assets/productt/S.CAB Design/3.jpeg"
import SCABDesign4 from "../../assets/productt/S.CAB Design/4.jpg"
import SCABDesign5 from "../../assets/productt/S.CAB Design/5.jpg"
import SCABDesign6 from "../../assets/productt/S.CAB Design/6.jpg"
import SelfPortrait1 from "../../assets/productt/Self-portrait/1.jpg"
import SergioRossi1 from "../../assets/productt/Sergio Rossi/1.jpg"
import SergioRossi2 from "../../assets/productt/Sergio Rossi/2.jpg"
import SergioRossi3 from "../../assets/productt/Sergio Rossi/3.jpg"
import SergioRossi4 from "../../assets/productt/Sergio Rossi/4.jpg"
import SergioRossi5 from "../../assets/productt/Sergio Rossi/5.jpg"
import SergioRossi6 from "../../assets/productt/Sergio Rossi/6.jpg"
import Spiegelau1 from "../../assets/productt/Spiegelau/1.jpg"
import Spiegelau2 from "../../assets/productt/Spiegelau/2.jpg"
import Spiegelau3 from "../../assets/productt/Spiegelau/3.jpg"
import Spiegelau4 from "../../assets/productt/Spiegelau/4.jpg"
import Spiegelau5 from "../../assets/productt/Spiegelau/5.jpg"
import Spiegelau6 from "../../assets/productt/Spiegelau/6.jpg"
import StellaMcCartney1 from "../../assets/productt/Stella McCartney/1.jpg"
import StellaMcCartney2 from "../../assets/productt/Stella McCartney/2.jpg"
import Stelton1 from "../../assets/productt/Stelton/1.jpg"
import Stelton2 from "../../assets/productt/Stelton/2.jpg"
import Stelton3 from "../../assets/productt/Stelton/3.jpg"
import Stelton4 from "../../assets/productt/Stelton/4.jpg"
import Stelton5 from "../../assets/productt/Stelton/5.jpg"
import Stelton6 from "../../assets/productt/Stelton/6.jpg"
import Supreme1 from "../../assets/productt/Supreme/1.jpg"
import Supreme2 from "../../assets/productt/Supreme/2.jpg"
import Supreme3 from "../../assets/productt/Supreme/3.jpg"
import Supreme4 from "../../assets/productt/Supreme/4.jpg"
import Supreme5 from "../../assets/productt/Supreme/5.jpg"
import Supreme6 from "../../assets/productt/Supreme/6.jpg"
import ToyoSasaki1 from "../../assets/productt/Toyo-Sasaki/1.jpg"
import ToyoSasaki2 from "../../assets/productt/Toyo-Sasaki/2.jpg"
import ToyoSasaki3 from "../../assets/productt/Toyo-Sasaki/3.jpg"
import ToyoSasaki4 from "../../assets/productt/Toyo-Sasaki/4.jpg"
import ToyoSasaki5 from "../../assets/productt/Toyo-Sasaki/5.jpg"
import ToyoSasaki6 from "../../assets/productt/Toyo-Sasaki/6.jpg"
import VEJA1 from "../../assets/productt/Toyo-Sasaki/1.jpg"
import VEJA2 from "../../assets/productt/Toyo-Sasaki/2.jpg"
import VEJA3 from "../../assets/productt/Toyo-Sasaki/3.jpg"
import VEJA4 from "../../assets/productt/Toyo-Sasaki/4.jpg"
import VEJA5 from "../../assets/productt/Toyo-Sasaki/5.jpg"
import VEJA6 from "../../assets/productt/Toyo-Sasaki/6.jpg"
import VivienneWestwood1 from "../../assets/productt/Vivienne Westwood/1.jpg"
import VivienneWestwood2 from "../../assets/productt/Vivienne Westwood/2.jpg"
import VivienneWestwood3 from "../../assets/productt/Vivienne Westwood/3.jpg"
import VivienneWestwood4 from "../../assets/productt/Vivienne Westwood/4.jpg"
import VivienneWestwood5 from "../../assets/productt/Vivienne Westwood/5.jpg"
import VivienneWestwood6 from "../../assets/productt/Vivienne Westwood/6.jpg"
import VOODOOMOI1 from "../../assets/productt/VÖODÖOMÖI/1.jpg"
import VOODOOMOI2 from "../../assets/productt/VÖODÖOMÖI/2.jpg"
import VOODOOMOI3 from "../../assets/productt/VÖODÖOMÖI/3.jpg"
import VOODOOMOI4 from "../../assets/productt/VÖODÖOMÖI/4.jpg"
import VOODOOMOI5 from "../../assets/productt/VÖODÖOMÖI/5.jpg"
import VOODOOMOI6 from "../../assets/productt/VÖODÖOMÖI/6.jpg"
import YoungVersaceKids1 from "../../assets/productt/Young Versace Kids/1.jpg"
import YoungVersaceKids2 from "../../assets/productt/Young Versace Kids/2.jpg"
import YoungVersaceKids3 from "../../assets/productt/Young Versace Kids/3.jpg"
import YoungVersaceKids4 from "../../assets/productt/Young Versace Kids/4.jpg"
import YoungVersaceKids5 from "../../assets/productt/Young Versace Kids/5.jpg"
import YoungVersaceKids6 from "../../assets/productt/Young Versace Kids/6.jpg"
import RAMPIECEPLUS1 from "../../assets/productt/孫麥傑｜RAM PIECE PLUS/1.jpg"
import KuansLiving1 from "../../assets/productt/寬庭 Kuan_s Living/1.jpg"
import KuansLiving2 from "../../assets/productt/寬庭 Kuan_s Living/2.jpg"
import KuansLiving3 from "../../assets/productt/寬庭 Kuan_s Living/3.jpg"
import KuansLiving4 from "../../assets/productt/寬庭 Kuan_s Living/4.jpg"
import KuansLiving5 from "../../assets/productt/寬庭 Kuan_s Living/5.jpg"
import KuansLiving6 from "../../assets/productt/寬庭 Kuan_s Living/6.jpg"
import productAlt from "../../assets/productt/product_alt.jpg"


const product = {
    "Byer's Choice": {
        name: "Byer's Choice",
        type: ["兒童"],
        intro: "Byers' Choice 為歐美知名品牌聖誕裝飾品牌，主要商品為聖誕佳音吟唱人偶與聖誕倒數盒，產品長銷美國與歐洲，常見於聖誕擺設店，各大博物館與節前的百貨通路。Byers' Choice 成立短短四十年，但已深植歐美市場，其長期與英國 Fortnum & Mason 英國限定版聯名聖誕倒數盒，去年更受白宮邀請，設計白宮版聖誕倒數盒，目前在白宮紀念品店販售。在聖誕節前夕，希望讓這個作工精緻的溫馨擺設，為每個家庭創造美好的佳節回憶，讓擁有 Byers' Choice 聖誕倒數盒的家，都有自己獨特的聖誕傳統，代代相傳。",
        link: "https://www.breezeonline.com/category/brand/4545?id=brand&id=4545&page=1",
        image: ByersChoice,
        product: [
            {
                name: "美國經典品牌 BC 聖誕倒數盒 - 雪橇聖誕老人音樂盒",
                image: ByersChoice1
            },
            {
                name: "美國經典品牌 BC 聖誕倒數盒 - 知更報佳音",
                image: ByersChoice2
            },
            {
                name: "美國經典品牌 BC 聖誕倒數盒 - 雪橇聖誕老人",
                image: ByersChoice3
            },
            {
                name: "美國經典品牌 BC 聖誕倒數盒 - 玩具屋音樂盒",
                image: ByersChoice4
            },
            {
                name: "美國經典品牌 BC 聖誕倒數盒 - 聖誕雪屋",
                image: ByersChoice5
            },
            {
                name: "美國經典品牌 BC 聖誕倒數盒 - 聖誕樹",
                image: ByersChoice6
            },
        ]
    },
    "ASPINAL of LONDON": {
        name: "ASPINAL of LONDON",
        type: ["女士"],
        intro: "連凱特王妃都默默包色！英國知名的精品品牌 ASPINAL of LONDON ，以高端皮革製品與優雅設計著稱。品牌致力於結合傳統工藝與現代風格，熱門單品有 Mayfair 和 Lottie 等包款，無論是為日常，還是特別場合搭配，都展現了英倫品牌的低調奢華與精緻品味。",
        link: "https://www.breezeonline.com/category/brand/9197?id=brand&id=9197&page=1",
        image: AspinalOfLondon,
        product: [
            {
                name: "ASPINAL of LONDON  梅菲爾黑色漆皮鱷魚壓紋銀釦手提/肩背二用包",
                image: AspinalOfLondon1
            },
            {
                name: "ASPINAL of LONDON 拉菲草單肩包(棕/掀蓋較窄)",
                image: AspinalOfLondon2
            },
            {
              name: "AOL 星星造型手拿肩背包(香檳金/閃光銀)",
              image: AspinalOfLondon3
            },
            {
              name: "AOL MIDI London Tote (暗棕/鱷魚壓紋)",
              image: AspinalOfLondon4
            },
            {
              name: "AOL MIDI Mayfair Bag (孔雀刺繡/深藍)(天鵝絨/金藍雙色鍊帶)",
              image: AspinalOfLondon5
            },
            {
                name: "AOL Portobello馬鞍型肩背包(黑)",
                image: AspinalOfLondon6
            },
        ]
    },
    "Burberry": {
        name: "Burberry",
        type: ["女士","男士"],
        intro: "源自英國的奢華時尚品牌，品牌以其經典的格紋圖案而聞名，設計風格融合了英倫傳統與現代創新，並始終強調高品質的手工製作，深受世界各地名人和時尚愛好者的喜愛。",
        link: "https://www.breezeonline.com/category/brand/8065?id=brand&id=8065&page=1",
        image: BURBERRY,
        product: [
            {
                name: "Burberry 半月包(格紋)",
                image: BURBERRY1
            },
            {
                name: "Burberry 半月包(黑色)",
                image: BURBERRY2
            },
            {
                name: "Burberry 格紋圍巾(深灰)",
                image: BURBERRY3
            },
            {
                name: "BURBERRY 經典羊毛雙色大字母LOGO圍巾(駝色/黑色)",
                image: BURBERRY4
            },
            {
                name: "Burberry 經典披肩(米色)",
                image: BURBERRY5
            },
            {
                name: "Burberry Olympia半月包(棕)",
                image: BURBERRY6
            },
        ]
    },
    "Sergio Rossi": {
        name: "Sergio Rossi",
        type: ["女士"],
        intro: "Sergio Rossi 品牌建立於 1960 年代義大利 San Mauro Pascoli，有著豐富的經驗和悠久的歷史。靈巧的工匠們在過去 50 多年一直親手製造 Sergio Rossi 鞋履，義式工藝貫穿最初的構思、草圖及成品。一雙完美的 Sergio Rossi 鞋履需要經過 120 道工序和 14 小時工作製成。",
        link: "",
        image: SergioRossi,
        product: [
            {
                name: "Sergio Rossi 高跟鞋 (黑)",
                image: SergioRossi1
            },
            {
                name: "Sergio Rossi 高跟鞋 (米)",
                image: SergioRossi2
            },
            {
                name: "Sergio Rossi 涼鞋",
                image: SergioRossi3
            },
            {
                name: "Sergio Rossi 球鞋",
                image: SergioRossi4
            },
            {
                name: "Sergio Rossi 莫卡辛軟皮鞋",
                image: SergioRossi5
            },
            {
                name: "Sergio Rossi 踝靴",
                image: SergioRossi6
            },
        ]
    },
    "Spiegelau": {
        name: "Spiegelau",
        type: ["LIFESTYLE"],
        intro: "歷經五個世紀的淬鍊，Spiegelau 秉承德國嚴謹的製造工藝，結合卓越設計，打造出優美、晶瑩透亮的無鉛水晶玻璃杯。其白金專利技術讓產品更加耐用。傑出品質讓 Spiegelau 享有「酒杯中的賓士」美譽。",
        link: "https://www.breezeonline.com/category/brand/6480?id=brand&id=6480&page=1",
        image: Spiegelau,
        product: [
            {
                name: "Spiegelau Adina Prestige波爾多紅酒杯2入禮盒組",
                image: Spiegelau1
            },
            {
                name: "Spiegelau Adina Prestige香檳杯2入禮盒組",
                image: Spiegelau2
            },
            {
                name: "Spiegelau Arabesque雕花水瓶1.1L單入彩盒",
                image: Spiegelau3
            },
            {
                name: "Spiegelau Arabesque雕花白酒杯2入禮盒組",
                image: Spiegelau4
            },
            {
                name: "Spiegelau Milano水晶玻璃碗5入禮盒組",
                image: Spiegelau5
            },
            {
                name: "Spiegelau Serve醒酒器+酒杯組",
                image: Spiegelau6
            },
        ]
    },
    "Jacquemus": {
        name: "Jacquemus",
        type: ["女士"],
        intro: "來自法國的高級時尚品牌，由設計師 Simon Porte Jacquemus 創立。以其簡約、時尚且具有藝術感的設計風格而著稱。作品常以柔和的色調、創新的剪裁和獨特的線條設計為特色，呈現出一種前衛而不失優雅的美感。Jacquemus 同時也受到自然、農村生活等元素的啟發，將這些元素融入到他們的設計中，營造出一種質樸而富有詩意的氛圍。",
        link: "https://www.breezeonline.com/search?q=Jacquemus",
        image: Jacquemus,
        product: [
            {
              name: "Jacquemus Le Bambino單肩包(黑/細紋/較長)",
              image: Jacquemus1
            },
            {
                name: "Jacquemus Le Grand Bambino肩背/手提包(深卡其綠/絨面)",
                image: Jacquemus2
            },
            {
                name: "Jacquemus Le Grand Bambino肩背/手提包(淡灰藍/荔枝紋)",
                image: Jacquemus3
            },
            {
                name: "Jacquemus x W Nike J Force 1 Low White 白編織",
                image: Jacquemus4
            },
            {
                name: "W Nike Air Max 1 x Jacquemus 'University Red and Metallic Silver全紅",
                image: Jacquemus5
            },
            {
                name: "W Nike Air Max 1 x Jacquemus 'University Red and Metallic Silver' 米白",
                image: Jacquemus6
            },
        ]
    },
    "Vivienne Westwood": {
        name: "Vivienne Westwood",
        type: ["女士"],
        intro: "作品常常融合前衛、叛逆、朋克與英國傳統元素，她的品牌設計中，對經典英國風格不斷創新 ，尤其是對格紋、碎花、軍事風和華麗裝飾等元素。 以大膽的色彩、非傳統的剪裁和細緻的手工藝技術，創造了許多引領潮流的服飾和配件。",
        link: "https://www.breezeonline.com/search?q=Vivienne+Westwood",
        image: VivienneWestwood,
        product: [
            {
                name: "Vivienne Westwood 三排施華洛世奇串珠+珍珠立體土星墜飾項鍊",
                image: VivienneWestwood1
            },
            {
                name: "Vivienne Westwood 紅寶石水晶反向愛心黑行星土星項鍊 金色",
                image: VivienneWestwood2
            },
            {
                name: "Vivienne Westwood 時尚素面光滑皮革轉釦手提/斜背兩用包 鍊條包 黑色",
                image: VivienneWestwood3
            },
            {
                name: "Vivienne Westwood 浮雕閃耀水晶行星土星銀色耳針式耳環",
                image: VivienneWestwood4
            },
            {
                name: "Vivienne Westwood 密鑲閃耀海藍寶x淺玫瑰水晶土星耳環 金色",
                image: VivienneWestwood5
            },
            {
                name: "Vivienne Westwood Vivienne棉質天鵝絨手拿包(紅/附背帶)",
                image: VivienneWestwood6
            },
        ]
    },
    "AMI Paris": {
        name: "AMI Paris",
        type: ["女士"],
        intro: "AMI 是由法國設計師 Alexandre Mattiussi 於 2011 年創立的巴黎品牌，其標誌性的紅色「Ami de Cœur」愛心刺繡，以簡約實穿的設計風格聞名，無論是休閒穿搭還是正式場合都游刃有餘。",
        link: "",
        image: AMIParis,
        product: [
            {
                name: "AMI Paris logo米白針織背心(XS)",
                image: AMIParis1
            }
        ]
    },
    "Aquascutum": {
        name: "Aquascutum",
        type: ["女士","男士"],
        intro: "被譽為「風衣之父」，來自英國的百年經典品牌 Aquascutum，憑藉優雅實用的風衣設計、標誌性的英倫格紋以及卓越的工藝聞名。曾多次獲得英國皇室的青睞，成為王室成員的御用品牌之一。",
        link: "",
        image: Aquascutum,
        product: [
            {
                name: "Aquascutum New Styles 風衣(卡其) (UK6-背扣)",
                image: Aquascutum1
            },
            {
                name: "Aquascutum New Styles 風衣(卡其) (UK8-背扣)",
                image: Aquascutum2
            },
            {
                name: "Aquascutum New Styles 風衣(深藍) (UK6-背扣)",
                image: productAlt
            },
            {
                name: "Aquascutum New Styles 風衣(深藍) (UK8-前扣)",
                image: productAlt
            }
        ]
    },
    "Balenciaga": {
        name: "Balenciaga",
        type: ["女士"],
        intro: "來自法國的奢侈品牌，被譽為「設計師中的設計師」，前衛設計、精湛剪裁和創新精神成為時尚界的翹楚。將奢華與實用完美融合，成為文化與時尚的標誌性符號。其成衣系列、皮包為品牌代表性商品。",
        link: "https://www.breezeonline.com/category/brand/8522?id=brand&id=8522&page=1",
        image: Balenciaga,
        product: [
            {
                name: "Balenciaga B WOC (紅)",
                image: Balenciaga1
            }
        ]
    },
    "Acne Studios Kids": {
        name: "Acne Studios Kids",
        type: ["兒童"],
        intro: "Acne Studios 是瑞典時尚品牌，以現代、極簡和創新的設計風格聞名，並且常融入藝術、街頭文化以及高端時尚元素。童裝系列風格簡約大方，色彩多樣，注重細節和高品質的製作，並常以簡潔的線條和圖案呈現其品牌特色，讓孩子們也能展現獨特的品味和風格。",
        link: "https://www.breezeonline.com/category/brand/4225?id=brand&id=4225&page=1",
        image: AcneStudiosKids,
        product: [
            {
                name: "Acne Studios Kids 男/女童紅色襪子",
                image: ACNESTUDIOSKIDS1
            },
            {
                name: "ACNE STUDIOS KIDS 棉質運動褲",
                image: ACNESTUDIOSKIDS2
            },
            {
                name: "Acne Studios Kids 男/女童黃色長袖針織衫",
                image: ACNESTUDIOSKIDS3
            },
            {
                name: "ACNE STUDIOS KIDS 圓領運動衫",
                image: ACNESTUDIOSKIDS4
            },
            {
                name: "ACNE STUDIOS KIDS 輕質 T 恤",
                image: ACNESTUDIOSKIDS5
            },
            {
                name: "Acne Studios Unisex白色經典印花短袖T-shirt",
                image: ACNESTUDIOSKIDS6
            },
        ]
    },
    "Burberry Kids": {
        name: "Burberry Kids",
        type: ["兒童"],
        intro: "BURBERRY Kids 童裝和嬰兒系列以繽紛的精品呈現品牌標誌性的設計，如風衣和格紋羊絨圍巾，適合各年齡階段的女孩和男孩們，經典格紋與 Thomas 泰迪熊刺繡巧妙結合，完美搭配外套、洋裝和童鞋，為寶貝帶來最純真可愛的笑容。除了基本款單品外，BURBERRY Kids 還提供淺色經典格紋風格的單品，讓小朋友的穿搭更加具有品牌經典英倫風的特質。",
        link: "https://www.breezeonline.com/category/brand/3403?id=brand&id=3403&page=1",
        image: BurberryKids,
        product: [
            {
              name: "BURBERRY Kids 卡其經典格紋正式洋裝",
              image: BUBBERRYKids1
            },
            {
                name: "BURBERRY Kids 防水連帽夾克",
                image: BUBBERRYKids2
            },
            {
                name: "BURBERRY Kids 黑色衍縫外套",
                image: BUBBERRYKids3
            },
            {
                name: "BURBERRY Kids 經典格紋短裙",
                image: BUBBERRYKids4
            },
            {
                name: "BURBERRY Kids 嬰幼兒兩件組 - 帽子 + 連身裙",
                image: BUBBERRYKids5
            },
            {
                name: "BURBERRY Kids 嬰幼兒連身衣",
                image: BUBBERRYKids6
            },
        ]
    },
    "Dolce & Gabbana Kids": {
        name: "Dolce & Gabbana Kids",
        type: ["兒童"],
        intro: "Dolce & Gabbana Kids 運用從花卉圖案到檸檬黃色等亮麗色彩提供了多種搭配，並加入刺繡細節和流行印花，為衣櫥增添趣味與功能性的完美融合。這種亮麗的色調搭配純白色，喚起夏日光影在面朝大海的西西里傳統建築上舞動的景象。這是品牌向小朋友自由生命的禮讚，邀請孩子們勇敢且無拘無束地進行混搭，創造個性風格。透過亮麗的色彩與輕盈的設計，讓小女孩們展現出令人驚豔的時尚感，散發著光采與朝氣。",
        link: "https://www.breezeonline.com/category/brand/2736?id=brand&id=2736&page=1",
        image: DolceGabbanaKids,
        product: [
            {
                name: "Dolce & Gabbana Kids 灰色羊羔毛外套",
                image: DolceGabbanaKids1
            },
            {
                name: "Dolce & Gabbana Kids 扭結造型 T-Shirt",
                image: DolceGabbanaKids2
            },
            {
                name: "Dolce & Gabbana Kids 扭結短袖上衣",
                image: DolceGabbanaKids3
            },
            {
                name: "Dolce & Gabbana Kids 洗舊連帽衛衣",
                image: DolceGabbanaKids4
            },
            {
              name: "Dolce & Gabbana Kids 酒紅色短版衛衣",
              image: DolceGabbanaKids5
            },
            {
                name: "Dolce & Gabbana Kids 嬰幼兒花卉洋裝",
                image: DolceGabbanaKids6
            },
        ]
    },
    "Fendi Kids": {
        name: "Fendi Kids",
        type: ["兒童"],
        intro: "Fendi Kids 將經典與創新巧妙結合，為孩子們的校園穿搭注入時尚與活力，精緻的剪裁和高品質的面料，打造出既實用又別具風格的單品，柔和的色調與經典印花相互輝映，既適合日常穿搭又不失品味，每一件單品都展現了品牌對細節的極致追求。",
        link: "https://www.breezeonline.com/category/brand/1388?id=brand&id=1388&page=1",
        image: FENDIKids,
        product: [
            {
                name: "FENDI Kids 羽絨背心",
                image: FENDIKids1
            },
            {
                name: "FENDI Kids 泰迪熊短袖 T-Shirt",
                image: FENDIKids2
            },
            {
                name: "FENDI Kids 海軍藍連帽大衣",
                image: FENDIKids3
            },
            {
                name: "FENDI Kids 黑色長袖衛衣",
                image: FENDIKids4
            },
            {
                name: "FENDI Kids 滿版印花無袖洋裝",
                image: FENDIKids5
            },
            {
                name: "FENDI Kids 嬰幼兒三件組 - 連身衣+圍兜+帽子",
                image: FENDIKids6
            },
        ]
    },
    "Moncler Enfant": {
        name: "Moncler Enfant",
        type: ["兒童"],
        intro: "Moncler Enfant 將數十年的專業技術融入兒童戶外及休閒服系列中。從日常必備單品到寒冷氣候專用服飾，Moncler Enfant 將運動奢華風格與科技面料和耐用材質結合，為小朋友們提供極致的性能、防風保暖穿搭。現代時尚的羽絨童裝，帥氣、可愛的設計剪裁風格讓小朋友穿上，在戶外趴趴走時，保暖之餘也能展現魅力，拍照更好看！",
        link: "https://www.breezeonline.com/category/brand/1620?id=brand&id=1620&page=1",
        image: Moncler,
        product: [
            {
                name: "Moncler Enfant Kids 米色羽絨背心",
                image: MonclerEnfantKids1
            },
            {
                name: "Moncler Enfant Kids 羊羔毛羽絨外套",
                image: MonclerEnfantKids2
            },
            {
                name: "Moncler Enfant Kids 粉色連帽衛衣",
                image: MonclerEnfantKids3
            },
            {
                name: "Moncler Enfant Kids 剪裁口袋洋裝",
                image: MonclerEnfantKids4
            },
            {
                name: "Moncler Enfant Kids 深紅色棉質 T-Shirt",
                image: MonclerEnfantKids5
            },
            {
                name: "Moncler Enfant Kids 嬰幼兒休閒套裝",
                image: MonclerEnfantKids6
            },
        ]
    },
    "Off White (Kids)": {
        name: "Off White (Kids)",
        type: ["兒童"],
        intro: "Off-White 身為高端街頭時尚品牌，以其獨特的設計風格、標誌性的斜條紋圖案和引人注目的標籤而聞名。童裝系列以簡約的設計、鮮明的顏色、以及具有辨識度的圖案和字母為特色。這些服裝不僅注重時尚，還具有高品質的面料和精緻的做工，完美體現了 Off-White 品牌的獨特魅力，讓小朋友也能穿上與大人一樣時尚、潮流的服裝。",
        link: "https://www.breezeonline.com/category/brand/5716?id=brand&id=5716&page=1",
        image: OffWhiteKids,
        product: [
            {
                name: "Off White Kids 米色花卉 logo 連帽衛衣",
                image: OffWhiteKids1
            },
            {
                name: "Off White Kids 長袖格紋襯衫",
                image: OffWhiteKids2
            },
            {
                name: "Off White Kids 珊瑚粉色針織外套",
                image: OffWhiteKids3
            },
            {
                name: "Off White Kids 氣球標誌衛衣",
                image: OffWhiteKids4
            },
            {
                name: "Off White Kids 藍色連帽休閒外套",
                image: OffWhiteKids5
            },
            {
                name: "Off-White Kids 丹寧牛仔夾克",
                image: OffWhiteKids6
            }
        ]
    },
    "Young Versace": {
        name: "Young Versace",
        type: ["兒童"],
        intro: "Young Versace 憑藉奢華與魅力在時尚界脫穎而出，以大膽的個性單品和獨特設計為特色。無論是男孩的上衣、女孩的洋裝還是嬰幼兒的連身衣，都採用了著名的巴洛克印花和美杜莎圖案，彰顯出品牌獨特的風格與工藝，並展現了義大利傳統奢華的精髓。",
        link: "https://www.breezeonline.com/category/brand/1621?id=brand&id=1621&page=1",
        image: YoungVersaceKids,
        product: [
            {
                name: "Young Versace Kids 天鵝絨設計連帽外套",
                image: YoungVersaceKids1
            },
            {
                name: "Young Versace Kids 巴洛克印花拼接連衣裙",
                image: YoungVersaceKids2
            },
            {
                name: "Young Versace Kids 刺繡羊毛圓帽",
                image: YoungVersaceKids3
            },
            {
                name: "Young Versace Kids 美杜莎印花連帽衛衣",
                image: YoungVersaceKids4
            },
            {
                name: "Young Versace Kids 嬰幼兒花卉 T-Shirt",
                image: YoungVersaceKids5
            },
            {
                name: "Young Versace Kids logo 印花衛衣",
                image: YoungVersaceKids6
            },
        ]
    },
    "孫麥傑｜RAM PIECE PLUS": {
        name: "孫麥傑｜RAM PIECE PLUS",
        type: ["LIFESTYLE"],
        intro: "在當代藝術文化的創意浪潮中，藝術家的創作結合流行時尚的公仔作品，所碰撞出來的火花，無疑是一個全新的新創藝術里程碑，值得大眾典藏。藝站當代藝廊將於 2022 年底重磅推出『RAM PIECE PLUS』迷你領頭羊實體公仔，身高 16.8 公分，取其諧音 168 象徵「一路發」，藉以祝福擁有者或藏家們事事一路發。我們同時將每一件迷你作品轉為動畫或影像的 NFT 領頭羊，讓藏家們一次擁有領頭羊實體作品及 NFT 內容，大大的豐富收藏價值。『RAM PIECE PLUS』領頭羊藝術公仔預計發行 365 款，象徵一年 365 天、 365 行，各行各業行行出狀元的領頭羊，此款全球限量 200 件，藏家將有機會收藏到和自己生日相同的藝術作品，請大家拭目以待！",
        link: "https://www.breezeonline.com/category/brand/9404?id=brand&id=9404&page=1",
        image: RAMPIECEPLUS,
        product: [
            {
                name: "孫麥傑｜RAM PIECE PLUS 領頭羊藝術公仔",
                image: RAMPIECEPLUS1
            }
        ]
    },
    "Alexander McQueen": {
        name: "Alexander McQueen",
        type: ["女士","男士"],
        intro: "Alexander McQueen 是英國知名時尚品牌，由時裝設計師 Lee Alexander McQueen 創立於 1992 年。設計充滿天馬行空的創意，極具戲劇性，作品常以狂野的方式表達情感力量、天然能量、浪漫但又決絕的現代感，具有很高的辨識度。現有產品線涵蓋男女成衣、配飾、眼鏡、香水等。",
        link: "https://www.breezeonline.com/search?q=Alexander+McQueen",
        image: AlexanderMcQueen,
        product: [
            {
                name: "Alexander McQueen 休閒鞋 運動鞋 經典小白鞋",
                image: AlexanderMcQueen1
            },
            {
                name: "Alexander Mcqueen 品牌經典壓紋戒指手拿包",
                image: AlexanderMcQueen2
            },
            {
                name: "Alexander McQueen 時尚性感車線牛仔馬甲",
                image: AlexanderMcQueen3
            },
            {
                name: "Alexander Mcqueen 時尚流行拼色拉鍊造型短靴",
                image: AlexanderMcQueen4
            },
            {
                name: "Alexander McQueen 時尚經典品牌Logo 棉質連帽大學衣",
                image: AlexanderMcQueen5
            },
            {
                name: "Alexander McQueen 時尚潮流鑽飾V領羊毛針衣",
                image: AlexanderMcQueen6
            }
        ]
    },
    "VEJA": {
        name: "VEJA",
        type: ["女士","男士"],
        intro: "VEJA 是創辦於 2004 年的法國鞋履品牌，以簡單斜「V」字 Logo 設計及繽紛顏色搭配稱霸名人鞋櫃。品牌以西班牙文命名，翻成中文即為「看」的意思，創辦人希望消費者不僅能看見設計巧思，同時也能看到品牌在設計與製造背後的流程與意義。在生產過程中，VEJA 一路保持支持環保原則、堅持永續概念！",
        link: "https://www.breezeonline.com/search?q=VEJA",
        image: VEJA,
        product: [
            {
                name: "VEJA 休閒鞋 運動鞋 經典小白鞋 (白)",
                image: VEJA1
            },
            {
                name: "VEJA 休閒鞋 運動鞋 經典小白鞋 女鞋",
                image: VEJA2
            },
            {
                name: "VEJA 休閒鞋 運動鞋 經典小白鞋 男鞋",
                image: VEJA3
            },
            {
                name: "VEJA 休閒鞋 運動鞋 經典小白鞋 (白黑)",
                image: VEJA4
            },
            {
                name: "VEJA 休閒鞋 運動鞋 經典帆布鞋 女鞋",
                image: VEJA5
            },
            {
                name: "VEJA 休閒鞋 運動鞋",
                image: VEJA6
            },
        ]
    },
    "BE@RBRICK": {
        name: "BE@RBRICK",
        type: ["LIFESTYLE"],
        intro: "BE@RBRICK 庫柏力克熊是由日本玩具公司 MEDICOM TOY 主理人赤司龍彥所打造出的人氣公仔，經常攜手知名潮流、精品品牌以及藝術家聯名合作推出獨一無二限定款，吸引了不少死忠粉絲與公仔收藏家購買，成為瘋迷全球的夢幻收藏品。",
        link: "https://www.breezeonline.com/search?q=BE%40RBRICK",
        image: BERBRICK,
        product: [
            {
                name: "BE@RBRICK Bape 金 100%+400%",
                image: BERBRICK1
            },
            {
                name: "BE@RBRICK Bape 銀 100%+400%",
                image: BERBRICK2
            },
            {
                name: "BE@RBRICK Exit 100%+400%",
                image: BERBRICK3
            },
            {
                name: "BE@RBRICK Keith Haring Andy Mouse 400%",
                image: BERBRICK4
            },
            {
                name: "BE@RBRICK Marvin 100%+400%",
                image: BERBRICK5
            },
            {
                name: "BE@RBRICK The Great Wave Off Kanagawa 神奈川 400% + 100%",
                image: BERBRICK6
            }
        ]
    },
    "Supreme": {
        name: "Supreme",
        type: ["女士","男士"],
        intro: "品牌初期以滑板文化為基礎，將街頭藝術、音樂和時尚巧妙融合，這樣的獨特組合迅速吸引了一眾年輕潮流追隨者，奠定了 Supreme 歷史的基石。以紅框白字的 Supreme 字樣著稱，這不僅僅是一個標誌，更是一種態度的象徵。",
        link: "https://www.breezeonline.com/search?q=Supreme",
        image: Supreme,
        product: [
            {
                name: "Supreme 24SS Cinch Bag 水桶包 迷彩",
                image: Supreme1
            },
            {
                name: "Supreme 24SS Cinch Bag 水桶包 黑",
                image: Supreme2
            },
            {
                name: "Supreme 24SS Shoulder Bag 肩包 深藍",
                image: Supreme3
            },
            {
                name: "Supreme 24SS Woven Shoulder Bag 編織BV 肩背小包 銀灰/寶藍/黑 SS24B43",
                image: Supreme4
            },
            {
                name: "Supreme Bogo Cap",
                image: Supreme5
            },
            {
                name: "Supreme x Nike Air Force 1 黑 CU9225-001",
                image: Supreme6
            },
        ]
    },
    "Human Made": {
        name: "Human Made",
        type: ["女士","男士","LIFESTYLE"],
        intro: "HUMAN MADE 是由 A BATHING APE 的創辦人 NIGO 全新打造的時尚品牌，其風格主打古著，每一款服飾都散發著經典且充滿年代感的吸引力。這些設計靈感源自 NIGO 本人對 VINTAGE 服飾的熱愛與收藏，他作為一位狂熱的收藏家，善於在現有服飾基礎上進行重新組合和創新，呈現出嶄新的作品。",
        link: "https://www.breezeonline.com/search?q=Human+Made",
        image: HumanMade,
        product: [
            {
                name: "Human Made 6 Panel Twill Cap 老帽 卡其/黑 HM27GD104",
                image: HumanMade1
            },
            {
                name: "Human Made 愛心毛毯 紅/黑 HM27GD152",
                image: HumanMade2
            },
            {
                name: "Human Made Heart Silver Earring 純銀耳環 HM28GD069",
                image: HumanMade3
            },
            {
                name: "Human Made Heart Silver Necklace 純銀項鍊 HM28GD067",
                image: HumanMade4
            },
            {
                name: "Human Made Heart Sliver Bracelet 純銀手鍊 HM28GD068",
                image: HumanMade5
            },
            {
                name: "Human Made Heart Sliver Ring 純銀戒指 黑色 HM28GD066",
                image: HumanMade6
            }
        ]
    },
    "S.CAB Design": {
        name: "S.CAB Design",
        type: ["LIFESTYLE"],
        intro: "S.CAB Design 始於 1957 年，位於義大利北部布雷西亞擁有三座工廠、從原料到成品製作過程 100% 來自義大利。一直以來對環境的關注引導我們採用尖端的技術設計與當代知名的建築師、設計師合作，70 年來從未停止研發開拓新的材料，並在高科技聚合物家具領域受到科思創專利材料認可，產品在探討永續、尊重環境方面獲得許多獎項的肯定。",
        link: "https://www.breezeonline.com/category/brand/8647?id=brand&id=8647&page=1",
        image: SCAB,
        product: [
            {
                name: "S.CAB / HUG Armchair 浮雕設計扶手椅可堆疊奶油米灰",
                image: SCABDesign1
            },
            {
                name: "S.CAB / HUG Armchair 浮雕設計扶手椅可堆疊鼠尾草綠",
                image: SCABDesign2
            },
            {
                name: "S.CAB / HUG chair 擁抱椅＿單椅無扶手可堆疊純白色",
                image: SCABDesign3
            },
            {
                name: "Dress Code 41x41 h.40咖啡邊桌方桌VOVO天空藍",
                image: SCABDesign4
            },
            {
                name: "Sisi-Bold Arm 扶手椅NL 時髦銀管TGF6銀管、織面粉藍",
                image: SCABDesign5
            },
            {
                name: "Tripe' Folding 可折疊 h.75 VB白 金屬Ø 70 cm亞麻白/石英藍",
                image: SCABDesign6
            },
        ]
    },
    "VÖODÖOMÖI": {
        name: "VÖODÖOMÖI",
        type: ["美妝保養","香水香氛"],
        intro: "起源於法文音韻裡的祈願自麗，好魔 VÖODÖOMÖI 期盼與您同行，告別寂寞，喚醒深埋在肌膚與心緒裡，獨一無二的美。",
        link: "https://www.breezeonline.com/category/brand/4575?id=brand&id=4575&page=1",
        image: VOODOOMOI,
        product: [
            {
                name: "VÖODÖOMÖI 好魔 X 文華旅行組三件組",
                image: VOODOOMOI1
            },
            {
                name: "SHIAMAL X VÖODÖOMÖI 火山岩擴香組 (玫瑰)",
                image: VOODOOMOI2
            },
            {
                name: "SHIAMAL X VÖODÖOMÖI 火山岩擴香組 (青檸)",
                image: VOODOOMOI3
            },
            {
                name: "SHIAMAL X VÖODÖOMÖI 火山岩擴香組 (茉莉)",
                image: VOODOOMOI4
            },
            {
                name: "SHIAMAL X VÖODÖOMÖI 火山岩擴香組 (廣藿)",
                image: VOODOOMOI5
            },
            {
                name: "SHIAMAL X VÖODÖOMÖI 火山岩擴香組 (檀香)",
                image: VOODOOMOI6
            },
        ]
    },
    "Off-White": {
        name: "Off-White",
        type: ["男士"],
        intro: "Off-White 由 Virgil Abloh 於 2013 年創立，以都市奢華風格驚艷了眾人，並且「以典雅方法演繹當代風尚」，設計出一件又一件備受追捧的作品。前衛潮流的設計、充滿趣味的細節以及別出心裁的剪裁使 Off-White 傳達出濃厚的時尚氣質，是打造摩登造型不容忽視的品牌。",
        link: "https://www.breezeonline.com/search?q=Off-White",
        image: OffWhite,
        product: [
            {
                name: "AIR JORDAN 4 X OFF-WHITE",
                image: OffWhite1
            },
            {
                name: "Nike x Off-White™ 防水外套 黑色 DV4451-010",
                image: OffWhite2
            },
            {
                name: "Nike x Off-White™ 防水風褲 草綠色 DV4453-389",
                image: OffWhite3
            },
            {
                name: "Nike x Off-White™ 防水風褲 黑色 DV4453-010",
                image: OffWhite4
            },
            {
                name: "Nike x Off-White™ 運動外套 草綠色 DV4452-389",
                image: OffWhite5
            },
            {
                name: "Nike x Off-White™ 運動外套 黑色 DV4452-010",
                image: OffWhite6
            },
        ]
    },
    "Self-portrait": {
        name: "Self-portrait",
        type: ["女士"],
        intro: "來自英國倫敦的 Self-Portrait 成立於 2013 年， 品牌精神充滿女人味同時結合了街頭元素。品牌設計使用大量拼接、蕾絲編織工藝以及俐落的版型設計，打造出女性化又帶點個性的獨特風格，相當有現代風格卻又保有浪漫感。",
        link: "",
        image: SelfPortrait,
        product: [
            {
                name: "Self-portrait Hotfix 滿水鑽蝴蝶結迷你單肩包(灰)",
                image: SelfPortrait1
            }
        ]
    },
    "Stella McCartney": {
        name: "Stella McCartney",
        type: ["女士"],
        intro: "英國設計師 Stella McCartney 於 2001 年成立同名品牌，致力於以「永續」和「合乎道德」的方式引領潮流。",
        link: "",
        image: StellaMcCartney,
        product: [
            {
                name: "Stella McCartney 穿孔logo肩背包(大象灰)",
                image: StellaMcCartney1
            },
            {
                name: "Stella McCartney 穿孔logo肩背包(黑色)",
                image: StellaMcCartney2
            },
        ]
    },
    "CELINE": {
        name: "CELINE",
        type: ["女士","男士"],
        intro: "法國的奢侈品牌，創立於 1945 年，由設計師 Celine Vipiana 所創立。最初，Celine 專注於定制兒童鞋和皮革製品，隨著時間推移，品牌逐漸發展成為知名的高端時裝品牌，並以簡約、優雅且現代的設計風格著稱。Celine 在時尚界的地位不容小覷，無論是在服裝、皮具還是配飾方面，均深受全球時尚愛好者和名人的青睞。",
        link: "https://www.breezeonline.com/search?q=CELINE",
        image: Celine,
        product: [
            {
                name: "Celine 展示品 Triomphe 亮澤牛皮凱旋門斜背包(VINTAGE)",
                image: Celine1
            },
            {
                name: "Celine 凱旋門經典短夾(老花)",
                image: Celine2
            },
            {
                name: "Celine Claude Mini 牛皮斜背包(VINTAGE)",
                image: Celine3
            },
            {
                name: "Celine Triomphe 帆布斜背貝殼鍊包(VINTAGE)",
                image: Celine4
            },
            {
                name: "Celine Triomphe 飾面黃銅不對稱圈形耳環(VINTAGE)",
                image: Celine5
            },
            {
                name: "Celine Triomphe帆布八卡對開短夾(VINTAGE)",
                image: Celine6
            },
        ]
    },
    "CHANEL": {
        name: "CHANEL",
        type: ["女士"],
        intro: "法國著名的奢侈時尚品牌，創立於 1910 年，由傳奇設計師 Coco Chanel（可可·香奈兒）創辦。香奈兒不僅是全球最具影響力的時尚品牌之一，其獨特的設計理念和不拘一格的創新精神，也深刻改變了 20 世紀的時尚面貌。香奈兒以其簡約優雅、永恆經典的設計風格聞名，尤其在女裝、香水、包袋、珠寶等領域擁有無與倫比的影響力。",
        link: "https://www.breezeonline.com/category/brand/8038?id=brand&id=8038&page=1",
        image: CHANEL,
        product: [
            {
                name: "Chanel 19短夾(深焦糖/金)",
                image: Chanel1
            },
            {
                name: "Chanel 菱格中夾(白/香檳金logo)",
                image: Chanel2
            },
            {
                name: "Chanel 經典中夾(黑/荔枝紋/金logo)",
                image: Chanel3
            },
            {
                name: "Chanel 經典WOC (黑/銀/荔枝紋)",
                image: Chanel4
            },
            {
                name: "Chanel boy woc (黑/金)",
                image: Chanel5
            },
            {
                name: "Chanel Flap bag (細紋/中型菱格/金黑雙色鏈帶掛愛心吊飾)",
                image: Chanel6
            },
        ]
    },
    "Hermès": {
        name: "Hermès",
        type: ["女士"],
        intro: "是一家源自法國的奢侈品牌，創立於 1837 年，專注於高端皮革製品、時裝、香水、珠寶、配飾等領域。以卓越的工藝、極致的品質和經典的設計而聞名，愛馬仕是世界上最具代表性和最具影響力的奢侈品牌之一。品牌的每一件產品都體現了愛馬仕對傳統工藝和精緻設計的堅持，其包袋、絲巾、皮具等經典產品幾乎成為奢華和高端生活的象徵。",
        link: "https://www.breezeonline.com/category/brand/8100?id=brand&id=8100&page=1",
        image: Hermes,
        product: [
            {
                name: "Hermes Constance To go 鱷魚皮金釦長夾_斜背包",
                image: Hermes1
            },
            {
                name: "HERMES Evelyne 16 經典小牛皮鏤空洞飾H LOGO金扣肩背包(Gold/金棕/銀釦)",
                image: Hermes2
            },
            {
                name: "Hermes Evelyne 16 Amazone (象灰/金扣)",
                image: Hermes3
            },
            {
                name: "Hermes Picotin Lock 18 (暗夜藍金扣)(偏黑)",
                image: Hermes4
            },
            {
                name: "Hermes Roulis slim 錢包/腰包",
                image: Hermes5
            },
            {
                name: "Hermes Roulis Slim 錢包/腰包(黑)",
                image: Hermes6
            },
        ]
    },
    "Toyo-Sasaki": {
        name: "Toyo-Sasaki",
        type: ["LIFESTYLE"],
        intro: "日本高質量玻璃代表，主要以生產營業用的玻璃器皿為主，其生產的各式機器製的強化玻璃杯酒杯玻璃盤等因耐撞力佳以及破損率低，而受到世界各國的喜愛及認證。",
        link: "https://www.breezeonline.com/search?q=Toyo-Sasaki",
        image: ToyoSasaki,
        product: [
            {
                name: "Toyo-Sasaki 和心對杯組285ml(櫻花紋)(2杯)",
                image: ToyoSasaki1
            },
            {
                name: "Toyo-Sasaki 高濑川冷酒壺杯套組(雪藍)(1壺2杯)",
                image: ToyoSasaki2
            },
            {
                name: "Toyo-Sasaki 琥珀啤酒對杯組 360ml",
                image: ToyoSasaki3
            },
            {
                name: "Toyo-Sasaki 銀之月冷茶杯5入組(附杯碟)",
                image: ToyoSasaki4
            },
            {
                name: "Toyo-Sasaki Spah堆疊水杯2入組/灰/210ml",
                image: ToyoSasaki5
            },
            {
                name: "Toyo-Sasaki Spah堆疊水杯2入組/藍/210ml",
                image: ToyoSasaki6
            },
        ]
    },
    "Stelton": {
        name: "Stelton",
        type: ["LIFESTYLE"],
        intro: "Stelton 是丹麥最知名的居家設計品牌之一。其設計核心為：永恆、簡約、功能、創新。品牌除了獨創工藝技術外，多年來致力於與才華橫溢的國際知名設計師合作，展現獨特且實用的風格，產品廣受喜愛。",
        link: "https://www.breezeonline.com/search?q=Stelton",
        image: Stelton,
        product: [
            {
                name: "Stelton 啄木鳥真空保溫壺-白-1L",
                image: Stelton1
            },
            {
                name: "Stelton 啄木鳥真空保溫壺(雲朵藍)",
                image: Stelton2
            },
            {
                name: "Stelton 啄木鳥真空保溫壺(霧黑)",
                image: Stelton3
            },
            {
                name: "Stelton Amphora真空保溫茶壺(粉紅)",
                image: Stelton4
            },
            {
                name: "Stelton Keep Cool保溫隨身瓶(古銅金)",
                image: Stelton5
            },
            {
                name: "Stelton啄木鳥真空保溫壺(紅)",
                image: Stelton6
            },
        ]
    },
    "Eva Solo": {
        name: "Eva Solo",
        type: ["LIFESTYLE"],
        intro: "1913 年創立的丹麥品牌 Eva Solo 是全球國際設計獎項的常勝軍，承襲百年精湛的工藝技術，融合時代潮流的創新設計，堅持創造出「簡單、漂亮且真正有用途的產品」，讓生活成為經典，並將北歐設計哲學傳遞至你我家中。",
        link: "https://www.breezeonline.com/search?q=Eva+Solo",
        image: EvaSolo,
        product: [
            {
                name: "Eva Solo 編織T冷水瓶1L-橘",
                image: EvaSolo1
            },
            {
                name: "Evasolo 圓底編織T泡茶壺1L-綠",
                image: EvaSolo2
            },
            {
                name: "Evasolo Nordic Kitchen不鏽鋼16cm單手鍋(附蓋/1.5L)",
                image: EvaSolo3
            },
            {
                name: "Evasolo Nordic Kitchen不鏽鋼平底鍋附蓋D24cm",
                image: EvaSolo4
            },
            {
                name: "Evasolo Nordic Kitchen不鏽鋼雙耳湯鍋D20cm-附蓋",
                image: EvaSolo5
            },
            {
                name: "Eva Solo Thimble真空保溫壺1L‧ 灰",
                image: EvaSolo6
            }
        ]
    },
    "寬庭 Kuan's Living": {
        name: "寬庭 Kuan's Living",
        type: ["LIFESTYLE"],
        intro: "寬庭 Kuan's Living 是一個源自台灣的生活品牌，專注於提供高品質、現代化且具有設計感的家居與生活用品。該品牌的理念是結合美學、實用性與舒適感，為消費者創造出符合現代生活需求的家居體驗。",
        link: "https://www.breezeonline.com/category/brand/3248?id=brand&id=3248&page=1",
        image: KuansLiving,
        product: [
            {
                name: "Addison Ross 經典圓角琺瑯相框 5x7 銀灰",
                image: KuansLiving1
            },
            {
                name: "Dr. Vranjes Firenze 玫瑰菸草 擴香 250ml",
                image: KuansLiving2
            },
            {
                name: "Dr. Vranjes Firenze 貴族紅酒 擴香 500ml",
                image: KuansLiving3
            },
            {
                name: "KAMASANA 舒緩記憶枕-含生物萃取油 MemoMalva(高支撐度)（一對）",
                image: KuansLiving4
            },
            {
                name: "KENZO 虎頭 水藍 午安毯 (海灘巾) 90x160cm",
                image: KuansLiving5
            },
            {
                name: "KENZO 領帶物語 靠墊 45x45cm (含心)",
                image: KuansLiving6
            },
        ]
    },
    "Nike": {
        name: "Nike",
        type: ["女士","男士"],
        intro: "我們通過採取行動幫助運動員發揮潛力，為運動員和體育運動的持續進步提供支持。NIKE, Inc. 的每一項工作都以團隊為先的心態為基礎，培養創新文化和共同目標，以產生持久的影響。",
        link: "https://www.breezeonline.com/search?q=Nike",
        image: NIKE,
        product: [
            {
                name: "Nike Air Force 1 Pixel 灰銀米白 大金鍊 像素結構",
                image: Nike1
            },
            {
                name: "Nike Dunk High X AMBUSH 黑白",
                image: Nike2
            },
            {
                name: "Travis Scott x Air Jordan 1 卡其 高筒",
                image: Nike3
            },
            {
                name: "Travis Scott x Air Jordan 1 Low OG Black Phantom 全黑幻影 倒勾 大尺碼",
                image: Nike4
            },
            {
                name: "Travis Scott x Air Jordan 1 Low OG Olive 橄欖綠 倒勾 男款",
                image: Nike5
            },
            {
                name: "Nike Zoom Vomero 5 Light Orewood Brown 淺棕",
                image: Nike6
            }
        ]
    },
    "Breeze Beauty": {
        name: "Breeze Beauty",
        type: ["美妝保養","香水香氛"],
        intro: "名媛、貴婦愛用的私藏美顏聖品，Breeze Beauty 專區應有盡有！匯集 Helena Rubinstein、Lancôme、La Mer、Hermès、SK-II 等國際暢銷品牌，獨家推出「明星跨品牌混搭組合」，以極致迷人的優惠價格提供消費者全方位的肌膚保養之選。",
        link: "https://www.breezeonline.com/category/brand/2316?id=brand&id=2316&page=1",
        image: BreezeBeauty,
        product: [
            {
                name: "CHANEL 香奈兒 CHANCE 淡香精 100ml",
                image: BreezeBeauty1
            },
            {
              name: "ESTEE LAUDER/LANCOME 跨界雙天后修護賦活組",
              image: BreezeBeauty2
            },
            {
              name: "ESTEE LAUDER 小棕瓶加大版雙入組",
              image: BreezeBeauty3
            },
            {
              name: "Guerlain / YSL 皇家極效精華秒殺組",
              image: BreezeBeauty4
            },
            {
                name: "Lamer 海洋拉娜 經典乳霜 100ml",
                image: BreezeBeauty5
            },
            {
                name: "TOM FORD 香水三件組禮盒12mlX3",
                image: BreezeBeauty6
            }
        ]
    }
}

const route = useRoute();
const router = useRouter();
const brandQrcodeStore = useBrandQrcodeStore();

const animationFadeIn = ref(false);
const isDetailShow = ref(false);
const showProduct = ref("all");
const floorGuideBrand = ref(null);
const productList = ref([]);
const recommendList = ref([
  {
    name: '',
    image: '',
  },
  {
    name: '',
    image: '',
  },
  {
    name: '',
    image: '',
  },
  {
    name: '',
    image: '',
  },
  {
    name: '',
    image: '',
  },
  {
    name: '',
    image: '',
  },
])



function clickProduct(query) {
  showProduct.value = query.name;
  if (showProduct.value === "all") {
    productList.value = recommendList.value;
  } else {
    productList.value = recommendList.value.filter(
      (product) => product.name === showProduct.value
    );
  }
}

function clickShowDetail() {
  isDetailShow.value = !isDetailShow.value;
}

function clickCloseActiveProduct() {
  showProduct.value = "all";
  productList.value = recommendList;
}

onMounted(() => {
  console.log(product[route.query.brand].link)
  brandQrcodeStore.setValue(product[route.query.brand].link)
  product[route.query.brand].product.forEach((e,i) => {
    recommendList.value[i] = e
  })
  setTimeout(() => {
    animationFadeIn.value = true;
  }, 0);
});
</script>
<template>
  <div
    class="floor-guide-brand"
    :class="{ opacity_1: animationFadeIn }"
    ref="floorGuideBrand"
  >
    <div class="logo-wrapper">
      <img :src="product[route.query.brand].image" alt="" />
    </div>
    <hr />
    <div class="intro">
      <div class="info">
        <div class="title">{{ product[route.query.brand].name }}</div>
        <pre
          v-html="product[route.query.brand].intro"
          :class="{ show_all_detail: isDetailShow }"
        ></pre>
        <button class="intro-btn" type="button" @click="clickShowDetail()">
          {{ isDetailShow ? "收起全文" : "展開全文"}}
          <img
            src="../../assets/arrow-down.png"
            :style="{ rotate: isDetailShow ? '-180deg' : '0deg' }"
            alt=""
          />
        </button>
      </div>
      <div class="extra">
        <div class="title"><img :src="ImageShoppingBag" alt="" />獨家推薦</div>
        <ul class="brand-wrapper">
          <li
            :style="{
              width:
                showProduct === 'all'
                  ? 'auto'
                  : showProduct === recommend.name
                  ? 'auto'
                  : '0',
            }"
            v-for="recommend in recommendList"
          >
            <button
              class="brand-link"
              :class="{ active: showProduct === recommend.name }"
              type="button"
              @click="clickProduct(recommend)"
            >
              <img
                :style="{
                  border:
                    showProduct !== 'all' && showProduct !== recommend.name
                      ? 'none'
                      : '1.2px solid #a9a9a9',
                  opacity:
                    showProduct !== 'all' && showProduct !== recommend.name
                      ? '0'
                      : '1',
                }"
                :src="recommend.image"
                alt=""
              />
            </button>
            <div
              class="product-intro"
              :style="{
                width: showProduct === recommend.name ? '495px' : '0',
                transition:
                  showProduct !== recommend.name ? 'width 0s' : 'width .3s',
              }"
            >
              <div class="close-wrapper">
                <button type="button" @click="clickCloseActiveProduct">
                  <img :src="ImageCloseCover" alt="" />
                </button>
              </div>
              <div
                class="product-info"
                :style="{ opacity: showProduct === recommend.name ? '1' : '0' }"
              >
                {{ recommend.name }}
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.floor-guide-brand {
  margin-right: 40px;
  margin-left: 40px;
  padding-right: 40px;
  padding-left: 40px;
  width: 920px;
  height: 1440px;
  max-height: calc(100vh - 480px);
  overflow: auto;
  opacity: 0;
  transition: opacity 0.3s;
  &.opacity_1 {
    opacity: 1 !important;
  }

  .logo-wrapper {
    width: 100%;
    margin-bottom: 36px;
    height: 540px;
    overflow-y: hidden;
    border: 1px solid #a9a9a9;
    box-sizing: border-box;
    img {
      width: 100%;
    }
  }
  .intro {
    .info {
      margin-top: 36px;
      margin-bottom: 48px;
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 48px;
        color: #303030;
        margin-bottom: 36px;
      }
      pre {
        font-family: "Noto Sans TC";
        font-weight: 500;
        font-size: 32px;
        line-height: 50px;
        color: #303030;
        white-space: pre-wrap;
        word-wrap: break-word;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 3;
        overflow: hidden;
        margin-bottom: 8px;
      }
      .show_all_detail {
        -webkit-line-clamp: 100 !important;
      }
      .intro-btn {
        width: 200px;
        height: 40px;
        font-family: "Noto Sans TC";
        font-size: 32px;
        font-weight: 500;
        background-color: transparent;
        color: #797979;
        font-weight: 500;
        display: flex;
        justify-content: center;
        align-items: center;
        img {
          margin-left: 10px;
          transition: rotate 0.3s;
        }
      }
    }
    .extra {
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 32px;
        color: #222222;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        img {
          margin-right: 9px;
        }
      }
      .brand-wrapper {
        display: flex;
        justify-content: space-between;
        width: 100%;
        overflow-x: hidden;
        @for $i from 1 through 6 { // 假设最多有 10 个 li
          li:nth-child(#{$i}) {
            animation-delay: #{($i - 1) * 0.1}s; // 每个索引间隔 0.1s
          }
        }
        li {
          display: flex;
          height: 399px;
          transition: width 0.7s;
          transform: scale(.3);
          opacity: 0;
          animation: largeIn 0.3s forwards;
          @keyframes largeIn {
            0% {
              transform: scale(.3);
              opacity: 0;
            } 100% {
              transform: scale(1);
              opacity: 1;
            }
          }
          .brand-link {
            width: 122.66px;
            height: 122.66px;
            background-color: transparent;
            transition: width 0.3s, height 0.3s;
            &.active {
              width: 399px;
              height: 399px;
              margin-right: 24px;
            }
            img {
              width: 100%;
              transition: opacity 0.3s;
              transition-delay: 0.3s;
            }
          }
          .product-intro {
            overflow: hidden;
            .close-wrapper {
              display: flex;
              justify-content: end;
              button {
                background-color: transparent;
              }
            }
            .product-info {
              font-size: 32px;
              font-weight: 500;
              color: #393334;
              padding-right: 10px;
              transition: opacity 0.3s;
              transition-delay: 0.3s;
            }
          }
        }
      }
    }
    .qrcode {
      margin-top: -220px;
      transition: margin-top 0.3s;
      &.product-showing {
        margin-top: 56px;
      }
      .title {
        font-family: "SourceHanSerifTC";
        font-weight: 700;
        font-size: 32px;
        color: #222222;
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        img {
          margin-right: 9px;
        }
      }
    }
  }
}
</style>
