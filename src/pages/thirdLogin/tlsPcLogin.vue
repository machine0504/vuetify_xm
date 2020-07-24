<template>
    <v-container>
		<span>页面跳转中...</span>
    </v-container>
</template>
<script>
export default {
    components:{},
	data(){
	    return{
	
	    }
	},
	async created() {
		this.tlsPcLogin();
	},
	methods:{
		//铜陵市 PC登录
		async tlsPcLogin(){
			if(this.$bit.storage.getItem("wstToken") &&this.$bit.storage.getItem("isToken")){
				this.$bit.router.replace('/index')
			}else{
				let herfStr = window.location.href;
				if(herfStr.indexOf('token=')!=-1 && herfStr.endsWith('#/tlsPcLogin')){
					console.log('获取的铜陵登录token:',herfStr)
					herfStr = herfStr.replace('#/tlsPcLogin','');
					herfStr = herfStr.replace('?','#/tlsPcLogin?');
					window.location.replace(herfStr);
				}else if(herfStr.indexOf('token=')!=-1 && !herfStr.endsWith('#/tlsPcLogin')){
					let __token = this.$route.query.token;
					//清除 缓存
					this.$bit.storage.clear();
					this.$bit.session.clear();
					this.$store.commit("isLogin", false);
					await this.$http.get(`/signIn/tls/signIn/${__token}`).then(async res=>{
						this.$bit.storage.setItem("isLogin", true);
						this.$bit.storage.setItem("isToken", res.token);
						this.$bit.storage.setItem("wstToken", __token);
						this.$store.commit("isLogin", true);
						this.$store.commit("isLogin", true);
						//存到vuex
						await this.$store.commit("userInfo/set", res);
						let queryObj = JSON.parse(JSON.stringify(this.$route.query));
						delete queryObj.token;
						let replaceUrl = '/index' + this.$bit.transformObjToUrl(queryObj);
						await this.$bit.router.replace(replaceUrl);
					})
				}else if(herfStr.indexOf('token=')==-1){
					let wstLoginUrl = 'https://sso.ahzwfw.gov.cn/uccp-user/resources/appSystem/login/login-select.html?callback='+herfStr
					window.location.replace(wstLoginUrl)
				}
			}
		}
	}
	
}
</script>
<style lang="scss" scoped>
    
</style>
