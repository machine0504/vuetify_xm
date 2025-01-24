/*eslint-disable*/
import axios from 'axios';
import Vue from 'vue';
import Router from '@/router/router.js';
const sessionVar = window.sessionStorage || sessionStorage;
const storageVar = window.localStorage || localStorage;

//PC还是移动端
let userAgentInfo = navigator.userAgent;
let Agents = [ "Android", "webOS", "iPhone", "iPod", "iPad", "BlackBerry", "SymbianOS", "Windows Phone" ];
let flag = true;
Agents.forEach( val => {
	if ( userAgentInfo.indexOf( val ) != -1 ) {
		flag = false;
	}
} )

const session = {
	clear:()=>{
		let notClearNames = ['lastCity','tempSelectList'];
		let notClearKeyValues = [];
		for(let i = 0; notClearNames.length > i; i++){//取出不清空的对象名和值
			let keyValue = {};
			keyValue.key = notClearNames[i];
			keyValue.value = sessionVar.getItem(notClearNames[i]);
			notClearKeyValues.push(keyValue);
		}
		sessionVar.clear();
		for(let i = 0; notClearKeyValues.length > i; i++){//存入不清空的对象名和值
			sessionVar.setItem(notClearKeyValues[i].key, notClearKeyValues[i].value);
		}
	},
	clearAll:()=>{
		sessionVar.clear();
	},
	setItem:(key,val)=>{
	 sessionVar.setItem(key,val);
	},
	getItem:(key)=>{
		return sessionVar.getItem(key);
	},
	removeItem:(key)=>{
		sessionVar.removeItem(key);
	}
}

const storage = {
	clear:()=>{
		let notClearNames = ['lastCity','tempSelectList','panduandfq'];
		let notClearKeyValues = [];
		for(let i = 0; notClearNames.length > i; i++){//取出不清空的对象名和值
			let keyValue = {};
			keyValue.key = notClearNames[i];
			keyValue.value = storageVar.getItem(notClearNames[i]);
			notClearKeyValues.push(keyValue);
		}
		storageVar.clear();
		for(let i = 0; notClearKeyValues.length > i; i++){//存入不清空的对象名和值
			storageVar.setItem(notClearKeyValues[i].key, notClearKeyValues[i].value);
		}
	},
	clearAll:()=>{
		storageVar.clear();
	},
	setItem:(key,val)=>{
		storageVar.setItem(key,val);
	},
	getItem:(key)=>{
		return storageVar.getItem(key);
	},
	removeItem:(key)=>{
		storageVar.removeItem(key);
	}
}

const service = axios.create();

service.all = (arr)=>{
	return axios.all(arr).then(axios.spread((...res)=>{
			return Promise.resolve(res)
		}))
}

// var noSm2Url = ['/saveContractData','/file/upload']
//盐城需要加密的接口 /file/downloadpdf /file/download /v2/business/bdc/house/judgefc
var noSm2Url = ['/file/downloadpdf','/file/download','/v2/business/bdc/house/judgefc']
//请求之前
service.interceptors.request.use(async config => {
	config = Object.assign({
		bitload: true,
		baseURL: window.baseConfig.baseUrl,
		currentPath:Router.history.current.fullPath,
		timeout: 1800000
	}, config);
	config.headers = { ...config.headers,
		...{ 'AITTUSERTOKEN': storage.getItem('isToken') ? storage.getItem('isToken') : '',bitfrom:flag ? "PC" : "Mobile" }
	}
	//console.log(998,config)
	//是否使用loading
	// console.log('使用load:',config['bitload'])
	if (config['bitload']) {
		Vue.prototype.$loading.show();
	}
	try {
		if(window.baseConfig.lb.indexOf('测试')!=-1&&window.baseConfig.versionType.indexOf('盐城')!=-1){
			noSm2Url.forEach(v=>{
				if(config.url.indexOf(v)!=-1){
					if(config.method&&config.method==='post'){
						//请求加密
						if(config.url&&config.data){
							config.data = {encrypt:Vue.prototype.$bit.sm2EncryptionFn(JSON.stringify(config.data))};	
						}else{
							//这个接口 特殊处理
							if(config.url.indexOf('/v2/business/bdc/house/judgefc')!=-1){
								//请求加密
								let urlObj = Vue.prototype.$bit.transformUrlToObj(config.url);
								let paramsObj = {...(config.params?config.params:{}),...urlObj};
								config.url = config.url.split( '?' )[ 0 ];
								config.params = {};
								let urlParamsStr = Vue.prototype.$bit.transformObjToUrl(paramsObj);
								if(urlParamsStr.indexOf('?')!=-1){
									config.url += '?encrypt='+Vue.prototype.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
								}
							}
						}
					}else if(config.method&&config.method==='get'){
						//请求加密
						let urlObj = Vue.prototype.$bit.transformUrlToObj(config.url);
						let paramsObj = {...(config.params?config.params:{}),...urlObj};
						config.url = config.url.split( '?' )[ 0 ];
						config.params = {};
						let urlParamsStr = Vue.prototype.$bit.transformObjToUrl(paramsObj);
						if(urlParamsStr.indexOf('?')!=-1){
							config.url += '?encrypt='+Vue.prototype.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
						}
					}
				}
			})
		}
	} catch (error) {
		console.log(error)
	}
	
	
	
	//console.log('请求报文：',config)
	return config;
}, async error => {
	//console.log(1)
	await Vue.prototype.$loading.hide();
	await Vue.prototype.$confirm('请求失败!004WXT', [{
		text: '知道了'
	}]);
	return Promise.reject('请求失败!')
});

