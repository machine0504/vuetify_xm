/*eslint-disable*/
import Vue from 'vue'
import Router from 'vue-router'
import store from '../store/index'
import RouterCtt from './router-ctt'
import RouterWxt from './router-wxt'
Vue.use(Router)
let router = new Router({
  routes: [
    {
      path: '/',
      name: 'index',
      component: () => import('../pages/home/home')
    },
    {
      path: '/save',
      name: 'save',
      component: () => import('../pages/save/save'),
      meta: {
        auth: true
      }
    },
    {
      path: '/progress',
      name: 'progress',
      component: () => import('../pages/progress/progress'),
      meta: {
        auth: true
      }
    },
    {
      path:'/register',
      name:'register',
      component:()=>import('../pages/register/index')
    },
    {
      path:'/login',
      name:'login',
      component:()=>import('../pages/login/login')
    },
    {
      path:'/logout',
      name:'logout',
      component:()=>import('../pages/login/logout')
    },
	...RouterCtt,
	...RouterWxt
  ]
});
//路由拦截
router.beforeEach((to, from, next) => {
    //ctt 路由处理
    if(to.path.indexOf('/ctt') === 0){
        console.log(to.path)
        if('cttBar' in to.meta && !to.meta.cttBar){
            store.commit('CTTBar/setBar',false)
            store.commit('barShow',true)
        }else{
            store.commit('CTTBar/setBar',true)
            store.commit('barShow',false)
        }
        store.commit('CTTBar/setTitle',to.meta.title)
        next()
        return
    }

  if (to.meta.auth) {
    if (Boolean(localStorage['isLogin'])) {
      next()
    } else {
      next('/login')
    }
  } else {
    console.log(to)
    if(to.path==='/login'||to.path==='/register'){
      let barShow=false
      store.commit('barShow',barShow)
    }else{
      let barShow=true
      store.commit('barShow',barShow)
    }
    next()
  }
})
export default router;
