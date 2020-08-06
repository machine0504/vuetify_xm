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
		if (this.client == 'lyg') {
			await this.lygMobileLogin();
		} else {
			await this.$confirm('配置文件出错!', [{ text: '知道了' }]);
		}
	},
	methods: {
		//连云港市 mobile登录
		async lygMobileLogin() {
			let herfStr = window.location.href;
			let queObj;
			queObj = JSON.parse(JSON.stringify(this.$route.query));
			if (this.$bit.storage.getItem('isToken') && this.$bit.storage.getItem('isLogin')) {
				console.log('已登录---');
				let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
				await this.$bit.router.replace(replaceUrl);
			} else {
				//未登录
				await this.$loading.show();
				await this.$bit.plugins.getUserInfo().then(async res=>{
					let loginData = {};
					loginData.grlb = "用户";
					loginData.zjlb = "身份证";
					loginData.smrz = "1";
					loginData.grqch = res.data.userRealName;
					loginData.lxdh = res.data.phoneNo;
					loginData.zjhm = res.data.idCardNo;
					this.$bit.storage.clear();
					this.$bit.session.clear();
					this.$store.commit('isLogin', false);
					await this.$http.post('/signIn/lyg/signIn',loginData).then(async res1=>{
						await this.$bit.storage.setItem('isLogin', true);
						await this.$bit.storage.setItem('isToken', res1.token);
						await this.$bit.storage.setItem('_fromLogin', '/third-login-lyg-mobile');
						await this.$store.commit('isLogin', true);
						//存到vuex
						await this.$store.commit('userInfo/set', res1);
						let replaceUrl = '/index' + this.$bit.transformObjToUrl(queObj);
						await this.$bit.router.replace(replaceUrl);
					}).catch(async err=>{
						await this.$loading.hide();
						await this.$confirm('获取个人信息失败,请退出重试!',[{text:'知道了'}])
					})
				}).catch(async err=>{
					await this.$loading.hide();
					await this.$confirm('未获取到个人信息,请退出重试!',[{text:'知道了'}])
				})
			}
		}
	}
};
</script>
<style lang="scss" scoped></style>
