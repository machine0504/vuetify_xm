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
				...{
					'AITTUSERTOKEN': storage.getItem('isToken') ? storage.getItem('isToken') : ''
				}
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
			await Vue.prototype.$message.error('请求配置错误!');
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
				} else if (res.type === 'nologin' || res.type === 'expire') {
					//console.log(2)
					await Vue.prototype.$loading.hide();
					await Vue.prototype.$message.error('未登录或登录已过期!code_001');
					return Promise.reject(res.msg)
				} else {
					await Vue.prototype.$loading.hide();
					if (baseconf.versionType == 'develop') {
						if (res['content']) {
							await Vue.prototype.$message.error(res.content);
							return Promise.reject(res.content)
						} else if (res['msg']) {
							await Vue.prototype.$message.error(res.msg);
							return Promise.reject(res.msg)
						} else {
							await Vue.prototype.$message.error('返回格式不正确!');
							return Promise.reject('返回格式不正确!')
						}
					} else if (baseconf.versionType == 'test') {
						await Vue.prototype.$message.error('网络开小差了,稍后再试!');
						return Promise.reject('网络开小差了,稍后再试!')
					}

				}
			}
		}, async error => {
			await Vue.prototype.$loading.hide();
			if (error.response && +error.response.status == 401) {
				await Vue.prototype.$message.error('未登录或登录已过期!code_002');
				let timer = setTimeout(() => {
					clearTimeout(timer)
					session.clear();
					storage.clear();
				}, 1000)
			} else if (error.response) {
				if (baseconf.versionType == 'test') {
					await Vue.prototype.$message.error('网络开小差了,稍后再试!');
					return Promise.reject('网络开小差了,稍后再试!')
				} else {
					//console.log(5)
					if (error.response.data.msg) {
						await Vue.prototype.$message.error(error.response.data.msg);
						return Promise.reject(error.response.data.msg)
					} else {
						await Vue.prototype.$message.error(error.response.data);
						return Promise.reject(error.response.data)
					}
				}
			} else {
				//console.log(6)
				if (error.toString().indexOf('timeout') !== -1) {
					await Vue.prototype.$message.error('请求超时!');
					return Promise.reject('请求超时!')
				} else {
					await Vue.prototype.$message.error('请求失败!');
					return Promise.reject('请求失败!')
				}
			}

		})

		export default service
