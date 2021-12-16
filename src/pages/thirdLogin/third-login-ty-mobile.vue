<template>
	<span>跳转登录中...</span>
</template>
<script>
export default {
	components: {},
	data() {
		return {
		};
	},
	async created() {
		await this.tyMobileLogin();
	},
	methods: {
		//太原
		async tyMobileLogin(){
			let queObj = JSON.parse(JSON.stringify(this.$route.query));
			if (queObj.loginToken) {
				delete queObj.loginToken;
				//单点登录
				this.$bit.storage.clear();
				this.$bit.session.clear();
				await this.$bit.storage.setItem('isLogin', true);
				await this.$bit.storage.setItem('isToken', queObj.loginToken);
				await this.$bit.storage.setItem('_fromLogin', '/third-login-ty-mobile'+this.$bit.transformObjToUrl(this.$route.query));
				await this.$store.commit('isLogin', true);
				let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
				await sessionStorage.setItem('thirdLogin',1)
				await this.$bit.router.replace(replaceUrl);
			} else {
				//没有token
				//已登录
				if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
					let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
					await sessionStorage.setItem('thirdLogin',1)
					await this.$bit.router.replace(replaceUrl);
				} else {
					//未登录
					let loginUrl;
					if(window.baseConfig&&window.baseConfig.lb.indexOf('测试')!=-1){
						loginUrl = 'https://new3.icity24.cn/icity/auth2.0/authorize?app_id=a6272be0-1281-4f5c-8160-67a875e9a40f&redirect_uri=http%3A%2F%2F221.204.12.123%3A30002%2Fii-ui%2Flogin%2Fsxty%2Ficity&scope=base_info,auth_user&state=%27%27#/?VNK=4d23ca81';
					}else{
						loginUrl = 'https://new3.icity24.cn/icity/auth2.0/authorize?app_id=a6272be0-1281-4f5c-8160-67a875e9a40f&redirect_uri=http%3A%2F%2F221.204.12.123%3A30003%2Fii-ui%2Flogin%2Fsxty%2Ficity&scope=base_info,auth_user&state=%27%27#/?VNK=4d23ca81';
					}
					window.location.replace(loginUrl);
				}
			}
			
		}
		
	}
};
</script>
<style lang="scss" scoped></style>
