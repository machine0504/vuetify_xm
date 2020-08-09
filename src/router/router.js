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
import thirdLogin from './third-login.js';

Vue.use(Router)
let router = new Router({
	routes: [{
			path: '/',
			redirect: '/index'
		},
		...RouterCtt,
		...RouterWxt,
		...loginRouter,
		...indexRouter,
		...regisRouter,
		...userRouter,
		...RouterHzj,
		...wfq,
		...thirdLogin
	]
});

const storage = window.localStorage || localStorage;

//路由拦截
router.beforeEach(async (to, from, next)=>{
	//index 一级页面 其他二级
	if(to.path.indexOf('/index') ==0){
		await store.commit('appBar/set', {
			logoType: 1,
			title:'I I 平台'
		});
		await store.commit('barShow', true);
	}else{
		await store.commit('appBar/set', {
			logoType: 2,
			title: to.meta.title ? to.meta.title : 'I I 平台'
		});
		await store.commit('barShow', true);
	}
	//这些路由 不显示 appBar  其他显示
	if(to.path.indexOf('/third-login') !=-1  ||to.path == '/login' || to.path == '/register' || to.path == '/forgetPassworld' || to.path == '/user' || to.path == '/unitregister' || to.path == '/registerFace' || to.path == '/checking'){
		await store.commit('barShow', false);
	}else{
		await store.commit('barShow', true);
	}
	//已登录 放行  未登录 跳往登录
	if(storage.getItem('isToken')&&storage.getItem('isLogin')){
		if(window.baseConfig.versionType.indexOf('aws')!=-1||window.baseConfig.versionType.indexOf('bh')!=-1){
			if(to.fullPath&&to.fullPath.indexOf('%2F')==1){
				let fullPath = to.fullPath;
				fullPath = fullPath.replace('/','');
				next(`${decodeURIComponent(fullPath)}`)
			}else{
				next();
			}
			
		}else{
			//第三方登录 禁用路由
			if(to.path == '/login'|| to.path == '/register'){
				next(false);
			}else{
				next();
			}
		}
	}else{
		if(to.path=='/user/joinunit'){
			next();
		}else{
			await store.commit('barShow', false);
			if(window.baseConfig.versionType.indexOf('aws')!=-1||window.baseConfig.versionType.indexOf('bh')!=-1){
				if(to.path=='/login'|| to.path == '/register' || to.path == '/forgetPassworld' || to.path == '/agreement' || to.path == '/registerFace' || to.path == '/checking'){
					next()
				}else{
					next('/login')
				}
			}else{
				if(to.path.indexOf('/third-login')!=-1){
					next()
				}else{
					await Vue.prototype.$confirm('未登录或登录已过期!code_005',[{text:'知道了',onPress:()=>{
						if(storage.getItem('_fromLogin')){
							next(`${storage.getItem('_fromLogin')}`)
						}else{
							next(false)
							
						}
					}}]);
				}
			}
		}
	} 
	
})

export default router;
