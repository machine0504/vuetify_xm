<template>
    <span></span>
</template>
<script>
import baseconf from '@/common/baseurl.js';
export default {
    components:{},
	data(){
	    return{
				deviceType:'',
				client:''
	    }
	},
	async created() {
		this.deviceType = baseconf.baseconf.deviceType;
		this.client = baseconf.baseconf.client;
		console.log('当前设备：', this.deviceType,this.client)
		if(this.client == 'tls' && this.deviceType == 'PC'){await this.tlsPcLogin();}
		if(this.client == 'tls' && this.deviceType == 'Mobile'){await this.tlsPcLogin();}
	},
	methods:{
		//铜陵市 PC登录
		async tlsPcLogin(){
			let herfStr = window.location.href;
			if(this.$bit.storage.getItem("isToken") && this.$bit.storage.getItem("isLogin")){
				let _topath = '';
				if(herfStr.indexOf('_topath=')!=-1){
					_topath = (herfStr.split('_topath=')[1]).split('%2Findex')[0];
				}
				let replaceUrl = (_topath&&_topath!='')?('/index'+_topath):'/index';
				await this.$bit.router.replace(replaceUrl);
			}else{
				if(herfStr.indexOf('token=')!=-1){
					//有token
					await this.$bit.storage.setItem('_tokenUrlStr',herfStr);
					window.location.replace(window.location.href.replace(window.location.search,''));
				}else{
					//获取存储的url
					let _tokenUrlStr = await this.$bit.storage.getItem('_tokenUrlStr');
					if(_tokenUrlStr){
						let wstToken = (_tokenUrlStr.split('token=')[1]).split('&')[0];
						let urlSYStr = (_tokenUrlStr.split('token=')[1]).split('&')[1];
						let _topath = '';
						console.log('wstToken',wstToken)
						if(urlSYStr.indexOf('_topath=')!=-1){
							_topath = (urlSYStr.split('_topath=')[1]).split('%2Findex')[0]
						}
						//单点登录 清除缓存
						this.$bit.storage.clear();
						this.$bit.session.clear();
						this.$store.commit("isLogin", false);
						await this.$http.get(`/signIn/tls/signIn/${wstToken}`).then(async res=>{
							this.$bit.storage.setItem("isLogin", true);
							this.$bit.storage.setItem("isToken", res.token);
							this.$bit.storage.setItem("wstToken", wstToken);
							//存到vuex
							await this.$store.commit("userInfo/set", res);
							let replaceUrl = (_topath&&_topath!='')?('/index'+_topath):'/index';
							console.log(replaceUrl)
							await this.$bit.router.replace(replaceUrl);
						}).catch(async err=>{
							await this.$bit.router.replace('/index');
						})
					}else{
						let wstLoginUrl = 'https://sso.ahzwfw.gov.cn/uccp-user/resources/appSystem/login/login-select.html?callback='+herfStr
						window.location.replace(wstLoginUrl)
					}
				}
			}
		}
	}
}
</script>
<style lang="scss" scoped>
    
</style>
