//公共的方法 挂载VUE $bit
import Router from '@/router/router.js';
import Vue from 'vue'
import BitPlugin from '@/common/bitPlugin.js';
const session = window.sessionStorage || sessionStorage;
const storage = window.localStorage || localStorage;


//PC还是移动端
let userAgentInfo = navigator.userAgent;
let Agents = ["Android", "iPhone", "SymbianOS", "Windows Phone", "iPad", "iPod"];
let flag = true;
for (let v = 0; v < Agents.length; v++) {
	if (userAgentInfo.indexOf(Agents[v]) > 0) {
		flag = false;
		break;
	}
}

const deviceType = flag ? "PC" : "Mobile";

//返回证件图片url
const returnImgUrl = (img) => {
	let url = img.zjlj;
	if (url) {
		if (url.indexOf('http') == 0) {
			return url;
		} else {
			console.log(window.baseConfig.baseUrl + '/file/download?id=' + img.wjxh)
			return window.baseConfig.baseUrl + '/file/download?id=' + img.wjxh;
		}
	} else {
		return url;
	}
}

//随机uuid
const uuid = () => {
	function ran() {
		return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
	}
	return (((new Date().getTime()).toString(36).substring(1)) + ran() + ran());
}

//路由封装 针对传参比较大需要使用session 路由为path 非name push replace
const retrunRouterParamId = (param) => {
	let paramUuid = uuid();
	let paramIdStr = `paramId_${paramUuid}`;
	session.setItem(paramIdStr, JSON.stringify(param));
	return {
		paramId: encodeURIComponent(paramIdStr)
	}
}

const router = {
	push: (path, data, session) => {
		if (data == void 0) {
			Router.push({
				path: path
			})
		} else {
			if (session === true) {
				Router.push({
					path: path,
					query: retrunRouterParamId(data)
				})
			} else {
				Router.push({
					path: path,
					query: data
				})
			}
		}
	},
	//获取路由传参的实际对象
	get: (_this) => {
		let strTemp = session.getItem(_this.$route.query.paramId)
		let paramObj = JSON.parse(strTemp);
		return paramObj;
	},
	replace: (path, data, session) => {
		if (data == void 0) {
			Router.replace({
				path: path
			})
		} else {
			if (session === true) {
				Router.replace({
					path: path,
					query: retrunRouterParamId(data)
				})
			} else {
				Router.replace({
					path: path,
					query: data
				})
			}
		}
	},
	back: (num) => {
		if (num == void 0) {
			num = -1
		}
		if (window.history.length > 1) {
			Router.back(num);
		} else {
			window.close()
		}
	}
}

//字符截取
const subStr = (str) => {
	let returnStr;
	if (typeof str == 'string') {
		returnStr = (str + '').split(' ')[0];
	} else {
		returnStr = '';
	}
	return returnStr;
}

//交易list状态返回 1已登申请 2 已登共有 3将登
const listStatus = (list) => {
	let returnData = {
		str: '未知1',
		sta: 99
	};
	if (list.bzmc == '申请') {
		//申请步骤
		if (+list.zt == 1) {
			returnData = {
				str: '完成',
				sta: 100
			};
		} else if (+list.zt == -1) {
			returnData = {
				str: '终止',
				sta: 97
			};
		} else if (+list.zt == 0) {
			if (list.login_sfyd == '已登') {
				//已登
				if (list.sfsqr == '是') {
					if (+list.brsfty == 0) {
						returnData = {
							str: '待本人确认',
							sta: 10
						};
					} else if (+list.brsfty == 1) {
						if (+list.yd_qlrsfty == -1) {
							returnData = {
								str: '其他权利人已拒绝',
								sta: 11
							};
						}
						if (+list.yd_qlrsfty == 0) {
							returnData = {
								str: '待其他权利人确认',
								sta: 12
							};
						}
						if (+list.yd_qlrsfty == 1) {
							if (list.grqch == '' || !list.grqch) {
								returnData = {
									str: '待分享二维码给买受人',
									sta: 13
								};
							} else {
								if (+list.jd_qlrsfty == -1) {
									returnData = {
										str: '买受人已拒绝',
										sta: 14
									};
								}
								if (+list.jd_qlrsfty == 0) {
									returnData = {
										str: '待买受人确认',
										sta: 15
									};
								}
								if (+list.jd_qlrsfty == 1) {
									returnData = {
										str: '待提交登记交易管理部门审核',
										sta: 16
									};
								}
							}
						}
					}
				} else if (list.sfsqr == '否') {
					if (+list.brsfty == -1) {
						returnData = {
							str: '本人已拒绝',
							sta: 20
						};
					}
					if (+list.brsfty == 0) {
						returnData = {
							str: '待本人确认',
							sta: 21
						};
					}
					if (+list.brsfty == 1) {
						if (+list.yd_qlrsfty == -1) {
							returnData = {
								str: '其他权利人已拒绝',
								sta: 22
							};
						}
						if (+list.yd_qlrsfty == 0) {
							returnData = {
								str: '待其他权利人确认',
								sta: 23
							};
						}
						if (+list.yd_qlrsfty == 1) {
							if (list.grqch == '' || !list.grqch) {
								returnData = {
									str: '待发起人分享二维码给买受人',
									sta: 24
								};
							} else {
								if (+list.jd_qlrsfty == -1) {
									returnData = {
										str: '买受人已拒绝',
										sta: 25
									};
								}
								if (+list.jd_qlrsfty == 0) {
									returnData = {
										str: '待买受人确认',
										sta: 26
									};
								}
								if (+list.jd_qlrsfty == 1) {
									returnData = {
										str: '待发起人提交审核',
										sta: 27
									};
								}
							}
						}
					}
				} else {
					returnData = {
						str: '未知4',
						sta: 99
					};
				}
			} else if (list.login_sfyd == '将登') {
				//将登
				if (+list.brsfty == -1) {
					returnData = {
						str: '本人已拒绝',
						sta: 30
					};
				}
				if (+list.brsfty == 0) {
					returnData = {
						str: '待本人确认',
						sta: 31
					};
				}
				if (+list.brsfty == 1) {
					if (+list.jd_qlrsfty == -1) {
						returnData = {
							str: '其他权利人已拒绝',
							sta: 32
						};
					}
					if (+list.jd_qlrsfty == 0) {
						returnData = {
							str: '待其他权利人确认',
							sta: 33
						};
					}
					if (+list.jd_qlrsfty == 1) {
						returnData = {
							str: '待发起人提交审核',
							sta: 34
						};
					}
				}
			} else {
				//暂无中介状态
				returnData = {
					str: '未知3',
					sta: 99
				};
			}
		} else {
			returnData = {
				str: '未知2',
				sta: 99
			};
		}
	} else {
		//申请之后
		returnData = {
			str: list.bzmc,
			sta: 98
		}
	}
	return returnData
}

