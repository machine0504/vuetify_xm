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
import wfq from './chart_wfq.js';
import baseconf from '@/common/baseurl.js';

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
	routes: [{
			path: '/',
			redirect: '/login'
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
router.beforeEach(async (to, from, next) => {
	await Vue.prototype.$loading.hide();
	if(baseconf.baseconf.login=='wanshitong'){
		//皖事通登录
		if(to.path=='/index'||to.path=='/tlsPcLogin'){
			if(to.path=='/index'){
				store.commit('appBar/set', {
					logoType: 1,
					title:'I I 平台'
				});
				store.commit('barShow', true);
			}else{
				store.commit('barShow', false);
			}
			
			next();
		}else{
			if(localStorage['wstToken']&&localStorage['isLogin']){
				store.commit('appBar/set', {
					logoType: 2,
					title: to.meta.title ? to.meta.title : 'I I 平台'
				})
				if(to.path == '/login' || to.path == '/register' || to.path == '/forgetPassworld' || to.path == '/user' || to.path == '/unitregister' || to.path == '/registerFace' || to.path == '/checking'){
					store.commit('barShow', false);
				}else{
					store.commit('barShow', true);
				}
				if(to.path=='/login'||to.path=='/register'){
					next('/index');
				}else{
					next();
				}
			}else{
				next('/tlsPcLogin');
			}
		}
	}else if(baseconf.baseconf.login=='amazon'){
		if(to.path=='/index'||to.path == '/login' || to.path == '/register' || to.path == '/forgetPassworld' || to.path == '/user' || to.path == '/registerFace' || to.path == '/checking'||to.path=='/agreement'||to.path=='/unitregister'){
			if(to.path=='/index'){
				store.commit('appBar/set', {
					logoType: 1,
					title:'I I 平台'
				});
				store.commit('barShow', true);
			}else{
				store.commit('barShow', false);
			}
			next();
		}else{
			if(localStorage['isLogin']){
				store.commit('appBar/set', {
					logoType: 2,
					title: to.meta.title ? to.meta.title : 'I I 平台'
				})
				next();
			}else{
				//邀请成员未登录传参
				if(to.path=='/user/joinunit'){
					next()
				}else{
					console.log(`/login?_topath=${encodeURIComponent(to.fullPath)}`)
					next(`/login?_topath=${encodeURIComponent(to.fullPath)}`);
				}
			}
			store.commit('barShow', true);
		}
	}else{
		alert('配置文件出错!');
	}
	
})
export default router;
