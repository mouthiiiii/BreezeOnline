import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'


const router = createRouter({
    history: createWebHistory(),
    scrollBehavior(to, from, savedPosition) {
      //進到頁面都會回到頂端
      return { top: 0, behavior: "smooth" };
    },
    routes: [
      {
        path: "/",
        name: "Home",
        component: () => import("../views/Home.vue")
      },
      {
        path: "/BrandGuide",
        name: "BrandGuide",
        component: () => import("../views/BrandGuide.vue"),
        children: [
          {
            path: "",
            name: "BrandGuideHome",
            component: () => import("../views/brandGuide/BrandGuideHome.vue"),
          },
          {
            path: "BrandGuideInner",
            name: "BrandGuideInner",
            component: () => import("../views/brandGuide/BrandGuideInner.vue")
          },
          {
            path: "BrandGuideBrand",
            name: "BrandGuideBrand",
            component: () => import("../views/brandGuide/BrandGuideBrand.vue")
          }
        ]
      },
      {
        path: "/MemberShip",
        name: "MemberShip",
        component: () => import("../views/MemberShip.vue")
      },
      {
        path: "/Product",
        name: "Product",
        component: () => import("../views/Product.vue"),
        children: [
          {
            path: "",
            name: "ProductHome",
            component: () => import("../views/product/ProductHome.vue")
          },
          {
            path: "/ProductInner",
            name: "ProductInner",
            component: () => import("../views/product/ProductInner.vue")
          }
        ]
      },
      {
        path: "/Recommendation",
        name: "Recommendation",
        component: () => import("../views/Recommendation.vue"),
        children: [
          {
            path: "",
            name: "RecommendationHome",
            component: () => import("../views/recommendation/RecommendationHome.vue"),
          },
          {
            path: "RecommendationAnaylze",
            name: "RecommendationAnaylze",
            component: () => import("../views/recommendation/RecommendationAnaylze.vue")
          },
        ]
      },
      {
        path: "/ChatBot",
        name: "ChatBot",
        component: () => import("../views/ChatBot.vue"),
      }
    ],
  });
  
  /* 前置守衛 */
  router.beforeEach((to, from) => {
    // ...
    // 返回 false 以取消导航
    // return false
    return true;
  });
  
  export default router;
  