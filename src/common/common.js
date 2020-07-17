//公共的方法 挂载VUE $bit
		import Router from '@/router/router.js';
		import Vue from 'vue'
		import baseconf from '@/common/baseurl.js';
		const session = window.sessionStorage || sessionStorage;

		const storage = window.localStorage || localStorage;

		//返回证件图片url
		const returnImgUrl = (img) => {
			let url = img.zjlj;
			if (url) {
				if (url.indexOf('http') == 0) {
					return url;
				} else {
					console.log(baseconf.baseUrl + '/file/download?id=' + img.wjxh)
					return baseconf.baseUrl + '/file/download?id=' + img.wjxh;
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


		//7 大块
		const moduleConfig = (hddy,moduleData)=>{
			let returnModuleData = {};
			let returnShowData = {};
			if(hddy){
				let hdczqllb = hddy.hdczqllb;
				let index = hddy.hdbgdnr.lastIndexOf("-");
				let hdbgdnr = hddy.hdbgdnr.substring(index + 1);
				
				if(hdczqllb=='所有权抵押权'&&hdbgdnr=='转移'){
					////所有权抵押权  转移
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:true,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='所有'&&hdbgdnr=='初始'){
					////所有  初始
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:false,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:false,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:false,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:true,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:true,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:true,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:true,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='所有'&&hdbgdnr=='注销'){
					////所有 注销
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:true,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:true,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:true,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='所有权'&&hdbgdnr=='转移'){
					////所有权 转移
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='所有权'&&hdbgdnr=='更名'){
					////所有权 更名
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='所有权'&&hdbgdnr=='更物'){
					////所有权 更物
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='所有权'&&hdbgdnr=='更内容'){
					////所有权 更内容
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:true,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='所有权'&&hdbgdnr=='注销'){
					////所有权 注销 ******
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:true,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};	
				}else if(hdczqllb=='抵押权'&&hdbgdnr=='转移'){
					////抵押权 转移
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='抵押权'&&hdbgdnr=='更名'){
					////抵押权 更名
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='抵押权'&&hdbgdnr=='更物'){
					////抵押权 更物
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='抵押权'&&hdbgdnr=='更内容'){
					////抵押权 更内容
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:true,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='抵押权'&&hdbgdnr=='注销'){
					////抵押权 注销 ******
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:false,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:true,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:true,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};	
				}else if(hdczqllb=='用益权'&&hdbgdnr=='转移'){
					////用益权 转移
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='用益权'&&hdbgdnr=='更名'){
					////用益权 更名
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='用益权'&&hdbgdnr=='更物'){
					////用益权 更物
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='用益权'&&hdbgdnr=='更内容'){
					////用益权 更内容
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:true,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='用益权'&&hdbgdnr=='注销'){
					////用益权 注销 ******
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:false,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:true,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:true,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};	
				}else if(hdczqllb=='限制权'&&hdbgdnr=='转移'){
					////限制权 转移
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='限制权'&&hdbgdnr=='更名'){
					////限制权 更名
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='限制权'&&hdbgdnr=='更物'){
					////限制权 更物
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='限制权'&&hdbgdnr=='更内容'){
					////限制权 更内容
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.yd_f)?moduleData.yd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.yd_gr)?moduleData.yd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:true,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:false,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:false,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:false,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:true,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:false,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};	
				}else if(hdczqllb=='限制权'&&hdbgdnr=='注销'){
					////限制权 注销 ******
					//活动
					returnShowData.hd = {show:true,name:'活动'};
					returnModuleData.hd = (moduleData&&moduleData.hd)?moduleData.hd:{};
					//已登房
					returnShowData.yd_f = {show:true,name:'已登房'};
					returnModuleData.yd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//已登人
					returnShowData.yd_gr = {show:true,name:'已登人'};
					returnModuleData.yd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//已登权利
					returnShowData.yd_ql = {};
					returnModuleData.yd_ql={};
					//所有权
					returnShowData.yd_ql.syq = {show:false,name:'已登权利(所有权)'};
					returnModuleData.yd_ql.syq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.syq)?moduleData.jd_ql.syq:{};
					//抵押权
					returnShowData.yd_ql.dyq = {show:false,name:'已登权利(抵押权)'};
					returnModuleData.yd_ql.dyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.dyq)?moduleData.jd_ql.dyq:{};
					//用益权
					returnShowData.yd_ql.yyq = {show:false,name:'已登权利(用益权)'};
					returnModuleData.yd_ql.yyq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.yyq)?moduleData.jd_ql.yyq:{};
					//限制权
					returnShowData.yd_ql.xzq = {show:true,name:'已登权利(限制权)'};
					returnModuleData.yd_ql.xzq = (moduleData&&moduleData.jd_ql&&moduleData.jd_ql.xzq)?moduleData.jd_ql.xzq:{};
					
					//将登房
					returnShowData.jd_f = {show:true,name:'将登房'};
					returnModuleData.jd_f = (moduleData&&moduleData.jd_f)?moduleData.jd_f:{};
					//将登人
					returnShowData.jd_gr = {show:true,name:'将登人'};
					returnModuleData.jd_gr = (moduleData&&moduleData.jd_gr)?moduleData.jd_gr:[];
					//将登权利
					returnShowData.jd_ql = {};
					returnModuleData.jd_ql={};
					//所有权
					returnShowData.jd_ql.syq = {show:false,name:'将登权利(所有权)'};
					returnModuleData.jd_ql.syq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.syq)?moduleData.yd_ql.syq:{};
					//抵押权
					returnShowData.jd_ql.dyq = {show:false,name:'将登权利(抵押权)'};
					returnModuleData.jd_ql.dyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.dyq)?moduleData.yd_ql.dyq:{};
					//用益权
					returnShowData.jd_ql.yyq = {show:false,name:'将登权利(用益权)'};
					returnModuleData.jd_ql.yyq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.yyq)?moduleData.yd_ql.yyq:{};
					//限制权
					returnShowData.jd_ql.xzq = {show:true,name:'将登权利(限制权)'};
					returnModuleData.jd_ql.xzq = (moduleData&&moduleData.yd_ql&&moduleData.yd_ql.xzq)?moduleData.yd_ql.xzq:{};	
				}
				
				
				return {returnShowData,returnModuleData};
			}else{
				return {returnShowData,returnModuleData};
			}
			
		}
		

		//调用原生方法
		const plugins = {
			//人脸识别 
			bitKyc:async(kycObj)=>{
				if(baseconf.baseconf.login=='amazon'){
					let kycobj = {
						url: baseconf.baseUrl,
						...kycObj
					}
					return new Promise((resolve, reject) => {
						let bitkyc = window.bitKycFn;
						if (bitkyc) {
							bitkyc(kycobj, function(res) {
								resolve(JSON.parse(res))
							}, function(err) {
								reject(err)
							})
						} else {
							reject('cordova 不存在 bitkyc')
						}
					})
				}else if (baseconf.baseconf.login=='wanshitong'){
					return new Promise((resolve, reject) => {
						let Croods = window.croods;
						if (Croods) {
							Croods.customPlugin({
							    action: 'ALIFacePlugin.faceConfirmParam',
							    params: {name:kycObj.grqch,code:kycObj.zjhm},
							    success: function (res) {
										if(res.flag  == true) {
										 res.msg = '活体核验成功';
										 resolve(res)
										}else{
											res.msg = '活体核验失败';
											reject(res)
										}
							    },
							    fail: function (msg) {
										reject(msg)
							    }
							});
						} else {
							reject('croods 不存在')
						}
					})
				}
			},
			//扫描
			bitScan:async () =>{
				if(baseconf.baseconf.login=='amazon'){
					// return new Promise((resolve, reject) => {
					// 	let Cordova = window.cordova;
					// 	if (Cordova) {
					// 	  Cordova.plugins.barcodeScanner.scan(result => {
					// 	      resolve(result);
					// 	    },error => {
					// 				if(error==='请允许摄像头权限'){
					// 					return false;
					// 				}else{
					// 					reject('扫描调取失败,请重试!')
					// 				} 
					// 	    }
					// 	  )
					// 	} else {
					// 		reject('cordova 不存在')
					// 	}
					// })
					return new Promise((resolve, reject) => {
						let Cordova = window.cordova;
						if (Cordova) {
						  Cordova.plugins.gizscanqrcode.scan({ //全部参数
							"baseColor": "#4e8dec",             //(边框、按钮、导航栏等背景颜色，优先级最低，单独设置可覆盖)
							//bar
							// "title": "我是标题",              //(标题文字)
							"barColor": "4e8dec",               //(导航栏颜色)
							"statusBarColor": "white",          //(状态栏字体颜色 white为白，不填为默认)
							//describe string
							// "describe": "我是提示语",            //(提示用户文字，支持 \n 换行，多行文字需注意小屏幕设备适配问题)
							"describeFontSize": "15",          //(字体大小)
							"describeLineSpacing": "8",        //(行间距)
							"describeColor": "ffffff",         //(文字颜色)
							//scan border
							"borderColor": "4e8dec",           //(扫描框颜色)
							"borderScale": "0.6",              //(边框大小，0.1 ~ 1)
							//oose photo button
							"choosePhotoEnable": "true",       //(支持相册选取, 默认false)
							"choosePhotoBtnTitle": "相册",      //(选取按钮文字)
							"choosePhotoBtnColor": "4e8dec",   //(选取按钮颜色)
							//flashlight
							"flashlightEnable": "true"         //(支持手电筒, 默认false)
						   },
						   result=>{
							resolve(result)
						   },
						   error=>{
							alert(JSON.stringify(error))
						   }
						  )
						} else {
							reject('cordova 不存在')
						}
					})
				}else if(baseconf.baseconf.login=='wanshitong'){
					return new Promise((resolve, reject) => {
						let Croods = window.croods;
						if (Croods) {
							Croods.scanQRCode({
							    success: function (res) {
										res.text = res.result;
										resolve(res);
							    },
							    fail: function (msg) {
										reject(msg)
							    }
							});
						} else {
							reject('croods 不存在')
						}
					})
				}
			}
		}

		

		export default {
			session,
			storage,
			returnImgUrl,
			uuid,
			router,
			subStr,
			listStatus,
			scrollToErr,
			moduleConfig,
			plugins
		}