//页面 定位 报错输入框
const scrollToErr = (selector) => {
	if (selector == void 0) {
		selector = '.bit-input-com.error--text'
	}
	document.activeElement.blur();
	setTimeout(() => {
		let el = document.querySelector(selector);
		let h = window.screen.availHeight;
		let scrollTop1 = el.parentElement.parentElement.parentElement.parentElement.parentElement.offsetTop;
		let scrollTop2 = el.parentElement.parentElement.offsetTop;
		window.scrollTo(0, scrollTop1 + scrollTop2 - Math.ceil(h / 5));
	}, 0);
}

//object 返回url拼接
const transformObjToUrl = (parmObj)=>{
	let obj = JSON.parse(JSON.stringify(parmObj));
	let returnUrlStr = '';
	let objKeys =  Object.keys(obj);
	if(objKeys.length>0){
		objKeys.forEach((val,index)=>{
			returnUrlStr += (index==0?'?':'&')+val+'='+obj[val];
		})
	}
	return returnUrlStr;
}

//7 大块
const modulesData = async (data) => {
	let returnModulesData = {};
	returnModulesData.hd = data.hd?data.hd:{};
	returnModulesData.jd_gr = data.jd_gr?data.jd_gr:[];
	returnModulesData.yd_gr = data.yd_gr?data.yd_gr:[];
	returnModulesData.jd_f = data.jd_f?data.jd_f:{};
	returnModulesData.yd_f = data.yd_f?data.yd_f:{};
	returnModulesData.jd_ql = {};
	returnModulesData.jd_ql.syq = (data.jd_ql&&data.jd_ql.syq)?data.jd_ql.syq:{};
	returnModulesData.jd_ql.dyq = (data.jd_ql&&data.jd_ql.dyq)?data.jd_ql.dyq:{};
	returnModulesData.jd_ql.yyq = (data.jd_ql&&data.jd_ql.yyq)?data.jd_ql.yyq:{};
	returnModulesData.jd_ql.xzq = (data.jd_ql&&data.jd_ql.xzq)?data.jd_ql.xzq:{};
	returnModulesData.yd_ql = {};
	returnModulesData.yd_ql.syq = (data.yd_ql&&data.yd_ql.syq)?data.yd_ql.syq:{};
	returnModulesData.yd_ql.dyq = (data.yd_ql&&data.yd_ql.dyq)?data.yd_ql.dyq:{};
	returnModulesData.yd_ql.yyq = (data.yd_ql&&data.yd_ql.yyq)?data.yd_ql.yyq:{};
	returnModulesData.yd_ql.xzq = (data.yd_ql&&data.yd_ql.xzq)?data.yd_ql.xzq:{};
	return returnModulesData;
}


//调用原生方法
const plugins = {...BitPlugin};


export default {
	session,
	storage,
	deviceType,
	returnImgUrl,
	uuid,
	router,
	subStr,
	listStatus,
	scrollToErr,
	transformObjToUrl,
	modulesData,
	plugins
}
