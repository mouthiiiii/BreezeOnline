<script setup>
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import QrcodeVue from "qrcode.vue";

import ImageShoppingBag from "../../assets/shopping-bag.png";
import ImageCloseCover from "../../assets/close-cover.png";
import ImagePhone from "../../assets/phone.png";

import product001 from "../../assets/product/001.jpg";
import product002 from "../../assets/product/002.jpg";
import product003 from "../../assets/product/003.jpg";
import product004 from "../../assets/product/004.jpg";
import product005 from "../../assets/product/005.jpg";
import product006 from "../../assets/product/006.jpg";
import product007 from "../../assets/product/007.jpg";
import product008 from "../../assets/product/008.jpg";
import product009 from "../../assets/product/009.jpg";
import product010 from "../../assets/product/010.jpg";
import product011 from "../../assets/product/011.jpg";
import product012 from "../../assets/product/012.jpg";
import product013 from "../../assets/product/013.jpg";
import product014 from "../../assets/product/014.jpg";
import product015 from "../../assets/product/015.jpg";
import product016 from "../../assets/product/016.jpg";
import product017 from "../../assets/product/017.jpg";
import product018 from "../../assets/product/018.jpg";
import product019 from "../../assets/product/019.jpg";
import product020 from "../../assets/product/020.jpg";
import product021 from "../../assets/product/021.jpg";
import product022 from "../../assets/product/022.jpg";
import product023 from "../../assets/product/023.jpg";
import product024 from "../../assets/product/024.jpg";
import product025 from "../../assets/product/025.jpg";
import product026 from "../../assets/product/026.jpeg";
import product027 from "../../assets/product/027.jpg";
import product028 from "../../assets/product/028.jpg";
import product029 from "../../assets/product/029.jpg";
import product030 from "../../assets/product/030.jpg";
import product031 from "../../assets/product/031.jpg";
import product032 from "../../assets/product/032.jpg";
import product033 from "../../assets/product/033.jpg";
import product034 from "../../assets/product/034.jpg";
import product035 from "../../assets/product/035.jpg";
import product036 from "../../assets/product/036.jpg";
import product037 from "../../assets/product/037.jpg";
import product038 from "../../assets/product/038.jpg";
import product039 from "../../assets/product/039.jpeg";
import product040 from "../../assets/product/040.jpg";
import product041 from "../../assets/product/041.jpg";
import product042 from "../../assets/product/042.jpg";
import product043 from "../../assets/product/043.jpg";
import product044 from "../../assets/product/044.jpg";
import product045 from "../../assets/product/045.jpg";
import product046 from "../../assets/product/046.jpg";
import product047 from "../../assets/product/047.jpg";
import product048 from "../../assets/product/048.jpg";
import product049 from "../../assets/product/049.jpg";
import product050 from "../../assets/product/050.jpg";

