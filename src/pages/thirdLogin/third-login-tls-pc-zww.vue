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
				delete queObj.token;
				delete queObj.bittype;
				//单点登录
				this.$bit.storage.clear();
				this.$bit.session.clear();
				this.$store.commit('isLogin', false);
				let DLStr = `?DLSHI=${window.dlshi?window.dlshi:''}&DLQX=${window.dlqx?window.dlqx:''}`;
				await this.$http.get(`/signIn/tls/signIn/${_wstToken}${DLStr}`,{errorHandle:false}).then(async res => {
					this.$bit.storage.setItem('isLogin', true);
					this.$bit.storage.setItem('isToken', res.token);
					this.$bit.storage.setItem('_wstToken', _wstToken);
					this.$bit.storage.setItem('_fromLogin', '/third-login-tls-pc-zww'+this.$bit.transformObjToUrl(this.$route.query));
					this.$store.commit('isLogin', true);
					//存到vuex
					await this.$store.commit('userInfo/set', res);
					if(this.$route.query.bittype){
						if(this.$route.query.bittype==='clf_zy'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D15991')
						}else if(this.$route.query.bittype==='xf_zy_jfjfz'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D15951%26jfjfz%3D1%26type%3Dagent')
						}else if(this.$route.query.bittype==='xf_zy_jfjfz_dk'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D17709%26jfjfz%3D1%26type%3Dagent')
						}else if(this.$route.query.bittype==='xf_zy'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D15951')
						}else if(this.$route.query.bittype==='qf_zy'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D15791')
						}else if(this.$route.query.bittype==='qf_zydy'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D17554')
						}else if(this.$route.query.bittype==='qf_dy'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D15831')
						}else if(this.$route.query.bittype==='qf_dy_zge'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D15841')
						}else if(this.$route.query.bittype==='xf_dy'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D16031')
						}else if(this.$route.query.bittype==='xf_dy_zge'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D16041')
						}else if(this.$route.query.bittype==='clf_dy'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D16071')
						}else if(this.$route.query.bittype==='clf_dy_zge'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D16081')
						}else if(this.$route.query.bittype==='clf_dy_zx'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D16076')
						}
						
					}
					let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
					sessionStorage.setItem('thirdLogin',1)
					await this.$bit.router.replace(replaceUrl);
				}).catch(async err=>{
					await this.$confirm('登录失败,请重试!',[{text:'取消'},{text:'重试',onPress:async()=>{await this.tlsPcLogin()}}])
				})
			} else {
				//没有token
				//已登录
				if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
					if(this.$route.query.bittype){
						if(this.$route.query.bittype==='clf_zy'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D15991')
						}else if(this.$route.query.bittype==='xf_zy_jfjfz'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D15951%26jfjfz%3D1%26type%3Dagent')
						}else if(this.$route.query.bittype==='xf_zy_jfjfz_dk'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D17709%26jfjfz%3D1%26type%3Dagent')
						}else if(this.$route.query.bittype==='xf_zy'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D15951')
						}else if(this.$route.query.bittype==='qf_zy'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D15791')
						}else if(this.$route.query.bittype==='qf_zydy'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D17554')
						}else if(this.$route.query.bittype==='qf_dy'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D15831')
						}else if(this.$route.query.bittype==='qf_dy_zge'){
							this.$bit.storage.setItem('_topath','list_qf%3Fywxh%3D15841')
						}else if(this.$route.query.bittype==='xf_dy'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D16031')
						}else if(this.$route.query.bittype==='xf_dy_zge'){
							this.$bit.storage.setItem('_topath','list_xf%3Fywxh%3D16041')
						}else if(this.$route.query.bittype==='clf_dy'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D16071')
						}else if(this.$route.query.bittype==='clf_dy_zge'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D16081')
						}else if(this.$route.query.bittype==='clf_dy_zx'){
							this.$bit.storage.setItem('_topath','list_clf%3Fywxh%3D16076')
						}
						
					}
					let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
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