//响应之后
service.interceptors.response.use(async response => {
	if (response.config&&response.config.url && response.config.url.endsWith('.json')) {
		return Promise.resolve(response.data);
	} else {
		let res = response.data?response.data:{};
		if (res.type == 'success') {
			if (response.config['bitload']) {
				await Vue.prototype.$loading.hide();
			}
			//事件处理
			if(response.config['handlerEvent']){
				if(response.config['handlerEvent']=='ycxzqh'){
					//20210730 盐城：如果亭湖区(320902)、开发区(320913)和盐都区(320903)的不动产登记单元代码的第7位是5，则区县名称为“盐南新区(320982)”。
					let dmArr = ['320902','320913','320903'];
					if(dmArr.indexOf(response.data.data.qxdm+'')>-1&&(JSON.parse(response.config['data']).bdcdyh+'').substring(6,7)=='5'){
						res.data.qxdm = 320982;
						res.data.qxmc = '盐南新区';
					}
				}
			}
			return Promise.resolve(res.data?res.data:res.data==0?0:{});
		} else if (res.type == 'nologin' || res.type == 'expire') {
			//console.log(2)
			await Vue.prototype.$loading.hide();
			await Vue.prototype.$confirm('未登录或登录已过期!code_001', [{
				text: '知道了',
				onPress: () => {
					let _fromLogin = storage.getItem('_fromLogin');
					storage.clear();
					session.clear();
					if (_fromLogin) {
						Router.replace(`${_fromLogin}`)
					}else{
						Router.replace('/login')
					}
				}
			}]);
			return Promise.reject(res.msg)
		} else {
			await Vue.prototype.$loading.hide();
			if (response.config&&response.config['errorHandle'] == false) {
				return Promise.reject(res);
			} else {
				if (res['content']) {
					await Vue.prototype.$confirm(res.content, [{
						text: '知道了'
					}]);
					return Promise.reject(res.content)
				} else if (res['msg']) {
					await Vue.prototype.$confirm(res.msg, [{
						text: '知道了'
					}]);
					return Promise.reject(res.msg)
				} else {
					await Vue.prototype.$confirm('返回格式不正确!004WXT', [{
						text: '知道了'
					}]);
					return Promise.reject('返回格式不正确!')
				}
			}
		}
	}
}, async error => {
	if(error.config&&error.config['currentPath'] == Router.history.current.fullPath){
		await Vue.prototype.$loading.hide();
		if (error.config['errorHandle'] == false) {
			return Promise.reject(error)
		} else {
			if (error.response && +error.response.status == 401) {
				//注册页 报这个提示不跳走
				if(window.location.hash.split('#')[1]=='/register'){
					await Vue.prototype.$confirm('未登录或登录已过期!code_002', [{
						text: '知道了'
					}]);
				}else{
					await Vue.prototype.$confirm('未登录或登录已过期!code_002', [{
						text: '知道了',
						onPress: () => {
							let _fromLogin = storage.getItem('_fromLogin');
							storage.clear();
							session.clear();
							if (_fromLogin) {
								Router.replace(`${_fromLogin}`)
							}else{
								Router.replace('/login')
							}
						}
					}]);
				}
			} else if (error.response) {
				//console.log(5)
				if (error.response.data.msg) {
					await Vue.prototype.$confirm(error.response.data.msg, [{
						text: '知道了'
					}]);
					return Promise.reject(error.response.data.msg)
				} else {
					await Vue.prototype.$confirm(error.response.data, [{
						text: '知道了'
					}]);
					return Promise.reject(error.response.data)
				}
			} else {
				//console.log(6)
				if (error.toString().indexOf('timeout') !== -1) {
					await Vue.prototype.$confirm('请求超时!004WXT', [{
						text: '知道了'
					}]);
					return Promise.reject('请求超时!')
				} else {
					console.log(error,JSON.stringify(error))
					await Vue.prototype.$confirm(error.toString()+'/'+error.config.url, [{
						text: '知道了'
					}]);
					return Promise.reject(error.toString())
				}
			}
		}
	}
})




