/*eslint-disable*/
import axios from 'axios';
import Vue from 'vue';

const service = axios.create({
	baseURL: 'http://59.203.208.238:8099/ii-ui',
	timeout: 15000,//超时15s
});
//请求之前
service.interceptors.request.use(async config => {
	config = Object.assign({
		headers: {
			'AITTUSERTOKEN': 'token'
		},
		bitload:true //默认使用loading
	},config);
	//是否使用loading
	if(config['bitload']){
		Vue.prototype.$loading.show();
	}
	return config;
},async error => {
	console.log(1)
	await Vue.prototype.$loading.hide();
	return Promise.reject('请求配置错误!')
});

//响应之后
service.interceptors.response.use(async response => {
	let res = response.data;
	console.log('s5s5s5',response)
	if(res.type=='success'){
		console.log(res)
		if(response.config['bitload']){
			await Vue.prototype.$loading.hide();
		}
		return res.data
	}else if(res.type=='nologin'||res.type=='expire'){
		console.log(2)
		await Vue.prototype.$loading.hide();
		await Vue.prototype.$message.show('未登录或登录已过期!');
		if(res['content']){
			return Promise.reject(res.content)
		}else if(res['data']){
			return Promise.reject(res.data)
		}
	}else{
		console.log(3)
		await Vue.prototype.$loading.hide();
		if(res['content']){
			await Vue.prototype.$message.show(res.content);
			return Promise.reject(res.content)
		}else if(res['data']){
			await Vue.prototype.$message.show(res.data);
			return Promise.reject(res.data)
		}else{
			await Vue.prototype.$message.show(res.msg);
			return Promise.reject(res.msg)
		}
		
	}
},async error => {
	console.log(4)
	await Vue.prototype.$loading.hide();
	if(error.response){
		if(error.response.data['data']){
			await Vue.prototype.$message.show(error.response.data.data);
			return Promise.reject(error.response.data.data)
		}else if(error.response.data['content']){
			await Vue.prototype.$message.show(error.response.data.content);
			return Promise.reject(error.response.data.content)
		}else if(error.response.data['message']){
			await Vue.prototype.$message.show(error.response.data.message);
			return Promise.reject(error.response.data.message)
		}
	}else{
		if(error.toString().indexOf('timeout')!=-1){
			await Vue.prototype.$message.show('请求超时!');
			return Promise.reject('请求超时!')
		}else{
			await Vue.prototype.$message.show('请求失败!');
			return Promise.reject('请求失败!')
		}
	}
	
})

export default service