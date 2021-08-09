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
import extDevice from './ext-device-demo'
import stats from './router-stats'
import advice from './advice'
import halfdayNews from './halfdayNews'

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
		...thirdLogin,
        ...extDevice,
		...stats,
		...advice,
		...halfdayNews
	]
});

const storage = window.localStorage || localStorage;

//字典版本 格式 '日期-版本';
const zdVersion = '20210728-001';
//行政区划版本 格式 '日期-版本';
const xzqhVersion = '20210728-001';
const storageZdVersion  = storage.getItem('zdVersion')?storage.getItem('zdVersion'):'';
const storageXzqhVersion  = storage.getItem('xzqhVersion')?storage.getItem('xzqhVersion'):'';

//路由拦截 跳转之前
router.beforeEach(async (to, from, next)=>{
	//字典获取
	if(!storage.getItem('tempSelectList')||storageZdVersion!=zdVersion){
		await Vue.prototype.$http.get('/dictionary/all', { errorHandle:false}).then(async res => {
			let tempSelectList = {};
			for (let dicObj of res) {
				if (tempSelectList[dicObj.dictype]) {
					tempSelectList[dicObj.dictype].push(dicObj);
				} else {
					tempSelectList[dicObj.dictype] = [];
					tempSelectList[dicObj.dictype].push(dicObj);
				}
			}
			Vue.prototype.$bit.storage.setItem('tempSelectList', JSON.stringify(tempSelectList));
			Vue.prototype.$bit.storage.setItem('zdVersion', zdVersion);
			//将数据字典挂载到vue上
			Vue.prototype.$selectList = tempSelectList;
			console.log('字典获取')
		})
	}
	//标准字段值
	// await Vue.prototype.$http.get('/dictionary/bzzdzAll', { bitload: false ,errorHandle:false}).then(async res => {
	// 	let bzzdzObj = {};
	// 	res.forEach(val=>{
	// 		if(bzzdzObj[val.zdlb]){
	// 			bzzdzObj[val.zdlb].push(val);
	// 		}else{
	// 			bzzdzObj[val.zdlb] = [];
	// 			bzzdzObj[val.zdlb].push(val);
	// 		}
	// 	})
	// 	//将标准字段值挂载到VUE上
	// 	console.log('标准字段值',bzzdzObj)
	// })
	
	//行政区划
	if((!storage.getItem('allXZQH')||storageXzqhVersion!=xzqhVersion)&&storage.getItem('isToken')&&storage.getItem('isLogin')){
		await Vue.prototype.$http.post('/queryBusinesszy/getAllXzqh', {}, { bitload: false }).then(async res => {
			let provinceData = [];
			//重庆特殊处理
		    let chongqing = []
			let chongqingobj = {
				dickey: "重庆市",
                dicvalue: 500000,
				shiList:[{
					dickey: "市辖区",
					dicvalue: 500100,
					qxList:[]
					},
					{
					dickey: "区县",
					dicvalue: 500200,
					qxList:[]
					},
			    ],
			}
			res.forEach(val => {
			    if((val.dicvalue + '').substring(0,2)=='50'){
					chongqing.push(val)
				}

				if ((val.dicvalue + '').indexOf('0000') == 2) {
					val.shiList = [];
					provinceData.push(val);
				}
			});
			
			res.forEach(val => {
				if ((val.dicvalue + '').indexOf('00') == 4) {
					for (var i = 0; i < provinceData.length; i++) {
						if (provinceData[i].dicvalue + '' == (val.dicvalue + '').substring(0, 2) + '0000') {
							val.qxList = [];
							provinceData[i].shiList.push(val);
							break;
						}
					}
				}
			});
			res.forEach(val => {
				if ((val.dicvalue + '').indexOf('0000') != 2 && (val.dicvalue + '').indexOf('00') != 4) {
					for (var i = 0; i < provinceData.length; i++) {
						if (provinceData[i].dicvalue + '' == (val.dicvalue + '').substring(0, 2) + '0000') {
							for (var j = 0; j < provinceData[i].shiList.length; j++) {
								if (provinceData[i].shiList[j].dicvalue + '' == (val.dicvalue + '').substring(0, 4) + '00') {
									provinceData[i].shiList[j].qxList.push(val);
									break;
								}
							}
						}
					}
				}
			});	
			
			//重庆添加
			chongqing.forEach(item=>{
				if((item.dicvalue + '').substring(2,4)=='01'){
					chongqingobj.shiList[0].qxList.push(item)
				}else{
					chongqingobj.shiList[1].qxList.push(item)
				}
			})
			provinceData.push(chongqingobj)
			
			Vue.prototype.$bit.storage.setItem('allXZQH', JSON.stringify(provinceData));
			Vue.prototype.$bit.storage.setItem('xzqhVersion', xzqhVersion);
			console.log('行政区划')
		});
	}
	
	//删除自定义事件
	window.removeEventListener('signatureBack',()=>{},false);
	//删除签名UI
	if(document.querySelector('.bit-signature')&&document.querySelector('.bit-signature').remove){
		document.querySelector('.bit-signature').remove();
	}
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
	if(to.query.tlxx_previewImg||to.path.indexOf('/third-login') !=-1  ||to.path == '/login'||to.path == '/govlogintuser'||to.path.indexOf( '/govlogintext')!=-1 ||to.path == '/govlogin'|| to.path == '/register' || to.path == '/goPayOffline' || to.path == '/forgetPassworld' || to.path == '/user' || to.path == '/unitregister'|| to.path == '/unitfr' || to.path == '/registerFace' || to.path == '/checking' || to.path == '/bjsInite' || to.path == '/bjsLogin'){
		await store.commit('barShow', false);
	
	}else{
		await store.commit('barShow', true);
		
	}
	

	//已登录 放行  未登录 跳往登录 合同路由有nologin 放行
	if(to.query.tlxx_previewImg){
		console.log('铜陵一体机查看合同,放行')
		next();
	}else if(to.path == '/govlogin'){
        next();
	}else if(to.path.indexOf('/govlogintext')!=-1||to.path.indexOf('/govlogintuser')!=-1){
        next();
	}
	else if(storage.getItem('isToken')&&storage.getItem('isLogin')){
		if(to.fullPath&&to.fullPath.indexOf('%2F')==1){
			let fullPath = to.fullPath;
			fullPath = fullPath.replace('/','');
			next(`${decodeURIComponent(fullPath)}`)
		}else{
			next();
		}
	}else{
		if(to.path=='/user/joinunit'){
			next();
		}else{
			await store.commit('barShow', false);
			if(to.path.indexOf('/third-login') !=-1||to.path=='/login'|| to.path == '/register' || to.path == '/forgetPassworld' || to.path == '/agreement' || to.path == '/registerFace' || to.path == '/checking' || to.path == '/goPayOffline' || to.path == '/goThreePage' || to.path == '/scanAdvance'|| to.path == '/ctt/ht/prehtview' || to.path == '/bjsInite' || to.path == '/bjsLogin'||to.path=='/xxuploads'||to.path=='/websocket'||to.path=='/cardOCR'||to.path=='/pdf-view'){
				next();
			}else{
				if(storage.getItem('_fromLogin')){
					next(storage.getItem('_fromLogin'))
				}else{
					next('/login');
				}
			}
		}
	}

})

export default router;
