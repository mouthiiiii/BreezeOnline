<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { useCategoryStore } from "../../store/brandCategory";

import SVGCategory01 from "../../assets/brand_category/SVGCategory01.vue";
import SVGCategory02 from "../../assets/brand_category/SVGCategory02.vue";
import SVGCategory03 from "../../assets/brand_category/SVGCategory03.vue";
import SVGCategory04 from "../../assets/brand_category/SVGCategory04.vue";
import SVGCategory05 from "../../assets/brand_category/SVGCategory05.vue";
import SVGCategory06 from "../../assets/brand_category/SVGCategory06.vue";
import SVGCategory07 from "../../assets/brand_category/SVGCategory07.vue";
import SVGCategory08 from "../../assets/brand_category/SVGCategory08.vue";

import arrowBrand from "../../assets/arrow-brand.png";

const brandList = {
  women: [
    "ASPINAL of LONDON",
    "Burberry",
    "Sergio Rossi",
    "Jacquemus",
    "Vivienne Westwood",
    "AMI Paris",
    "Aquascutum",
    "Balenciaga",
    "Alexander McQueen",
    "VEJA",
    "Supreme",
    "Human Made",
    "Self-portrait",
    "Stella McCartney",
    "CELINE",
    "CHANEL",
    "Hermès",
    "Nike",
  ],
  men: [
    "Burberry",
    "Aquascutum",
    "Alexander McQueen",
    "VEJA",
    "Supreme",
    "Human Made",
    "Off-White",
    "CELINE",
    "Nike",
  ],
  kids: [
    "Byer's Choice",
    "Acne Studios Kids",
    "Burberry Kids",
    "Dolce & Gabbana Kids",
    "Fendi Kids",
    "Moncler Enfant",
    "Off White (Kids)",
    "Young Versace",
  ],
  market: [],
  beauty: ["VÖODÖOMÖI", "Breeze Beauty"],
  fragrance: ["VÖODÖOMÖI", "Breeze Beauty"],
  electronics: [],
  lifestyle: [
    "Spiegelau",
    "孫麥傑｜RAM PIECE PLUS",
    "BE@RBRICK",
    "Human Made",
    "S.CAB Design",
    "Toyo-Sasaki",
    "Stelton",
    "Eva Solo",
    "寬庭 Kuan's Living",
  ],
};

const categoryList = [
  {
    name: "女士",
    target: "women",
    icon: SVGCategory01,
  },
  {
    name: "男士",
    target: "men",
    icon: SVGCategory02,
  },
  {
    name: "兒童",
    target: "kids",
    icon: SVGCategory03,
  },
  {
    name: "微風超市",
    target: "market",
    icon: SVGCategory04,
  },
  {
    name: "美妝保養",
    target: "beauty",
    icon: SVGCategory05,
  },
  {
    name: "香水香氛",
    target: "fragrance",
    icon: SVGCategory06,
  },
  {
    name: "3C家電",
    target: "electronics",
    icon: SVGCategory07,
  },
  {
    name: "LIFESTYLE",
    target: "lifestyle",
    icon: SVGCategory08,
  },
];

const router = useRouter();
const categoryStore = useCategoryStore()

const animationFadeOut = ref(false);
const activeCategory = ref("");
const activeBrandList = ref([]);
const brandWrapper = ref(null);
const isScrollBottom = ref(false);
const activeBrand = ref("no-active");

function clickCategory(category) {
  console.log(category);
  categoryStore.setCategory(category.name)
  activeCategory.value = category.name;
  activeBrandList.value = [];
  setTimeout(() => {
    activeBrandList.value = brandList[category.target];
  }, 0);
  console.log(activeBrandList.value);
}

function clickBrand(brand) {
  console.log(brand);
  activeBrand.value = brand;
  setTimeout(() => {
    animationFadeOut.value = true;
  }, 300);
  setTimeout(() => {
    router.push({
      path: "/brandGuide/BrandGuideBrand",
      query: {
        brand: brand,
      },
    });
  }, 600);
}

function onScroll() {
  if (
    brandWrapper.value.scrollTop ===
    brandWrapper.value.scrollHeight - brandWrapper.value.clientHeight
  ) {
    isScrollBottom.value = true;
  } else {
    isScrollBottom.value = false;
  }
}

