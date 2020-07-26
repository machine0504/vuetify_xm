/*eslint-disable*/
		import axios from 'axios';
		import Vue from 'vue';
		import Router from '@/router/router.js';
		const storage = window.localStorage || localStorage;
		const session = window.sessionStorage || sessionStorage;
		import baseconf from '@/common/baseurl.js';

		const service = axios.create({
			baseURL: baseconf.baseUrl,
			timeout: 60000, //超时15s
		});
		//请求之前
		service.interceptors.request.use(async config => {
			config = Object.assign({
				bitload: true
			}, config);
			config.headers = { ...config.headers,
				...{'AITTUSERTOKEN': storage.getItem('isToken') ? storage.getItem('isToken') : ''}
			}
			//console.log(998,config)
			//是否使用loading
			// console.log('使用load:',config['bitload'])
			if (config['bitload']) {
				Vue.prototype.$loading.show();
			}
			// console.log('请求报文：',JSON.stringify(config.data))
			return config;
		}, async error => {
			//console.log(1)
			await Vue.prototype.$loading.hide();
			await Vue.prototype.$confirm('请求配置错误!',[{text:'知道了'}]);
			return Promise.reject('请求配置错误!')
		});

		//响应之后
		service.interceptors.response.use(async response => {
			//console.log('返回数据:',response)
			if (response.config.url.endsWith('.json')) {
				return Promise.resolve(response.data);
			} else {
				let res = response.data
				if (res.type === 'success') {
					if (response.config['bitload']) {
						await Vue.prototype.$loading.hide();
					}
					if (res.data) {
						return Promise.resolve(res.data);
					} else {
						return Promise.resolve(res);
					}
				} else if (res.type == 'nologin' || res.type == 'expire') {
					//console.log(2)
					await Vue.prototype.$loading.hide();
					await Vue.prototype.$confirm('未登录或登录已过期!code_001',[{text:'知道了',onPress:()=>{
						storage.clear();
						session.clear();
						if(baseconf.baseconf.client=='amazon'){
							Router.replace('/login')
						}else{
							if(storage.getItem('_fromLogin')){
								Router.replace(`${storage.getItem('_fromLogin')}`)
							}
						}
					}}]);
					return Promise.reject(res.msg)
				} else {
					await Vue.prototype.$loading.hide();
					if (baseconf.versionType == 'develop') {
						if (res['content']) {
							await Vue.prototype.$confirm(res.content,[{text:'知道了'}]);
							return Promise.reject(res.content)
						} else if (res['msg']) {
							await Vue.prototype.$confirm(res.msg,[{text:'知道了'}]);
							return Promise.reject(res.msg)
						} else {
							await Vue.prototype.$confirm('返回格式不正确!',[{text:'知道了'}]);
							return Promise.reject('返回格式不正确!')
						}
					} else if (baseconf.versionType == 'test') {
						await Vue.prototype.$confirm('网络开小差了,稍后再试!',[{text:'知道了'}]);
						return Promise.reject('网络开小差了,稍后再试!')
					}

				}
			}
		}, async error => {
			await Vue.prototype.$loading.hide();
			if (error.response && +error.response.status == 401) {
				await Vue.prototype.$confirm('未登录或登录已过期!code_002',[{text:'知道了',onPress:()=>{
						storage.clear();
						session.clear();
						if(baseconf.baseconf.client=='amazon'){
							Router.replace('/login')
						}else{
							if(storage.getItem('_fromLogin')){
								Router.replace(`${storage.getItem('_fromLogin')}`)
							}
						}
					}}]);
			} else if (error.response) {
				if (baseconf.versionType == 'test') {
					await Vue.prototype.$confirm('网络开小差了,稍后再试!',[{text:'知道了'}]);
					return Promise.reject('网络开小差了,稍后再试!')
				} else {
					//console.log(5)
					if (error.response.data.msg) {
						await Vue.prototype.$confirm(error.response.data.msg,[{text:'知道了'}]);
						return Promise.reject(error.response.data.msg)
					} else {
						await Vue.prototype.$confirm(error.response.data,[{text:'知道了'}]);
						return Promise.reject(error.response.data)
					}
				}
			} else {
				//console.log(6)
				if (error.toString().indexOf('timeout') !== -1) {
					await Vue.prototype.$confirm('请求超时!',[{text:'知道了'}]);
					return Promise.reject('请求超时!')
				} else {
					await Vue.prototype.$confirm('请求失败!',[{text:'知道了'}]);
					return Promise.reject('请求失败!')
				}
			}

		})

		export default service
