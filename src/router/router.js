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
import baseconf from '@/common/baseurl.js';
import wfq from './chart_wfq.js';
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
  ...wfq
  ]
});

const storage = window.localStorage || localStorage;

//路由拦截
router.beforeEach((to, from, next) => {
	
	if(to.path=='/index'||to.path=='/login'){
		next()
	}else{
		if (Boolean(localStorage['isLogin'])&&Boolean(localStorage['_userinfo'])) {
			if(to.path==='/login'||to.path==='/register' || to.path==='/forgetPassworld'||to.path==='/user'||to.path==='/unitregister'||to.path==='/registerFace'||to.path==='/checking'){
			  let barShow=false
			  store.commit('barShow',barShow)
			}else{
			  let barShow=true
			  store.commit('barShow',barShow)
			}
			next()
		} else {
		  //next(`/login?_topath=${encodeURIComponent(to.fullPath)}`)
		  next('/index')
		}
	}
})
export default router;
