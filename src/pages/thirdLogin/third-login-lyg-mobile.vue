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
		await this.lygMobileLogin();
	},
	methods: {
		//连云港市 mobile登录
		async lygMobileLogin() {
			let herfStr = window.location.href;
			let queObj;
			queObj = JSON.parse(JSON.stringify(this.$route.query));
			//获取当前登录人
			await this.$loading.show();
			await this.$bit.plugins.getUserInfo().then(async res=>{
				// await this.goLogin(res,queObj);
				await this.$bit.plugins.bitKyc({grqch: res.userRealName,zjhm: res.idCardNo}).then(async res2=>{
					if(res2.msg == "活体核验成功"){
						this.goLogin(res,queObj);
					}else{
						this.$message.error(res2.msg);
					}
				})
			}).catch(async err=>{
				if(err.data){
					if(err.data.resultStatus){
						if(err.data.resultStatus == '6001'){
							await this.$bit.plugins.goBackLyg().then(async res3=>{
								// alert(res3);
								await this.$bit.plugins.goBackLyg().then(async res4=>{
									// alert(res4);
								})
							})
						}
					}
				}
				await this.$loading.hide();
				await this.$confirm(err,[{text:'知道了'}])
			})
		},
		async goLogin(res,queObj){
			//单点登录
			let loginData = {};
			loginData.grlb = "用户";
			loginData.zjlb = "居民身份证";
			loginData.smrz = "1";
			loginData.grqch = res.userRealName;
			loginData.lxdh = res.phoneNo;
			loginData.zjhm = res.idCardNo;
			let tempSelectList = this.$bit.storage.getItem('tempSelectList');
			this.$bit.storage.clear();
			this.$bit.session.clear();
			if (tempSelectList) {
				this.$bit.storage.setItem('tempSelectList', tempSelectList);
			}
			this.$store.commit('isLogin', false);
			await this.$http.post('/signIn/lyg/signIn',loginData).then(async res1=>{
				await this.$bit.storage.setItem('isLogin', true);
				await this.$bit.storage.setItem('isToken', res1.token);
				await this.$bit.storage.setItem('_fromLogin', '/third-login-lyg-mobile'+this.$bit.transformObjToUrl(this.$route.query));
				await this.$store.commit('isLogin', true);
				//存到vuex
				await this.$store.commit('userInfo/set', res1);
				let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
				await this.$bit.router.replace(replaceUrl);
			}).catch(async err=>{
				await this.$loading.hide();
				await this.$confirm('获取个人信息失败,请退出重试!',[{text:'知道了'}])
			})
		},
	}
};
</script>
<style lang="scss" scoped></style>