export default service

//定义一个没有返回值拦截器的axios实例，用于发送不关心返回值的的请求
let no_response_instance = axios.create();
no_response_instance.interceptors.request.use(config => {
    config = Object.assign({
        bitload: true,
        baseURL: window.baseConfig.baseUrl,
        timeout: 1800000
    }, config);
    config.headers = {
        ...config.headers,
        ...{'AITTUSERTOKEN': storage.getItem('isToken') ? storage.getItem('isToken') : ''}
    }
    return config;
}, error => Promise.reject(error));
export const http_no_response = no_response_instance


//定义一个没有返回值拦截器的axios实例，不使用全局loading 和 错误弹窗提示
let noLoadingAndErrorMsg_instance = axios.create();
noLoadingAndErrorMsg_instance.interceptors.request.use(config => {
    config = Object.assign({
        bitload: true,
        baseURL: window.baseConfig.baseUrl,
        timeout: 1800000,
    }, config);
    config.headers = {
        ...config.headers,
        ...{'AITTUSERTOKEN': storage.getItem('isToken') ? storage.getItem('isToken') : ''}
    }
	try {
		if(false&&window.baseConfig.lb.indexOf('测试')>=0&&window.baseConfig.versionType.indexOf('盐城')>=0&&noSm2Url.indexOf(config.url)<0){
			if(config.method&&config.method==='post'){
				//请求加密
				if(config.url&&config.data){
					config.data = {encrypt:Vue.prototype.$bit.sm2EncryptionFn(JSON.stringify(config.data))};	
				}
			}else if(config.method&&config.method==='get'){
				//请求加密
				let urlObj = Vue.prototype.$bit.transformUrlToObj(config.url);
				let paramsObj = {...(config.params?config.params:{}),...urlObj};
				config.url = config.url.split( '?' )[ 0 ];
				config.params = {};
				let urlParamsStr = Vue.prototype.$bit.transformObjToUrl(paramsObj);
				if(urlParamsStr.indexOf('?')!=-1){
					config.url += '?encrypt='+Vue.prototype.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
				}
			}
		}
	} catch (error) {
		console.log(error)
	}
	
    return config;
}, error => Promise.reject(error));


//响应之后
noLoadingAndErrorMsg_instance.interceptors.response.use(async response => {
    if (response.config.url && response.config.url.endsWith('.json')) {
        return Promise.resolve(response.data);
    } else {
        let res = response.data
        if (res.type == 'success') {
            if (res.data) {
                return Promise.resolve(res.data);
            } else {
                return Promise.resolve(res);
            }
        } else if (res.type == 'nologin' || res.type == 'expire') {
            return Promise.reject(res.msg)
        } else {
            if (response.config['errorHandle'] == false) {
                return Promise.reject(res);
            } else {
                if (res['content']) {
                    return Promise.reject(res.content)
                } else if (res['msg']) {
                    return Promise.reject(res.msg)
                } else {
                    return Promise.reject('返回格式不正确!004WXT')
                }
            }
        }
    }
}, error => Promise.reject(error))

export const http_noLoadingAndErrorMsg = noLoadingAndErrorMsg_instance
