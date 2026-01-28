<template>
	<div></div>
</template>
<script>
export default {
	data() {
		return {

		}
	},
	created() {
		this.$confirm('222', [{
			text: '知道了'
		}])
		// let queObj;
		// queObj = JSON.parse(JSON.stringify(this.$route.query));
		// this.bhlogin(queObj)
		this.bhLoginZgt()
	},
	//北海-珠城E登
	methods: {
		async bhlogin(queObj) {
			//单点登录
			let loginData = {};
			loginData.grlb = "用户";
			loginData.zjlb = "居民身份证";
			loginData.smrz = "1";
			loginData.grqch = queObj.grqch;
			loginData.lxdh = queObj.lxdh;
			loginData.zjhm = queObj.zjhm;
			loginData.DLSHI = window.dlshi ? window.dlshi : '';
			loginData.DLQX = window.dlqx ? window.dlqx : '';
			this.$bit.storage.clear();
			this.$bit.session.clear();
			this.$store.commit('isLogin', false);
			await this.$http.post('/signIn/bh/signIn', loginData).then(async res1 => {
				await this.$bit.storage.setItem('isLogin', true);
				await this.$bit.storage.setItem('isToken', res1.token);
				await this.$bit.storage.setItem('_fromLogin', '/third-login-bh-mobile' + this.$bit.transformObjToUrl(this.$route.query));
				await this.$store.commit('isLogin', true);
				//存到vuex
				await this.$api.getGrInfo().then(async (res2) => {
					//存到vuex
					res2.userinfo.dqdwlb = res2.dqdwlb[0].dwlb;
					await this.$store.commit("userInfo/set", res2);
					//北海根据情况 跳转不同链接
					//北海不动产app扫描进入一体化
					if (queObj.type == 'scan') {
						// console.log(this.$route.fullPath)
						// console.log(decodeURIComponent(this.$route.fullPath))
						// let scanurl=decodeURIComponent(this.$route.fullPath).split('scanurl=')[1]
						// console.log(scanurl)
						let replaceUrl = queObj.scanurl.replace(/~/g, '&')
						await this.$bit.router.replace(replaceUrl);
					}
					//跳转房屋列表页面
					else if (queObj.type == 'apply') {
						let replaceUrl = '/list_clf?ywxh=15991&sjly=bdcapp'
						await this.$bit.router.replace(replaceUrl);
					}
					//跳转办件查询界面
					else if (queObj.type == 'list') {
						let replaceUrl = '/list_history'
						await this.$bit.router.replace(replaceUrl);
					}
				})
			}).catch(async err => {
				await this.$loading.hide();
				await this.$confirm('获取个人信息失败,请退出重试。015HZJ', [{ text: '知道了' }])
			})
		},
		async bhLoginZgt() {
			setTimeout(() => {
				try {
					if (croods.load) {
						croods.load(() => {
							croods.customPlugin({
								action: "UserPlugin.login",
								params: {},
								success: function (res) {
									if (res.token && res.token != 'false') {
										console.log(res.token);
										this.$http.post('/beihai/zgt/login', {
											token: res.token
										}).then(res1 => {
											this.$bit.storage.setItem('isLogin', true);
											this.$bit.storage.setItem('isToken', res1.token);
											this.$store.commit('isLogin', true);
											//存到vuex
											this.$api.getGrInfo().then(async (res2) => {
												//存到vuex
												res2.userinfo.dqdwlb = res2.dqdwlb[0].dwlb;
												await this.$store.commit("userInfo/set", res2);
												await this.$bit.router.replace('/index');
											})
										})
									} else {
										this.$confirm("用户信息异常", [{ text: '知道了' }]);
									}
								},
								fail: function (msg) {
									this.$confirm("用户信息异常", [{ text: '知道了' }]);
								},
							});
						});
					} else {
						croods.customPlugin({
							action: "UserPlugin.login",
							params: {},
							success: function (res) {
								if (res.token) {
									console.log(res.token);
								} else {
									console.log("用户信息异常");
								}
							},
							fail: function (msg) {
								console.log("用户信息异常");
							},
						});
					}
				} catch (err) {
					this.$confirm(err, [{
						text: '知道了'
					}])
				}
			}, 50);
		}
	}
}
</script>