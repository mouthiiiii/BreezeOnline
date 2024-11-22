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
        name: "ChatBot",
        component: () => import("../views/ChatBot.vue")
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
  