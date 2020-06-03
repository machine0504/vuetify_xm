/*eslint-disable*/
import Vue from 'vue'
import Router from 'vue-router'
Vue.use(Router)
let router = new Router({
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('./pages/index/index')
    },
    {
      path: '/save',
      name: 'save',
      component: () => import('./pages/save/save'),
      meta: {
        auth: true
      }
    },
    {
      path: '/progress',
      name: 'progress',
      component: () => import('./pages/progress/progress'),
      meta: {
        auth: true
      }
    },
    {
      path:'/register',
      name:'register',
      component:()=>import('./pages/register/index')
    },
    {
      path:'/login',
      name:'login',
      component:()=>import('./pages/login/login')
    }
  ]
});
//路由拦截
router.beforeEach((to, from, next) => {
  if (to.meta.auth) {
    if (Boolean(localStorage['isLogin'])) {
      next()
    } else {
      next('/login')
    }
  } else {
    next()
  }
})
export default router;