<template>
	<span></span>
</template>
<script>
export default {
	components: {},
	data() {
		return {};
	},
	async created() {
		await this.masMobileLogin();
	},
	methods: {
		//马鞍山市 mobile登录
		async masMobileLogin() {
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
				let tempSelectList = this.$bit.storage.getItem('tempSelectList');
				this.$bit.storage.clear();
				this.$bit.session.clear();
				if (tempSelectList) {
					this.$bit.storage.setItem('tempSelectList', tempSelectList);
				}
				this.$store.commit('isLogin', false);
				let DLStr = `?DLSHI=${window.dlshi?window.dlshi:''}&DLQX=${window.dlqx?window.dlqx:''}`;
				await this.$http.get(`/signIn/mas/signIn/${_wstToken}${DLStr}`).then(async res => {
					await this.$bit.storage.setItem('isLogin', true);
					await this.$bit.storage.setItem('isToken', res.token);
					await this.$bit.storage.setItem('_fromLogin', '/third-login-mas-mobile'+this.$bit.transformObjToUrl(this.$route.query));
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
				if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
					console.log('已登录---');
					let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
					await this.$bit.router.replace(replaceUrl);
				} else {
					//未登录
					await this.$confirm('未获取到token,请重试!',[{text:'知道了',onPress:()=>{
						window.bitPlugins.bitExit();
					}}])
				}
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
