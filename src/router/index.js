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
        path: "/FloorGuide",
        name: "FloorGuide",
        component: () => import("../views/FloorGuide.vue"),
        children: [
          {
            path: "",
            name: "FloorGuideHome",
            component: () => import("../views/floorGuide/FloorGuideHome.vue"),
          },
          {
            path: "FloorGuideInner",
            name: "FloorGuideInner",
            component: () => import("../views/floorGuide/FloorGuideInner.vue")
          },
          {
            path: "FloorGuideBrand",
            name: "FloorGuideBrand",
            component: () => import("../views/floorGuide/FloorGuideBrand.vue")
          }
        ]
      },
      {
        path: "/About",
        name: "About",
        component: () => import("../views/About.vue")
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
  