const product = [
  {
    name: "AVEDA 木質髮梳24.8X8.6cm-大",
    intro:
      "每個人都應該擁有的一把好梳子，一把擁有多種功用，並可按摩頭皮，輕鬆完成造型需求。<br><br>產品功效:按摩頭皮，梳理髮絲。<br>適用髮質:所有髮質，長、短髮皆適用。<br><br>使用方法:<br>梳針排列設計，橫梳時可牢牢抓緊頭髮，讓吹風造型更好上手。<br>直梳時可輕鬆化解糾結，避免拉扯造成髮絲受損。",
    link: "https://www.breezeonline.com/product/7770/54220",
    image: product001,
  },
  {
    name: "Aesop Tacit 悟香水 50ml_P",
    intro:
      "香水加入大量羅勒調配，並散發出陣陣柑橘清香，極具鮮明的現代感，令人感到活力充沛，精神振奮。<br><br>前調:日本香橙、羅勒、丁香<br>中調:迷迭香、薄荷、甜茴香<br>後調:雪松、岩蘭草之心、琥珀",
    link: "https://www.breezeonline.com/product/7772/54192",
    image: product002,
  },
  {
    name: "CHANEL N5 L'EAU清新晨露淡香水 50ml",
    intro:
      "-經典香氛傳奇之作CHANEL N°5衍伸創作<br>-清新脫俗且優雅迷人的活力香氛<br>-隨時隨地都能散發清新迷人魅力<br>經典地位無可取代的當代香氛傳奇之作CHANEL N°5，融匯當代的靈魂，創作出嶄新N°5 L’EAU清新晨露淡香水，清新脫俗又優雅迷人的活力香氛，搭配極致簡約的包裝設計， 是現代女性獨一無二的美麗首選。<br>富質感的外盒上留有品牌經典浮雕，圓角玻璃瓶身的線條與輪廓不僅傳達香奈兒品牌的理念，也融入現代香水美學的概念。",
    link: "https://www.breezeonline.com/product/7416/67306",
    image: product003,
  },
  {
    name: "Dior 迪奧 J'Adore 真我宣言淡香水 50ml_P",
    intro:
      "J'adore 淡香水是一款沐浴在金燦光芒中的香水。<br>燦爛的花束香調核心來自法國南部格拉斯瓦洛里地區的花中瑰寶格拉斯橙花。迪奧首席調香師 François Demachy把兒時於格拉斯回憶中的苦橙樹林化為香氣，更珍稀甜美。",
    link: "https://www.breezeonline.com/product/7397/48905",
    image: product004,
  },
  {
    name: "ELEMIS 隨身護膚英倫禮盒[卸妝膏50g+洗面乳30ml+潔膚片14片+飾底乳60ml+晚霜15ml+化妝包]_P",
    intro:
      "該系列提供客戶喜愛的日常護理。附贈獨家ELEMIS旅行包，可存放您最愛的美容產品。",
    link: "https://www.breezeonline.com/product/7771/57659",
    image: product005,
  },
  {
    name: "Guerlain 嬌蘭 花草水語 沐光沁檸淡香水 Bergamote calabria 125ml_P",
    intro:
      "繽紛熱情的夏日氣息<br>在聚光燈下，佛手柑被小荳蔻、粉紅胡椒和生薑調味，被苦橙葉檸檬加熱，並被白麝香包圍。<br><br>香 調： 柑橘調<br>前 味： 綠色調、粉紅胡椒、香檸皮<br>中 味： 小荳蔻、苦橙葉、薑、香檸檬果<br>後 味： 白麝香、琥珀香草",
    link: "https://www.breezeonline.com/product/8251/54212",
    image: product006,
  },
  {
    name: "LArtisan Parfumeur 阿蒂仙之香 東方系列 小香禮盒四入組(5mlX4)[專屬你心+極致琥珀+阿瓦德沉香+精緻黑咖啡]_P",
    intro:
      "阿蒂仙之香，東方系列，收錄四種不同人氣經典香味，將法式韻味盡收其中。<br>Timbuktu 專屬你心<br> 前調：粉紅胡椒 芒果 小荳蔻<br> 中調：紙莎草 焚香 卡羅花<br> 基調：廣藿香 安息香脂 香根草 沒藥<br><br> L’Eau Ambre Extreme 極致琥珀<br> 前調： 荳蔻、胡椒<br> 中調： 夜來香、邁索爾檀香<br> 基調： 香草、琥珀、麝香<br><br> Al Oudh 阿瓦德沉香<br> 前調：小荳蔻 粉紅胡椒 葛縷子 大棗 橙花 乾果<br> 中調：鳶尾花 橙花油 藏紅花 焚香 玫瑰 沉香(烏木) 皮革<br> 基調：檀香木 廣藿香 雪松 零陵香豆 香草 沒藥 麝貓香 麝香<br><br> Noir Exquis 精緻黑咖啡<br> 前調：板栗、橙子<br> 中調：橙花、咖啡、楓糖漿<br> 基調：黑檀、天芥菜、香草、零陵香豆、檀香木",
    link: "https://www.breezeonline.com/product/7641/49460",
    image: product007,
  },
  {
    name: "LE LABO 玫瑰31 淡香精 50ml",
    intro:
      "LE LABO 香水「玫瑰 31」有著與眾不同的玫瑰香氣。在擁有柔美浪漫特質的格拉斯玫瑰中，加入了辛香、木香和大量的麝香，賦予這瓶香水更加迷人的特質。從原本女性特質較強的玫瑰味轉為充滿陽剛又醉人的氣質。讓玫瑰香水擺脫原本只有女性可以使用的既定印象，是瓶不管男女生都可以使用的玫瑰調香水。<br><br>Le Labo的Rose 31絕對不是大眾印象中的玫瑰香，雖然名為Rose，但玫瑰味沒有那麼的單一與突出，比較偏向是中性溫潤木質調混玫瑰的香味，所以常常第一次聞的人都不會直覺它是玫瑰調製的香水，而且每個人穿上它，所呈現出的味道也略微不同。Rose 31顛覆了玫瑰一貫的印象，不溫柔婉約反而是酷酷的感覺，由玫瑰搭配上小茴香的辛辣與雪松交織出略帶煙燻的氣息，不論是擴散度還是持久度都非常好，非常適合在寒冷的冬天穿上它！<br><br>前調：玫瑰 小茴香<br>中調：玫瑰 香根草 雪松<br>後調：麝香 癒創木 乳香 岩薔薇 沉香",
    link: "https://www.breezeonline.com/product/7767/58930",
    image: product008,
  },
  {
    name: "Tom Ford 私人調香系列-東方玫瑰淡香精 Rose DE Chine 50ml_P",
    intro:
      "以頂級玫瑰精油、玫瑰原精作為起點。<br><br>主香調為頂級玫瑰精油、玫瑰原精、雲南黃牡丹、快樂鼠尾草、零陵香豆、岩玫瑰，是款帶有野性氣息和煙霧繚繞的性感玫瑰香調。",
    link: "https://www.breezeonline.com/product/8290/62401",
    image: product009,
  },
  {
    name: "Tamburins 貝殼香氛護手霜 VEIN 15ML _P",
    intro:
      "精品級「貝殼香氛護手霜」清爽膏狀質地。<br><br>香調 : 月桂葉、鈴蘭、鑲邊皮革。<br><br>使用方法：取適量塗抹於手部肌膚。",
    link: "https://www.breezeonline.com/product/8565/54902",
    image: product010,
  },
  {
    name: "MARVIS 牙膏旅行組 黑盒(25ml*7)",
    intro:
      "專業的配方和高級的質感而被譽為「牙膏中的愛馬仕」<br>在保留經典薄荷配方的基礎上研發出了七種不同功能和口味的牙膏<br>產品包裝設計也打造出專屬於 Marvis 的復古高級<br>口味<br>經典薄荷 -綠色-最為經典的口味，薄荷的味道<br>肉桂薄荷 -紅色-肉桂的異國甜味，混和薄荷<br>茴香薄荷 -淺藍綠色-茴香的迷人和辛辣風味與涼爽的薄荷結合 <br>生薑薄荷(甜薑薄荷) -橘色-薄荷經典甜味與生薑的微辣混合<br>藍色海洋 -藍色-淡淡的清涼甜美薄荷味，帶來海洋清新的感受<br>甘草薄荷 -黑色-甘草帶點苦甜而大膽的口味，和清爽的薄荷結合<br>亮白薄荷 -銀色-助於牙齒自然亮白，涼爽薄荷的味道留下持久的清新感<br>",
    link: "https://www.breezeonline.com/product/9773/69952",
    image: product011,
  },
  {
    name: "Molton Brown 花果香調沐浴組合 (50mlX4)",
    intro:
      "為您的晚餐客人準備的一個華麗驚喜；以經典的花香水果香氛系列中的標誌性沐浴露來交替擺放座位。我們在彩袋、外包裝盒和底部標籤紙上使用了100％回收材料，以及45％回收塑料製成的緞帶。<br><br>媚惑大黃玫瑰沐浴膠 50ml<br>塞維亞苦橙沐浴膠 50ml<br>聖境花舞沐浴膠 50ml<br>韶光花水沐浴膠 50ml",
    link: "https://www.breezeonline.com/product/7344/54720",
    image: product012,
  },
  {
    name: "BURBERRY Kids 徽標圖案羊毛嬰兒毯",
    intro:
      "柔軟的羊毛嬰兒毯，飾有生動的提花梭織徽標圖案，並飾有對比色條紋。本產品 100% 的羊毛來源可靠。",
    link: "https://www.breezeonline.com/product/3470/46432",
    image: product013,
  },
  {
    name: "FENDI Kids FF logo 印花羊毛毯",
    intro:
      "採用柔軟的棉與喀什米爾羊毛絨混紡材質編織而成，帶來無與倫比的舒適感，讓寶寶在溫暖的包裹中感受極致的柔軟呵護。兩面均印有 FENDI 標誌性的 FF 字母圖案，為這款毯子增添了品牌獨有的時尚氣息，讓它成為不僅實用也非常精緻的單品。無論是日常使用還是外出攜帶，這款毛毯都是為寶寶準備的理想選擇，讓媽媽們輕鬆展現品味與質感。這是結合奢華與舒適的完美嬰兒用品。<br>滿版 FF logo 印花送禮推薦保暖矩形",
    link: "https://www.breezeonline.com/product/7729/69157",
    image: product014,
  },
  {
    name: "YOUNG VERSACE Kids 巴洛克印花媽媽包",
    intro:
      "巴洛克印花媽媽包<br><br>商品描述:<br>巴洛克印花<br>黃色<br>包款<br>可調節肩帶<br>義大利製造",
    link: "https://www.breezeonline.com/product/4319/49507",
    image: product015,
  },
  {
    name: "FENDI Kids 鏤空條紋襯衫洋裝",
    intro:
      "鏤空條紋襯衫洋裝<br><br>產品敘述:粉色腰部鏤空FF logo 腰帶裝飾鈕扣開合logo 字樣刺繡",
    link: "https://www.breezeonline.com/product/7769/66140",
    image: product016,
  },
  {
    name: "Moncler Enfant Kids 紅色連帽外套",
    intro: "紅色連帽外套<br>產品敘述:logo紅色",
    link: "https://www.breezeonline.com/product/7959/70917",
    image: product017,
  },
  {
    name: "Young Versace Kids 巴洛克印花拼接連帽外套",
    intro: "巴洛克印花拼接連帽外套<br>巴洛克印花拼接設計連帽螺紋正面插式口袋",
    link: "https://www.breezeonline.com/product/3508/65474",
    image: product018,
  },
  {
    name: "ASSOULINE_Louis Vuitton Manufactures",
    intro:
      "以專為本書拍攝的照片為特色，展示了路易威登工作室的非凡位置和建築。<br>通過路易威登的創作（行李箱、包袋、香水、手錶、鞋履、高級珠寶和成衣）展現才華非凡的工匠，同時將創始人的技術和技藝帶入二十一世紀。本書獻給這些工作室和在那裡工作鼓舞人心的人們。",
    link: "https://www.breezeonline.com/product/5306/29600",
    image: product019,
  },
  {
    name: "Alexander McQueen 休閒鞋 運動鞋 經典小白鞋",
    intro: "Alexander McQueen 百搭休閒鞋 運動鞋",
    link: "https://www.breezeonline.com/product/9410/67287",
    image: product020,
  },
  {
    name: "VEJA 休閒鞋 運動鞋 經典小白鞋",
    intro: "VEJA 百搭休閒鞋 運動鞋 奶油底  ",
    link: "https://www.breezeonline.com/product/9410/67290",
    image: product021,
  },
  {
    name: "Serve醒酒器+酒杯組",
    intro:
      "Spiegelau秉承德國嚴謹的生產製造工藝，每一只無鉛水晶玻璃杯，作工精良，杯口以雷射切割，平滑如絲。<br><br>Spiegelau — 傲立世界五百年的德國頂級酒器擁有500年歷史的無鉛酒具品牌Spiegelau，起源於德國巴伐利亞的一個古老玻璃製造區，最早被提及於1521年Erasmus Mospurger先生的遺囑裡，當時是為歐洲皇室宮廷製造精美鏡子的玻璃工廠。19世紀初，在經歷工廠重建與現代化革新後，開始以頂尖水晶玻璃工藝著稱。Spiegelau至今仍保留傳統匠人手工玻璃吹管技術，並以現代化生產結合卓越設計，打造出形制優美、晶瑩透亮的水晶玻璃杯。傑出的產品品質讓Spiegelau一直傲立於最頂尖的酒杯品牌之列，並享有「酒杯中的賓士」美譽。在2004年由Riedel glass works納入集團中的一員。",
    link: "https://www.breezeonline.com/product/6580/52554",
    image: product022,
  },
  {
    name: "Milano水晶玻璃碗5入禮盒組",
    intro:
      "秉承德國嚴謹的生產製造工藝，每一只無鉛水晶玻璃杯，作工精良，杯口以雷射切割，平滑如絲。",
    link: "https://www.breezeonline.com/product/9147/61120",
    image: product023,
  },
  {
    name: "Adina Prestige勃根地紅酒杯 2入禮盒-615ml",
    intro:
      "．完全滿足不同酒款與各種餐飲場合<br>．專利技術的白金製程堅硬耐用<br>．德國LGA認證，安心使用洗碗機",
    link: "https://www.breezeonline.com/product/9108/61152",
    image: product024,
  },
  {
    name: "Arabesque雕花水瓶-1100ml",
    intro:
      "．完全滿足不同酒款與各種餐飲場合<br>．專利技術的白金製程堅硬耐用<br>．德國LGA認證，安心使用洗碗機",
    link: "https://www.breezeonline.com/product/9108/61196",
    image: product025,
  },
  {
    name: "Spah堆疊水杯2入組/灰/210ml",
    intro:
      "TSG 主要以生產營業用的玻璃器皿為主，其生產的各式機器製的強化玻璃杯酒杯玻璃盤等因耐撞力佳以及破損率低，而受到世界各國的喜愛及認證<br>Toyo-Sasaki Glass（東洋佐佐木玻璃）成立於 2004 年，是由「東洋玻璃」的家庭用品部門與「佐佐木玻璃」合併而成，兩者皆擁有百年歷史。結合了悠久的傳統技術與廣泛的銷售網絡，使 TSG 成為日本最大的玻璃器皿製造商，並標誌著日本玻璃器皿行業的新篇章",
    link: "https://www.breezeonline.com/product/6580/40123",
    image: product026,
  },
  {
    name: "和心對杯組 285ml",
    intro:
      "小巧的杯身造型，加上粉嫩的櫻花紋樣飄飛其上；約杯壁1/2處包覆霧面質地，為視覺帶來一種霜冷清涼之感。趁著好天氣，在微風徐徐的庭園空間中啜飲冰涼，不用飛日本，也能體驗一段日式的浪漫。",
    link: "https://www.breezeonline.com/product/9108/61227",
    image: product027,
  },
  {
    name: "琥珀啤酒對杯組 360ml",
    intro:
      "TSG 主要以生產營業用的玻璃器皿為主，其生產的各式機器製的強化玻璃杯酒杯玻璃盤等因耐撞力佳以及破損率低，而受到世界各國的喜愛及認證<br>Toyo-Sasaki Glass（東洋佐佐木玻璃）成立於 2073 年，是由「東洋玻璃」的家庭用品部門與「佐佐木玻璃」合併而成，兩者皆擁有百年歷史。結合了悠久的傳統技術與廣泛的銷售網絡，使 TSG 成為日本最大的玻璃器皿製造商，並標誌著日本玻璃器皿行業的新篇章",
    link: "https://www.breezeonline.com/product/6580/40174",
    image: product028,
  },
  {
    name: "啄木鳥真空保溫壺-黑-1L",
    intro:
      "北歐人的幸福，來自於對生活的熱愛，並展現在生活細節上。Stelton啄木鳥真空保溫壺即是北歐人生活美學的具體體現。",
    link: "https://www.breezeonline.com/product/9108/61397",
    image: product029,
  },
  {
    name: "Amphora 真空保溫茶壺-粉紅色-1L",
    intro:
      "這款Stelton Amphora保溫壺，是丹麥設計師 Sebastian Holmbäck ，以古希臘用儲存陶瓶為名，汲取圓形瓶身和獨特的肩線，將其設計轉化為當代風格設計。 真空水銀玻璃內膽保溫保冰四季皆宜，盛入95°C 熱水，16小時候仍有62°C ，保溫效果優異。盛入5°C冰水，24小時候僅上升10°C，隨時飲用透心涼。",
    link: "https://www.breezeonline.com/product/9108/61404",
    image: product030,
  },
  {
    name: "Nordic Kitchen不鏽鋼雙耳湯鍋D20cm-附蓋",
    intro:
      "丹麥百年工藝，居家精品象徵，想簡單料理一份蔬菜、調味醬汁、甚至是一顆雞蛋，不鏽鋼單手鍋是最好的選擇",
    link: "https://www.breezeonline.com/product/9107/68624",
    image: product031,
  },
  {
    name: "圓底編織T泡茶壺1L-綠",
    intro:
      "防滴漏設計 時尚保溫外衣，有折極高的保溫、保冰，特性，具有細緻而柔軟的觸感，富彈性，不透水，其材質類似使用於製作太空衣與潛水衣的布料。 特殊的設計讓茶葉放置在內，倒出時茶葉不會隨著茶湯留出，可以輕鬆的享受一杯好茶時光。",
    link: "https://www.breezeonline.com/product/9108/68625",
    image: product032,
  },
  {
    name: "Dr.Vranjes Firenze 250ml 擴香 初綻木蘭250ml",
    intro:
      "義大利翡冷翠香氛<br><br>翡冷翠香氛成立於1983年，所有產品皆於佛羅倫斯當地製造：瓶身設計靈感來自聖母百花大教堂圓頂，再由當地玻璃工匠手工吹製而成，並以佛羅倫斯最負聲名的手工紙包裝。選用世界知名香料產地－格拉斯的香精，是追求極品與質感的您的首選香氛品牌<br><br>• 前味：含羞草花 <br>• 中味：木蘭<br>• 後味：蘭花<br>• 建議空間 : 客廳、小孩房、起居室",
    link: "https://www.breezeonline.com/product/3743/19095",
    image: product033,
  },
  {
    name: "Addison Ross 現代波紋金屬相框 8x108x10",
    intro:
      "高品質金屬材質堅固耐用，水波紋設計現代簡約，百搭各式居家布置空間。<br>背面採用灰色天鵝背蓋設計，展現高雅品質。<br>送給親朋好友，傳遞您對他們的關心與愛，展現品味與貼心。<br>不論是婚禮紀念、生日慶祝，還是家庭聚會的回憶，都能將美好時光永久定格，成為最溫暖的記憶載體。<br><br>艾狄生 (Addison Ross) 是家族經營的英國奢華家居配飾品牌，專注於製作精美時尚的家居定制禮品。品牌自 1978 年成立，早期在貝爾格萊維亞經營一家成功的畫廊，為嶄露頭角的藝術家、西區頂級畫廊和室內設計師製作手工製作的相框。<br><br>現今，這家總部位於英國諾森伯蘭郡美麗的切維厄特山的家族品牌，以其受人尊敬的高品質設計與製作，以及出色精緻的色彩運用，成為了世界領先的相框設計師和製造商之一，向全球提供其一系列優雅的英式設計一相框、鐘錶、擺飾盒、托盤、筆記本和其他家居用品等，並持續擴大。",
    link: "https://www.breezeonline.com/product/3749/70864",
    image: product034,
  },
  {
    name: "KAMASANA 涼感凝膠透氣記憶枕 Memo Gel(高支撐度)",
    intro:
      "• 涼感降溫：藉由藍色記憶凝膠夾層能有效地消除熱能並降溫<br>• 高度支撐專用：通過結合明膠泡沫塊和記憶泡沫塊雙重彈性材料，確保枕頭支撐度<br>• 適用各種季節：擁有高空氣導熱性的核心，即時散熱，透氣涼爽<br>• 可拆式外層枕套，清洗便利<br><br>KAMASANA (坎瑪莎納) 由寬庭獨家代理的西班牙原裝進口品牌，成立於1970年代，專注於提供高品質的睡眠解決方案。品牌致力於環保與永續發展，使用高品質和可持續的面料，結合創新科技與紡織技術，發展出多樣化的功能性產品。<br><br>隨著氣候變遷與現代人對睡眠品質的需求日益增長，KAMASANA 提供可依個人需求調整的床墊及枕頭，幫助使用者提升睡眠體驗，享受每一個美好的夜晚。品牌強調人體工學與健康睡眠，將舒適與支撐完美結合，打造理想的睡眠環境。",
    link: "https://www.breezeonline.com/product/3249/68427",
    image: product035,
  },
  {
    name: "Kuan's Living 夏紫Outlast 雙重舒適指壓感記憶鵝絨複合枕(高度可調整)",
    intro:
      "• 記憶綿升級為高密度記憶綿100D，融合指壓按摩頭部效果<br>• 結合鵝絨與記憶材質複合枕讓睡眠可依天氣與喜好做選擇，彈性佳/柔軟度佳<br>• 鵝絨面 : 填充規格採高品質日規JIS 50/ 50鵝絨, 表布為360T<br>• 記憶綿面: Shiatsu記憶枕其表布為Outlast®專利 太空控溫科技的複合纖維，確保了枕頭的舒適性和保溫性<br>• 採立體車縫，支撐度適中，享受透氣、舒適、膨鬆、保暖的睡眠品質<br>• 獨立可抽取記憶綿層，可自由調整適合的睡眠高度，一枕多用<br><br>專利科技，溫暖冬日，清涼夏夜，枕頭全年適用<br>放鬆肌肉，減緩肩頸背痛，幫助快速入睡<br>",
    link: "https://www.breezeonline.com/product/3249/68412",
    image: product036,
  },
  {
    name: "KENZO 虎頭 午安毯 野莓紅 90x160cm90x160cm",
    intro:
      "歐美的鮮明活力和東方的舒適禪意，在KENZO中達到完美融合<br><br>來自東方島國─日本的設計師高田賢三先生在法國創立的KENZO，結合了東方文化的神秘莫測和拉丁種族的熱情活潑，繽紛絢麗的色彩和鮮豔的花朵融合一體，創造出活潑明亮卻不失優雅的獨特作品，並為歐美的文化設計注入了清新的東方神韻。<br><br>此款100%純棉海灘巾，由法國精品KENZO設計，除顏色活潑明亮外，搭配經典logo緹花設計，親膚舒適，吸水性佳，獻給重視生活品質的您。<br><br>•法國精品KENZO設計<br>•顏色活潑明亮，經典logo緹花<br>•100%棉，親膚舒適，吸水性佳<br>",
    link: "https://www.breezeonline.com/product/3249/50714",
    image: product037,
  },
  {
    name: "孫麥傑｜RAM PIECE PLUS 領頭羊藝術公仔",
    intro:
      "創作者 孫麥傑 Mai<br>類別 ｜ RAM PIECE PLUS 領頭羊藝術公仔<br>尺寸 ｜高16.8cm<br>媒材 ｜ GK 樹脂、磁鐵<br>版數 ｜全球限量200件<br>生日密碼｜ 1022<br>官方預購價 ｜ $16,800 (含實體作品 + NFT)<br>配件 ｜精美禮盒、提袋、保證卡、NFT兌換序號、RFID防偽晶片<br>",
    link: "https://www.breezeonline.com/product/9414/64531",
    image: product038,
  },
  {
    name: "S.CAB / HUG Armchair 浮雕設計扶手椅可堆疊奶油米灰",
    intro:
      "好好擁抱自己，與自己所愛的⋯<br>HUG-擁抱椅是一把深具意義的單椅、分為有扶手與無扶手版本。由義大利知名設計師Meneghello Paolelli所設計、概念在將其椅面與靠背設計為兩個互相平衡的形狀、並為扶手椅引入了浮雕條紋飾面的帶狀元素這個象徵擁抱的概念。<br>•義大利嚴格監測CATAS 評級<br>•帶有增高零件、可堆疊6張<br>•適合戶外使用與室內使用軟墊版<br>•材質：高科技聚合物<br><br>HUG 採用經過認證的再生消費後回收 (PCR) 材料製成。",
    link: "https://www.breezeonline.com/product/8745/56582",
    image: product039,
  },
  {
    name: "Tripe' Folding 可折疊 h.75 VB白 金屬Ø 70 cm亞麻白/石英藍",
    intro:
      "Tripé絕對是一個突破性的設計！它將功能性、極簡主義和辨識度完美結合，呈現出令人難以置信的有機設計。<br>不同於傳統桌子的單一結構，Tripé的鋼質底座和壓鑄鋁接合件由多個元件組成，提供了無限的差異化和替換可能性。<br>這是一個注重經濟性的工業項目，而且它的靈活性和多功能性讓您能夠根據需要打造出各種形狀和大小的桌子和補充品。<br>無論您是在家庭還是公共區域使用，Tripé絕對是您的最佳選擇！<br><br>此產品為Floding版本，桌板可折疊方便收納",
    link: "https://www.breezeonline.com/product/8745/66915",
    image: product040,
  },
  {
    name: "SHIAMAL X VÖODÖOMÖI 火山岩擴香組 (檀香)",
    intro:
      "檀香 - 青金石 - 冥想 ⊹ <br><br>香調 – 檀木與水沉香幽微，暗芳沈靜最適合靜心內觀，也適宜書齋爾雅自適。",
    link: "https://www.breezeonline.com/product/9749/69533",
    image: product041,
  },
  {
    name: "AOL Mayfair Bag (黑)(鱷魚壓紋)",
    intro:
      "精緻的復古風格與現代風格<br>可用頂部手柄攜帶，或使用可拆卸鏈帶斜挎在身上<br>100%全正品、皆有購買憑證<br><br>ASPINAL of LONDON Mayfair Bag 梅菲爾黑色漆皮鱷魚壓紋銀釦手提/肩背二用包",
    link: "https://www.breezeonline.com/product/9218/69522",
    image: product042,
  },
  {
    name: "Jacquemus Le Bambino單肩包(黑/細紋/較長)",
    intro: "Jacquemus Le Grand Bambino 經典手提/肩背信封包(黑/金)",
    link: "https://www.breezeonline.com/product/9218/62668",
    image: product043,
  },
  {
    name: "Vivienne Westwood Vivienne棉質天鵝絨手拿包(紅/附背帶)",
    intro: "Vivienne Westwood Vivienne 天鵝絨口金手拿包/單肩包(酒紅)",
    link: "https://www.breezeonline.com/product/9221/62669",
    image: product044,
  },
  {
    name: "BE@RBRICK Bape 金 100%+400%",
    intro:
      "● 部分商品上色塗裝及組裝多採手工處理，商品製作過程中產生的細微塗裝或組裝差異屬正常現象。 <br>● 商品顏色會因電腦螢幕設定而有些許差異，網頁圖片僅供參考，請以收到實品為準。 <br>● 商品尺寸因樣式、測量基準不同，會略有誤差，請以收到實品為準。",
    link: "https://www.breezeonline.com/product/6297/63132",
    image: product045,
  },
  {
    name: "Nike x Off-White™ 運動外套 草綠色 DV4452-389",
    intro:
      "這款寬鬆 Nike x Off-White™ 小高領田徑外套，讓你拉上拉鍊就鎖住溫暖。柔軟高磅數 Fleece 材質經刷毛處理，平滑舒適。高級細節和聯名圖樣，為品牌合作注入生命力。",
    link: "https://www.breezeonline.com/product/8627/59733",
    image: product046,
  },
  {
    name: "Supreme 24SS Woven Shoulder Bag 編織BV 肩背小包 銀灰/寶藍/黑 SS24B43",
    intro:
      "<Supreme編織包>特點每季人氣包包系列的最新上市作品！這是一款將SUPREME標誌編織成同色織帶製成的豪華單肩包！SUPREME標誌包含在中央部分，完美的品牌吸引力專案，即使顏色相同，也有存在感！",
    link: "https://www.breezeonline.com/product/9247/66472",
    image: product047,
  },
  {
    name: "Human Made 6 Panel Twill Cap 老帽 卡其/黑 HM27GD104",
    intro:
      "簡約的素色棒球帽，小巧的心形刺繡在側邊作為點綴，整頂帽子樣式簡單卻不樸素。",
    link: "https://www.breezeonline.com/product/8954/66708",
    image: product048,
  },
  {
    name: "Burberry 直條logo圍巾(棕/黑)",
    intro: "BURBERRY 經典羊毛雙色大字母LOGO圍巾(深棕色)",
    link: "https://www.breezeonline.com/product/9225/66950",
    image: product049,
  },
  {
    name: "Hermes Evelyne 16 Amazone (象灰/金扣)",
    intro:
      "HERMES Evelyne 16 經典小牛皮鏤空洞飾H LOGO金扣肩背包(Gold/金棕/銀釦)",
    link: "https://www.breezeonline.com/product/9218/62657",
    image: product050,
  },
];

