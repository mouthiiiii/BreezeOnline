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
        component: () => import("../views/FloorGuide.vue")
      },
      {
        path: "/About",
        name: "About",
        component: () => import("../views/About.vue")
      },
      {
        path: "/Recommendation",
        name: "Recommendation",
        component: () => import("../views/Recommendation.vue")
      },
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
  