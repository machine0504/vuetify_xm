<template>
	<span></span>
</template>
<script>
// 忽略代码语法检查
/*eslint-disable*/
export default {
	components: {},
	data() {
		return {
			userInfo: {}
		};
	},
	async created() {
		if (sc.isYCSMT()) {
			//我的盐城平台
			await this.inite();
		} else {
			//其他平台
			this.$confirm("请从'我的盐城APP'进入。015HZJ", [{ text: '知道了', onPress: () => {} }]);
		}

		// this.ycsToken();
	},
	methods: {
		async inite() {
			// 进入页面首先调起用户授权
			// JSSDK初始化需要传入initCode，所以我们先获取initCode
			const initCode = await this.fetchInitCode();
			if (!initCode) return;
			sc.config({
				debug: false, // 是否开启调试模式,调用的所有 api 的返回值会在客户端 alert 出来
				appId: '9defdb75a1504f7390ff07c5ac180915', // 在统一 APP 开放平台服务器申请的 appId
				initCode
			});
			/*
			config 信息验证后会执行 ready 方法，所有需初始化接口调用都必须在 config 接口获得结果之后，config 是一个客户端的异步操作，所以如果需要在页面加载时就调用相关接口，则须把相关接口放在 ready 函数中调用来确保正确执行。
			这里我们把授权接口放到sc.ready函数中执行
			*/
			sc.ready(() => {
				sc.userAuth({ appId: '9defdb75a1504f7390ff07c5ac180915' }, res => {
					/*
						sc.userAuth会首先判断用户是否登录，若没有登录，则会主动调起登录窗口，无需在此调用 isLogin 和 login 接口
						*/
					if (res.code === 0) {
						//    用户同意授权
						const requestCode = res.data.requestCode;
						this.fetchUserInfo(requestCode).then(res => {
							// alert("fetchUserInfo8881");
							// alert(JSON.stringify(res));
							this.userInfo = res;
							this.loginInite();
							// 你自己的业务逻辑
						});
					} else {
						/*
						用户拒绝授权或其它失败情况
						code: -1 默认失败
						code: -10001    没有初始化JSSDK
						code: -10002    用户点击拒绝授权
						code: -10003    用户未登录
						*/
						console.warning(res.message);
					}
				});
			});
			sc.error(res => {
				console.error({ res });
			});
		},
		fetchUserInfo(requestCode) {
			let form = new FormData();
			form.append('requestCode', requestCode);
			return fetch(window.baseConfig.baseUrl + '/yancheng/getUserInfo', {
				method: 'POST',
				body: form
			})
				.then(res => {
					return res.json();
				})
				.then(data => {
					// alert("0000");
					// alert(JSON.stringify(data));
					return data;
				})
				.catch(err => {
					this.$confirm('登录出错了,请稍后重试。015HZJ', [
						{
							text: '知道了',
							onPress: () => {
								sc.close(); //退出当前 WebView
							}
						}
					]);
				});
		},
		fetchInitCode() {
			let form = new FormData();
			form.append('appId', '9defdb75a1504f7390ff07c5ac180915');
			form.append('DLSHI', window.dlshi ? window.dlshi : '');
			form.append('DLQX', window.dlqx ? window.dlqx : '');
			return fetch(window.baseConfig.baseUrl + '/yancheng/getInitCode', {
				method: 'POST',
				body: form
			})
				.then(res => {
					return res.json();
				})
				.then(data => {
					// alert("0000");
					// alert(JSON.stringify(data));
					return data.data.initCode;
				})
				.catch(err => {
					this.$confirm('出错了,请稍后重试。015HZJ', [
						{
							text: '知道了',
							onPress: () => {
								sc.close(); //退出当前 WebView
							}
						}
					]);
				});
		},
		async loginInite() {
			// alert("1");
			// alert(JSON.stringify(this.userInfo));
			let queObj;
			queObj = JSON.parse(JSON.stringify(this.$route.query));
			if (this.userInfo.data.token) {
				await this.$bit.storage.setItem('isLogin', true);
				await this.$bit.storage.setItem('isToken', this.userInfo.data.token);
				await this.$bit.storage.setItem('_fromLogin', '/third-login-ycs-mobile' + this.$bit.transformObjToUrl(this.$route.query));
				await this.$store.commit('isLogin', true);
				//存到vuex
				await this.$store.commit('userInfo/set', this.userInfo.data);
				let replaceUrl = '/user/myunit' + this.$bit.transformObjToUrl(queObj);
				//是否为单点登录标志
				sessionStorage.setItem('thirdLogin', 1);
				await this.$bit.router.replace(replaceUrl);
			} else if (this.userInfo.data.realNameStatus == 0 || this.userInfo.data.data.realNameStatus == 0) {
				//未实名
				await this.$confirm('未实名,请先进行实名。015HZJ', [
					{
						text: '知道了',
						onPress: () => {
							sc.close(); //退出当前 WebView
							return;
						}
					}
				]);
			} else {
				await this.$confirm('登录失败,请重新进入。015HZJ', [
					{
						text: '知道了',
						onPress: () => {
							sc.close(); //退出当前 WebView
							return;
						}
					}
				]);
			}

			// sc.faceCheck(
			// 	{
			// 	appId: '9defdb75a1504f7390ff07c5ac180915' // 政企号appid
			// 	}, (res) => {
			// 		const CODE = {
			// 			// 有效期内，⽆需拉起
			// 			VALID_TIME: 1,
			// 			// 成功调起⼈脸核验
			// 			SUCCESS: 0,
			// 			// 调起⼈脸核验失败
			// 			FAILED: -1,
			// 			// API不⽀持
			// 			NOT_SUPPORT: -2
			// 		}
			// 		if (res.code === CODE.SUCCESS) {
			// 			// ⼈脸核验成功
			// 			alert("⼈脸核验成功")
			// 		} else if (res.code === CODE.VALID_TIME) {
			// 			// 已⼈脸核验，且在有效期内
			// 			alert("已⼈脸核验，且在有效期内")
			// 		} else {
			// 			// 其他情况
			// 			alert("其他情况")
			// 		}
			// 		alert("res11")
			// 		alert(JSON.stringify(res))
			// 	}
			// )
		}
	}
};
</script>
<style lang="scss" scoped></style>
