<template>
	<span></span>
</template>
<script>
export default {
	components: {},
	data() {
		return {
		};
	},
	async created() {
		await this.tlsPcLogin();
	},
	methods: {
		//铜陵市 PC登录
		async tlsPcLogin() {
			let herfStr = window.location.href;
			let queObj = JSON.parse(JSON.stringify(this.$route.query));
			//有token
			if (queObj.token) {
				let _wstToken = queObj.token;
				//存入token到缓存中 以便人脸识别时候调用
				localStorage.setItem('_wstToken',_wstToken)
				delete queObj.token;
				//单点登录
				this.$bit.storage.clear();
				this.$bit.session.clear();
				this.$store.commit('isLogin', false);
				let DLStr = `?DLSHI=${window.dlshi?window.dlshi:''}&DLQX=${window.dlqx?window.dlqx:''}`;
				await this.$http.get(`/signIn/tls/signIn/${_wstToken}${DLStr}`,{errorHandle:false}).then(async res => {
					//存入token到缓存中 以便人脸识别时候调用
					this.$bit.storage.setItem('_wstToken',_wstToken)
					this.$bit.storage.setItem('isLogin', true);
					this.$bit.storage.setItem('isToken', res.token);
					this.$bit.storage.setItem('_fromLogin', '/third-login-tls-pc'+this.$bit.transformObjToUrl(this.$route.query));
					this.$store.commit('isLogin', true);
					//存到vuex
					await this.$store.commit('userInfo/set', res);
					let replaceUrl = '/user/myunit' + this.$bit.transformObjToUrl(queObj);
					sessionStorage.setItem('thirdLogin',1)
					await this.$bit.router.replace(replaceUrl);
				}).catch(async err=>{
					await this.$confirm('登录失败,请重试!',[{text:'取消'},{text:'重试',onPress:async()=>{await this.tlsPcLogin()}}])
				})
			} else {
				//没有token
				//已登录
				if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
					let replaceUrl = '/user/myunit' + this.$bit.transformObjToUrl(queObj);
					sessionStorage.setItem('thirdLogin',1)
					await this.$bit.router.replace(replaceUrl);
				} else {
					//未登录
					let wstLoginUrl = 'http://yth.tlsbdc.cn/ii-ui/ahtl/tyrz?callback=' + encodeURIComponent(herfStr);
					window.location.replace(wstLoginUrl);
				}
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
