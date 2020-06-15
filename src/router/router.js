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
	  redirect:'/login'
	},
    {
      path: '/index',
      name: 'index',
      component: () => import('../pages/home/home'),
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
      path:'/forgetPassworld',
      name:'forgetPassworld',
      component:()=>import('../pages/login/forgetPassworld')
    },
    //个人中心
    {
      path:'/user/resetpassword',
      name:'resetpassword',
      component:()=>import('../pages/user/password/resetpassword')
    },
    {
      path:'/user/resetmobile',
      name:'resetmobile',
      component:()=>import('../pages/user/mobile/resetmobile')
    },
    {
      path:'/user/resetmobile/idcard',
      name:'resetmobile',
      component:()=>import('../pages/user/mobile/idcard')
    },
    {
      path:'/user/resetmobile/mobile',
      name:'resetmobile',
      component:()=>import('../pages/user/mobile/mobile')
    },
    {
      path:'/user/logout',
      name:'logout',
      component:()=>import('../pages/user/logout/logout')
    },
    {
      path:'/user/userinfo',
      name:'userinfo',
      component:()=>import('../pages/user/userinfo/index')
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
        document.title = '云TT'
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
    if(to.path==='/login'||to.path==='/register' || to.path==='/forgetPassworld'){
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