onMounted(() => {
  console.log(categoryStore.category)
  if(categoryStore.category) {
    activeCategory.value = categoryStore.category
    categoryList.forEach((e) => {
      if(e.name === categoryStore.category) {
        activeBrandList.value = brandList[e.target]
      }
    })
  } else {
    activeCategory.value = '女士';
    activeBrandList.value = brandList.women;
  }
  if (brandWrapper.value) {
    brandWrapper.value.addEventListener("scroll", onScroll);
  }
});
onBeforeUnmount(() => {
  if (brandWrapper.value) {
    brandWrapper.value.removeEventListener("scroll", onScroll);
  }
});
</script>
<template>
  <div class="product-guide" :class="{ opacity_0: animationFadeOut }">
    <ul class="category-wrapper">
      <li v-for="category in categoryList">
        <button class="category" type="button" @click="clickCategory(category)">
          <div
            class="icon-wrapper"
            :style="{
              border:
                activeCategory === category.name
                  ? '4px solid #67D5D9'
                  : '1px solid #333333',
              boxShadow:
                activeCategory === category.name
                  ? '0px 0px 12px 0px #67D5D9'
                  : 'none',
            }"
          >
            <component
              :is="category.icon"
              :color="activeCategory === category.name ? '#67D5D9' : '#333333'"
            ></component>
          </div>
          <div
            class="category-name"
            :style="{
              color: activeCategory === category.name ? '#67D5D9' : '#333333',
            }"
          >
            {{ category.name }}
          </div>
        </button>
      </li>
    </ul>
    <ul class="brand-wrapper" ref="brandWrapper">
      <li class="brand-item" v-for="(brand, index) in activeBrandList">
        <button type="button" @click="clickBrand(brand)">
          <div
            class="brand-name"
            :class="{
              animation_fadeoutleft:
                activeBrand !== 'no-active' && activeBrand !== brand,
            }"
            :style="{
              animationDelay:
                activeBrand === 'no-active' ? `${index * 0.1}s` : '0s',
            }"
          >
            {{ brand }}
          </div>
          <img
            :class="{
              animation_fadeout:
                activeBrand !== 'no-active' && activeBrand !== brand,
              animation_moveright:
                activeBrand === brand,
            }"
            :src="arrowBrand"
            alt=""
          />
        </button>
      </li>
      <div class="mask" v-if="!isScrollBottom"></div>
    </ul>
  </div>
</template>
<style lang="scss" scoped>
.product-guide {
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-left: 80px;
  margin-right: 80px;
  opacity: 1;
  transition: opacity 0.3s;
  &.opacity_0 {
    opacity: 0 !important;
  }

  .category-wrapper {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    column-gap: 36px;
    row-gap: 24px;
    margin-left: 128px;
    margin-right: 128px;
    li {
      transform: scale(0.3);
      animation: largeIn 0.3s forwards;
      @keyframes largeIn {
        0% {
          transform: scale(0.3);
        }
        100% {
          transform: scale(1);
        }
      }
      .category {
        height: 100%;
        padding: 12px;
        width: 100%;
        .icon-wrapper {
          width: 115px;
          height: 115px;
          border-radius: 4px;
          display: flex;
          justify-content: center;
          align-items: center;
          box-sizing: border-box;
        }
        .category-name {
          font-family: "Noto Sans TC";
          font-weight: 500;
          font-size: 24px;
          margin-top: 16px;
        }
      }
    }
  }
  .brand-wrapper {
    border-top: 1px solid #797979;
    width: 100%;
    max-height: 1016px;
    overflow-y: scroll;
    overflow-x: hidden;
    margin-top: 40px;
    &::-webkit-scrollbar {
      width: 0px;
      display: none;
    }
    .brand-item {
      width: 100%;
      height: 112px;
      &:not(:last-of-type) {
        border-bottom: 1px solid #a9a9a9;
      }
      button {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .brand-name {
          font-family: "SourceHanSerifTC";
          font-weight: 700;
          font-size: 36px;
          color: #333333;
          margin-left: 42px;
          opacity: 0;
          animation: fadeInFromLeft 0.3s forwards;
        }
        .animation_fadeoutleft {
          animation: fadeOutToLeft 0.3s forwards;
        }
        .animation_fadeout {
          animation: fadeOut 0.3s forwards;
        }
        .animation_moveright {
          animation: moveRight 0.3s forwards;
        }

        @keyframes fadeInFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-100px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeOutToLeft {
          0% {
            opacity: 1;
            transform: translateX(0);
          }
          100% {
            opacity: 0;
            transform: translateX(-100px);
          }
        }
        @keyframes fadeOut {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
        @keyframes moveRight {
          0% {
            transform: translateX(0px);
          } 100% {
            transform: translateX(20px);
          }
        }
        img {
          margin-right: 40px;
        }
      }
    }
    .mask {
      position: absolute;
      bottom: 0;
      left: 0;
      z-index: 10;
      width: 1080px;
      height: 500px;
      background: linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0) 0%,
        #ffffff 100%
      );
    }
  }
  button {
    background-color: transparent;
  }
}
</style>
