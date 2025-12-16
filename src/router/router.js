/*eslint-disable*/
import Vue from 'vue'
import Router from 'vue-router'
import store from '../store/index'
import RouterCtt from './router-ctt'
import RouterXiAn from './xian'
import RouterWxt from './router-wxt'
import loginRouter from './login_router'
import indexRouter from './index_router'
import regisRouter from './register_router'
import userRouter from './user_router'
import BitApi from '@/apis/api-wxt.js'
import RouterHzj from './router-hzj'
import wfq from './chart_wfq.js';
import qt from './chart_qt.js';
import thirdLogin from './third-login.js';
import extDevice from './ext-device-demo'
import stats from './router-stats'
import advice from './advice'
import halfdayNews from './halfdayNews'
// import hz_router from './hz_router'
import setPageTitle from '@/common/setpagetitle.js'
import { http_noLoadingAndErrorMsg } from '../common/http';
Vue.use(Router)
let router = new Router({
	routes: [{
		path: '/',
		redirect: '/index'
	},
	...RouterCtt,
	...RouterXiAn,
	...RouterWxt,
	...loginRouter,
	...indexRouter,
	...regisRouter,
	...userRouter,
	...RouterHzj,
	...wfq,
	...qt,
	...thirdLogin,
	...extDevice,
	...stats,
	...advice,
	...halfdayNews,
	]
});

const storage = window.localStorage || localStorage;

//字典版本 格式 '日期-版本';
const zdVersion = '20230122-001';
//行政区划版本 格式 '日期-版本';
const xzqhVersion = '20230122-001';

