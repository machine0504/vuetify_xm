import Vue from 'vue'
import Router from 'vue-router'
Vue.use(Router)
let router = new Router({
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('./pages/login/login')
    },
    {
      path: '/save',
      name: 'save',
      component: () => import('./pages/save/save')
    },
    {
      path: '/progress',
      name: 'progress',
      component: () => import('./pages/progress/progress'),
      meta: {
        auth: true
      }
    }
  ]
});
//路由拦截
/*eslint-disable*/
router.beforeEach((to, from, next) => {
  if (to.meta.auth) {
    if (Boolean(localStorage['isLogin'])) {
      next()
    } else {
      next('/')
    }
  } else {
    next()
  }
})
export default router;