<template>
	<span></span>
</template>
<script>
import { http_noLoadingAndErrorMsg } from '../../common/http';
export default {
	components: {},
	data() {
		return {};
	},
	async created() {
		// var vConsole = new window.VConsole()
		await this.tlsMobileLogin();
	},
	methods: {
		//铜陵市 mobile登录
		async tlsMobileLogin() {
			var startTime = new Date()
			console.log('开始时间是: ' + startTime.toString())
			let queObj;
			queObj = JSON.parse(JSON.stringify(this.$route.query));
			//有token
			if (queObj.token) {
				let _wstToken = queObj.token;
				delete queObj.token;
				//单点登录
				this.$bit.storage.clear();
				this.$bit.session.clear();
				this.$store.commit('isLogin', false);
				let DLStr = `?DLSHI=${window.dlshi?window.dlshi:''}&DLQX=${window.dlqx?window.dlqx:''}`;
				await this.$http.get(`/signIn/tls/signIn/${_wstToken}${DLStr}`).then(async res => {
					//存入token到缓存中 以便人脸识别时候调用
					await this.$bit.storage.setItem('_wstToken',_wstToken)
					await this.$bit.storage.setItem('isLogin', true);
					await this.$bit.storage.setItem('isToken', res.token);
					await this.$bit.storage.setItem('_fromLogin', '/third-login-tls-mobile'+this.$bit.transformObjToUrl(this.$route.query));
					await this.$store.commit('isLogin', true);
					//获取用户信息
					this.$loading.show()
					await this.$api.getGrInfo().then(async res1 => {
						res1.userinfo.dqdwlb = res1.dqdwlb[0].dwlb
						//存到vuex
						this.$store.commit('userInfo/set', res1)
					});
						//铜陵身份二次验证
					if(res.grqch&&res.zjhm){
						var endTime = new Date()
						console.log('结束时间是: ' + endTime.toString())
						await window.bitPlugins.bitKyc({
							grqch: res.grqch, //姓名
							zjhm : res.zjhm //身份证号
						}).then(async data=>{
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
						}).catch(err=>{
							this.$confirm('身份认证失败,暂无法登录!',[{
								text:'知道了'
							}])
						})
					}else{
						this.$confirm('获取个人信息失败!',[{
							text:'知道了'
						}])
					}
				}).catch(async err=>{});
			} else {
				//没有token
				//已登录
				if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
					console.log('已登录---');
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
