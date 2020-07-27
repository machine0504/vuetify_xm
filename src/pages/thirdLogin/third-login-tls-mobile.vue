<template>
	<span></span>
</template>
<script>
import baseconf from '@/common/baseurl.js';
export default {
	components: {},
	data() {
		return {
			token:'',
			deviceType: '',
			client: ''
		};
	},
	async created() {
		this.deviceType = baseconf.baseconf.deviceType;
		this.client = baseconf.baseconf.client;
		console.log('当前设备：', this.deviceType, this.client);
		if (this.client == 'tls') {
			await this.tlsMobileLogin();
		} else {
			await this.$confirm('配置文件出错!', [{ text: '知道了' }]);
		}
	},
	methods: {
		//铜陵市 mobile登录
		async tlsMobileLogin() {
			let herfStr = window.location.href;
			let queObj;
			queObj = JSON.parse(JSON.stringify(this.$route.query));
			//有token
			if (queObj.token) {
				let _wstToken = queObj.token;
				this.token = _wstToken;
				delete queObj.token;
				//单点登录
				console.log('单点登录');
				this.$bit.storage.clear();
				this.$bit.session.clear();
				this.$store.commit('isLogin', false);
				await this.$http.get(`/signIn/tls/signIn/${_wstToken}`).then(async res => {
					await this.$bit.storage.setItem('isLogin', true);
					await this.$bit.storage.setItem('isToken', res.token);
					await this.$bit.storage.setItem('wstToken', _wstToken);
					await this.$bit.storage.setItem('_fromLogin', 'third-login-tls-mobile');
					await this.$store.commit('isLogin', true);
					//存到vuex
					await this.$store.commit('userInfo/set', res);
					let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
					await this.$bit.router.replace(replaceUrl);
				}).catch(async err=>{});
				this.token = '';
			} else {
				//没有token
				//已登录
				console.log(12313);
				if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
					console.log('已登录---');
					let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
					await this.$bit.router.replace(replaceUrl);
				} else {
					//未登录
					await this.$confirm('未获取到token,请重试!',[{text:'知道了',onPress:()=>{
						this.$bit.plugins.bitExit();
					}}])
				}
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
