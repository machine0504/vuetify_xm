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
    //ctt 路由处理
 //    if(to.path.indexOf('/ctt') === 0){
 //        console.log(to.path)
 //        if('cttBar' in to.meta && !to.meta.cttBar){
 //            store.commit('CTTBar/setBar',false)
 //            store.commit('barShow',true)
 //        }else{
 //            store.commit('CTTBar/setBar',true)
 //            store.commit('barShow',false)
 //        }
 //        store.commit('CTTBar/setTitle',to.meta.title)
 //        document.title = '云TT'
 //        next()
 //        return
 //    }
	
	if(to.path=='/index'||to.path=='/ctt'){
		store.commit('appBar/set',{
			logoType:1,
			title:to.path=='/ctt'?'云TT':'一体化平台'
		})
	}else{
		store.commit('appBar/set',{
			logoType:2,
			title:to.meta.title?to.meta.title:(baseconf.baseconf.sysid == "ctt"?'云TT':'一体化平台')
		})
	}
	
  if (to.meta.auth) {
    if (Boolean(localStorage['isLogin'])) {
      next()
    } else {
      next(`/login?_topath=${encodeURIComponent(to.fullPath)}`)
    }
  }else {
    if(to.path==='/login'||to.path==='/register' || to.path==='/forgetPassworld'||to.path==='/user'||to.path==='/unitregister'||to.path==='/registerFace'||to.path==='/checking'){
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
