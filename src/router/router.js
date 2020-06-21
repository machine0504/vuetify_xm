/*eslint-disable*/
import Vue from 'vue'
import Router from 'vue-router'
import store from '../store/index'
import RouterCtt from './router-ctt'
import RouterWxt from './router-wxt'
import loginRouter from './login_router'
import indexRouter from './index_router'
import regisRouter from './register_router'
import userRouter from './user_router'
import BitApi from '@/apis/api-wxt.js'
import RouterHzj from './router-hzj'

Vue.use(Router)
// const routerList=[];
// function importAll(r){
//   r.keys().forEach(
//     (key)=>routerList.push(r(key).default)
//   )
// }
// importAll(require.context('../router',true,/\_router\.js/))
// console.log('....',...routerList)
let router = new Router({
  routes: [
	{
	  path: '/',
	  redirect:'/login'
  },
	...RouterCtt,
	...RouterWxt,
  ...loginRouter,
  ...indexRouter,
  ...regisRouter,
  ...userRouter,
  ...RouterHzj,
  ]
});

const storage = window.localStorage || localStorage;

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
		//获取个人信息放入vuex
		if(store.getters['userInfo/get'].token!=storage.getItem('isToken')||!store.getters['userInfo/get']){
			BitApi.getGrInfo().then(res=>{
				store.commit('userInfo/set',{
					token:storage.getItem('isToken'),
					grqch: res.userinfo.grqch,
					zjhm: res.userinfo.zjhm,
					lxdh: res.userinfo.lxdh,
				});
			})
		}
      next()
    } else {
      next('/login')
    }
  }else {
    if(to.path==='/login'||to.path==='/register' || to.path==='/forgetPassworld'||to.path==='/user'||to.path==='/unitregister'){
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