//路由拦截 跳转之前
router.beforeEach(async (to, from, next) => {
	console.log(to)
	document.title = setPageTitle()
	//2022-8-18 延安单点登录跳转页面错误的问题他们没法解决，判断地址栏是否有client_id，有就跳转到third-login-yanan-mobile
	if (window.baseConfig.versionType.indexOf('延安') != -1) {
		if (window.location.href.indexOf('client_id=0Y3IGGSKREHT2D') != -1 && window.location.href.indexOf('/ii/?') != -1) {
			let code = window.location.href.split('code=')[1].split('&')[0];
			window.location.assign(window.location.href.split('/ii/')[0] + '/ii/#/third-login-yanan-mobile' + '?code=' + code);
		} else {
			if (window.location.href.indexOf('code') != -1) {
				let code = window.location.href.split('code=')[1].split('&')[0];
				window.location.assign(window.location.href.split('/ii/')[0] + '/ii/#/third-login-yanan-mobile' + '?code=' + code);
			}
		}
	}
	//2022-11-09 宝鸡单点登录跳转页面错误的问题他们没法解决，判断地址栏是否有client_id，有就跳转到third-login-bj-pc
	if (window.location.href.indexOf('client_id=UA1LWC5LUDNPEV') != -1 && window.location.href.indexOf('/ii/?') != -1 && window.baseConfig.versionType.indexOf('宝鸡') != -1) {
		let code = window.location.href.split('code=')[1].split('&')[0];
		window.location.assign(window.location.href.split('/ii/')[0] + '/ii/#/third-login-bj-pc' + '?code=' + code);
	}
	let storageZdVersion = storage.getItem('zdVersion') ? storage.getItem('zdVersion') : '';
	let storageXzqhVersion = storage.getItem('xzqhVersion') ? storage.getItem('xzqhVersion') : '';
	// //2022-6-16 渝快办单点登录一体化
	// if (window.baseConfig.versionType.indexOf('重庆') != -1 && to.path.indexOf('index') != -1&&to.fullPath.indexOf('accessLink')!=-1) {
	// 	console.log('asf12131asfasf')
	// 	next()
	// }
	//sm2 公钥获取 只有重庆
	if (!sessionStorage.getItem('sm2Pubkey') && window.baseConfig.versionType.indexOf('重庆') != -1) {
		await Vue.prototype.$http.post('/sys/login/getSm2PublicKey', {}, { errorHandle: false }).then(async res => {
			Vue.prototype.$bit.session.setItem('sm2Pubkey', res);
		})
	}
	//字典获取
	console.log('字典获取：', storageZdVersion != zdVersion);
	if (storageZdVersion != zdVersion) {
		let tempSelectList = {};
		if (window.baseConfig.versionType.indexOf('重庆') != -1 || window.baseConfig.versionType.indexOf('铜陵') != -1) {
			http_noLoadingAndErrorMsg.get('/dictionary/all', { errorHandle: false }).then(res => {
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
				storageZdVersion = zdVersion;
				//将数据字典挂载到vue上
				Vue.prototype.$selectList = tempSelectList;
				console.log('字典获取')
			})
		} else {
			await Vue.prototype.$http.get('/dictionary/all', { errorHandle: false }).then(res => {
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
				storageZdVersion = zdVersion;
				//将数据字典挂载到vue上
				Vue.prototype.$selectList = tempSelectList;
				console.log('字典获取')
			})
		}



	}
	//标准字段值
	// await Vue.prototype.$http.get('/dictionary/bzzdzAll', { bitload: false ,errorHandle:false}).then(async res => {
	// 	// let bzzdzObj = {};
	// 	// res.forEach(val=>{
	// 	// 	if(bzzdzObj[val.zdlb]){
	// 	// 		bzzdzObj[val.zdlb].push(val);
	// 	// 	}else{
	// 	// 		bzzdzObj[val.zdlb] = [];
	// 	// 		bzzdzObj[val.zdlb].push(val);
	// 	// 	}
	// 	// })
	// 	// //将标准字段值挂载到VUE上
	// 	// console.log('标准字段值',bzzdzObj)
	// 	console.log(542,res)
	// })

	//行政区划
	console.log('行政区划：', storageXzqhVersion != xzqhVersion);
	if (storageXzqhVersion != xzqhVersion) {
		if (window.baseConfig.versionType.indexOf('重庆') != -1 || window.baseConfig.versionType.indexOf('铜陵') != -1) {
			http_noLoadingAndErrorMsg.post('/queryBusinesszy/getAllXzqh', {}, { bitload: false }).then(resxz => {
				//重庆特殊处理
				let sheng = []
				let shi = []
				let qxList = []
				resxz.forEach(val => {
					if ((val.dicvalue + '').indexOf('0000') > 0) {
						val.shiList = [];
						sheng.push(val);
					} else if ((val.dicvalue + '').substring(4, 6) != '00') {
						qxList.push(val)
					} else {
						val.qxList = []
						shi.push(val)
					}
					if ((val.dicvalue + '') == '500000') {
						shi.push({
							dickey: "重庆市",
							dicvalue: 500000,
							qxList: []
						})
					}
				});

				qxList.forEach(item => {
					for (let i = 0; i < shi.length; i++) {
						if ((item.dicvalue + '').substring(0, 4) == (shi[i].dicvalue + '').substring(0, 4)) {
							shi[i].qxList.push(item)
							break;
						}
						if ((item.dicvalue + '').substring(0, 2) == '50') {
							if ((item.dicvalue + '').substring(0, 3) == (shi[i].dicvalue + '').substring(0, 3)) {
								shi[i].qxList.push(item)
								break;
							}
						}
					}
				})
				shi.forEach(item => {
					for (let i = 0; i < sheng.length; i++) {
						if ((item.dicvalue + '').substring(0, 2) == (sheng[i].dicvalue + '').substring(0, 2)) {
							sheng[i].shiList.push(item)
							break;
						}
					}
				})

				Vue.prototype.$bit.storage.setItem('allXZQH', JSON.stringify(sheng));
				Vue.prototype.$bit.storage.setItem('xzqhVersion', xzqhVersion);
			})
		} else {
			await Vue.prototype.$http.post('/queryBusinesszy/getAllXzqh', {}, { bitload: false }).then(resxz => {
				//重庆特殊处理
				let sheng = []
				let shi = []
				let qxList = []
				resxz.forEach(val => {
					if ((val.dicvalue + '').indexOf('0000') > 0) {
						val.shiList = [];
						sheng.push(val);
					} else if ((val.dicvalue + '').substring(4, 6) != '00') {
						qxList.push(val)
					} else {
						val.qxList = []
						shi.push(val)
					}
					if ((val.dicvalue + '') == '500000') {
						shi.push({
							dickey: "重庆市",
							dicvalue: 500000,
							qxList: []
						})
					}
				});

				qxList.forEach(item => {
					for (let i = 0; i < shi.length; i++) {
						if ((item.dicvalue + '').substring(0, 4) == (shi[i].dicvalue + '').substring(0, 4)) {
							shi[i].qxList.push(item)
							break;
						}
						if ((item.dicvalue + '').substring(0, 2) == '50') {
							if ((item.dicvalue + '').substring(0, 3) == (shi[i].dicvalue + '').substring(0, 3)) {
								shi[i].qxList.push(item)
								break;
							}
						}
					}
				})
				shi.forEach(item => {
					for (let i = 0; i < sheng.length; i++) {
						if ((item.dicvalue + '').substring(0, 2) == (sheng[i].dicvalue + '').substring(0, 2)) {
							sheng[i].shiList.push(item)
							break;
						}
					}
				})

				Vue.prototype.$bit.storage.setItem('allXZQH', JSON.stringify(sheng));
				Vue.prototype.$bit.storage.setItem('xzqhVersion', xzqhVersion);
			})
		}



	}

	//删除自定义事件
	window.removeEventListener('signatureBack', () => { }, false);
	//删除签名UI
	if (document.querySelector('.bit-signature') && document.querySelector('.bit-signature').remove) {
		document.querySelector('.bit-signature').remove();
	}
	//关闭弹窗
	if (document.querySelector('.bit-popPanel') && document.querySelector('.bit-popPanel').remove) {
		document.querySelector('.bit-popPanel').remove();
	}
	if (document.querySelector('.bit-inputDialog') && document.querySelector('.bit-inputDialog').remove) {
		document.querySelector('.bit-inputDialog').remove();
	}
	//重庆添加新的办件查询
	if (to.path.indexOf('/list_history') == 0) {
		let grInfo = JSON.parse(storage.getItem('_userinfo'))
		if (window.baseConfig.versionType.indexOf('重庆') != -1) {
			if (grInfo.dwinfo.dwlb == '有房家庭' || grInfo.dwinfo.dwlb == '经纪企业') {
				next('/new_list_history')
			} else {
				next()
			}
		} else {
			next()
		}
	}
	//index 一级页面 其他二级
	if (to.path.indexOf('/index') == 0) {
		//2022-7-29 回到首页删除存储的查询条件
		localStorage.removeItem('searchObj')
		await store.commit('appBar/set', {
			logoType: 1,
			title: 'I I 平台'
		});
		await store.commit('barShow', true);
		if (window.baseConfig.versionType.indexOf('汉中') != -1) {
			next('/hzindex');
		}


	} else {
		await store.commit('appBar/set', {
			logoType: 2,
			title: to.meta.title ? to.meta.title : 'I I 平台'
		});
		await store.commit('barShow', true);
	}

	//拦截 ermuuid
	if (to.fullPath.indexOf('ermuuid') != -1) {
		Vue.prototype.$bit.session.setItem('ermuuid', to.fullPath.split('ermuuid=')[1]);
	}


	//这些路由 不显示 appBar  其他显示
	if (to.query.tlxx_previewImg || to.path.indexOf('/reportforms') != -1 || to.path.indexOf('/paySuccess') != -1 || to.path.indexOf('/qianziiframe') != -1 || to.path.indexOf('/third-login') != -1 || to.path == '/login' || to.path == '/govlogintuser' || to.path.indexOf('/govlogintext') != -1 || to.path == '/govlogin' || to.path == '/register' || to.path == '/goPayOffline' || to.path == '/forgetPassworld' || to.path == '/user' || to.path == '/unitregister' || to.path == '/unitfr' || to.path == '/checking' || to.path == '/facelogin' || to.path == '/bjsInite' || to.path == '/bjsLogin' || to.path == '/service_platform' || to.path == '/notice' || to.path == '/noticeList' || to.path == '/tableList' || to.path == '/ownershipSearchVerify' || to.path == '/ai_chat'|| to.path == '/cedu_weidu') {
		await store.commit('barShow', false);

	} else {
		await store.commit('barShow', true);

	}
	let quanxian = true
	try {
		if (storage.getItem('isToken') && storage.getItem('isToken')) {
			let path = ''
			let ywxh = ''
			if (to.path.substring(0, 1) == '/') {
				path = to.path.substring(1, to.path.length)
			} else {
				path = to.path
			}
			if (to.query.ywxh) {
				ywxh = to.query.ywxh
				//针对分享类页面
			} else if (to.query.share) {
				let urlObj = decodeURIComponent(to.query.share)
				let urlOb_q = urlObj.split('ywxh=')[1]
				let urlObj_h = urlOb_q.split('&')[0]
				ywxh = urlObj_h
			}
			quanxian = await http_noLoadingAndErrorMsg.post('/qx/canUsePage', { hddyymxh: path, ywxh: ywxh }, { bitload: false });
		}
	} catch (e) {
		console.log(e)
		quanxian = true
	}
	if (to.path.indexOf('/list_history') == -1) {
		Vue.prototype.$loading.hide();
	}

	if (quanxian && quanxian.data == false) {
		Vue.prototype.$message.error(quanxian.msg)
	} else if (to.path.indexOf('/list_staff_f') != -1) {
		next(to.fullPath.replace('list_staff_f', 'list_f'));
	} else if (to.path.indexOf('/list_qf') != -1 && to.path.indexOf('/list_qfzjjg_tk') < 0 && (window.baseConfig.versionType.indexOf('盐城') != -1 || window.baseConfig.versionType.indexOf('邢台') != -1 || window.baseConfig.versionType.indexOf('北海') != -1)) {
		next(to.fullPath.replace('list_qf', 'list_f'));
	} else if (to.query.tlxx_previewImg) {
		console.log('铜陵一体机查看合同,放行')
		next();
	} else if (to.path == '/ailogin') {
		next();
	} else if (to.path == '/dfqgovlogin') {
		next();
	} else if (to.path == '/govlogin' || to.path == '/queryCqHouse' || to.path == '/third_login_cq_pc') {
		next();
	} else if (to.path.indexOf('/govlogintext') != -1 || to.path.indexOf('/govlogintuser') != -1) {
		next();
	} else if (storage.getItem('isToken') && storage.getItem('isLogin')) {
		if (to.fullPath && to.fullPath.indexOf('%2F') == 1) {
			let fullPath = to.fullPath;
			fullPath = fullPath.replace('/', '');
			next(`${decodeURIComponent(fullPath)}`)
		} else {
			next();
		}
	} else {
		if (to.path == '/user/joinunit') {
			next();
		} else {
			await store.commit('barShow', false);
			if (to.path.indexOf('/third-login') != -1 || to.path == '/tl_yzm_login' || to.path == '/tl_login' || to.path == '/aitt_login' || to.path == '/ad_login' || to.path == '/login' || to.path == '/register' || to.path == '/forgetPassworld' || to.path == '/agreement' || to.path == '/checking' || to.path == '/facelogin' || to.path == '/goPayOffline' || to.path == '/goThreePage' || to.path == '/scanAdvance' || to.path == '/ctt/ht/prehtview' || to.path == '/bjsInite' || to.path == '/bjsLogin' || to.path == '/xxuploads' || to.path == '/websocket' || to.path == '/cardOCR' || to.path == '/websocket/pdfview' || to.path == '/pdf-view' || to.path == '/tlys' || to.path == '/service_platform' || to.path == '/notice' || to.path == '/noticeList' || to.path == '/tableList' || to.path == '/qc_face' || to.path == '/wx/result' || to.path == '/apitest' || to.path == '/view_xm' || to.path == '/view_lpb' || to.path == '/ownershipSearchVerify') {
				next();
			} else {
				if (storage.getItem('_fromLogin')) {
					next(storage.getItem('_fromLogin'))
				} else {
					next('/login');
				}
			}
		}
	}
})

export default router;