const route = useRoute();
const router = useRouter();

const animationFadeIn = ref(false);
const isDetailShow = ref(false);
const showProduct = ref("all");
const floorGuideBrand = ref(null);
const productList = ref([]);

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

const recommendList = getRandomItemsFromFloorData(product, 6);

function clickProduct(query) {
  showProduct.value = query.name;
  if (showProduct.value === "all") {
    productList.value = recommendList;
  } else {
    productList.value = recommendList.filter(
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
  productList.value = recommendList;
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
      <img :src="route.query.image" alt="" />
    </div>
    <hr />
    <div class="intro">
      <div class="info">
        <div class="title">{{ route.query.name }}</div>
        <pre
          v-html="route.query.intro"
          :class="{ show_all_detail: isDetailShow }"
        ></pre>
        <button class="intro-btn" type="button" @click="clickShowDetail()">
          {{ isDetailShow ? "收起全文" : "展開全文"
          }}<img
            src="../../assets/arrow-down.png"
            :style="{ rotate: isDetailShow ? '180deg' : '0deg' }"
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
                transitionDelay: showProduct !== recommend.name ? '0s' : '.3s',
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
      <div class="qrcode" :class="{ 'product-showing': showProduct !== 'all' }">
        <div class="title">
          <img :src="ImagePhone" alt="" />
          品牌線上官網連結
        </div>
        <qrcode-vue
          :value="route.query.link"
          :size="120"
          level="M"
          foreground="black"
          background="transparent"
        />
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
