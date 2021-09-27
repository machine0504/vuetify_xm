<template>
	<v-container id="content" class="page-login" fluid>
		<v-container>
			<v-row class="applogo1" justify="center">
				<!-- <img src="@/assets/applogo1.gif" style="width: 100%;"/> -->
				<!-- <v-img v-if="!isBaoJi" src="@/assets/applogo1.gif"></v-img> -->
			</v-row>
			<v-form ref="form" lazy-validation v-model="valid">
				<v-row>
					<v-col cols="12"><v-text-field prepend-icon="mdi-account" name="login" v-model="username" :rules="usernameRules" label="账号" color="#9575cd"></v-text-field></v-col>
				</v-row>
				<v-row>
					<v-col cols="12">
						<v-text-field
							prepend-icon="mdi-lock"
							v-model="password"
							:rules="passwordRules"
							name="password"
							label="密码"
							color="#9575cd"
							:append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
							:type="pasShow ? 'text' : 'password'"
							@click:append="pasShow = !pasShow"
							@click:prepend="websocketFn"
						></v-text-field>
					</v-col>
				</v-row>
				<v-row v-if='isChongQing'>
					<v-col cols="12" style="display:flex">
						<v-text-field
						dense
						prepend-icon="mdi-whatsapp"
						placeholder="请输入验证码"
						color="#9575cd"
						v-model="code"
						:rules="Cardrules"
						:maxlength="6"
						:counter="6"
						style="width:60%"
						></v-text-field>
						<v-btn
						depressed
						style="color:#fff"
						:disabled="!check_phone || !canSendCode"
						color="#64B5F6"
						ripple
						@click="sendCode"
						>{{noteCodeText}}</v-btn>
					</v-col>
				</v-row>
				<!-- <v-row>
					<v-col cols="12">
						<v-text-field prepend-icon="mdi-barcode-scan" v-model="imgcode" :rules="imgcodeRules" label="验证码" color="#9575cd">
							<template v-slot:append>
								<v-img class="bit-code-img" height="40" width="140" @click="getCodeFn" :src="codeUrl"></v-img>
							</template>
						</v-text-field>
					</v-col>
				</v-row> -->
			</v-form>
			<v-row justify="space-between">
				<v-btn text @click="goPage">注册账号</v-btn>
				<a :href="downUrl" download style="text-decoration: none; display: flex; align-items: center" v-if="!cordovash && downUrl">安卓app下载</a>
				<v-btn text @click="forgetPassworld">忘记密码</v-btn>
			</v-row>
			<v-row class="mt-6" justify="center"><v-btn class="ma-2" ripple large min-width="250" color="#64B5F6" style="color:#fff" @click="loginTab">登录</v-btn></v-row>
			<v-row justify="center"  v-if='!isChongQing'><v-btn outlined color="#0099e1" ripple large min-width="250" center @click="dialog = true">其它登录方式</v-btn></v-row>
			<v-dialog v-model="dialog" width="70%">
				<v-card>
					<!-- <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text color="primary">刷脸登录</v-btn>
            <v-spacer></v-spacer>
          </v-card-actions>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text color="primary" @click="finger">指纹登录</v-btn>
            <v-spacer></v-spacer>
          </v-card-actions> -->
					<v-card-actions @click="yanzhen">
						<v-spacer></v-spacer>
						<v-btn text color="primary">短信登录</v-btn>
						<v-spacer></v-spacer>
					</v-card-actions>
				</v-card>
			</v-dialog>
		</v-container>
		<v-container v-if="dqCity">
			<div class="city-div">
				<span>当前城市：</span>
				<a
					style="
						text-decoration: none;
						display: flex;
						align-items: center;
						color: #1976d2;
					"
					@click="showOverlayCity"
				>
					{{ dqCity }}
					<v-icon size="24" style="color: #1976d2">mdi-chevron-down</v-icon>
				</a>
			</div>
		</v-container>
	</v-container>
</template>
<script>
// import {http} from '@/common/http'
import { loginApi,ChongQingLogin } from '../../apis/login-login';
export default {
	inject: ['showOverlayCity', 'hideOverlayCity'],
	data() {
		return {
			isBaoJi: window.baseConfig.versionType.indexOf('宝鸡') != -1,
			isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			hasCordova: false,
			dialog: false,
			valid: true,
			username: '',
			pasShow: false,
			usernameRules: [v => !!v || '账号不能为空'],
			password: '',
			passwordRules: [v => !!v || '密码不能为空'],
			imgcode: '',
			imgcodeRules: [v => !!v || '验证码不能为空'],
			Cardrules: [v => !!v || "验证码不能为空"],
            code: "",
			//接口返回参数
			userid: 0,
			cordovash: true,
			downUrl: '',
			//点击次数
			clickNum: 0,
			//
			versionType: window.baseConfig.versionType,
			imgcodeuuid:'',
			codeUrl: '',
            uuid:'',
			noteCodeText: "点击获取", //获取验证码按钮的文字
		};
	},
	created() {
		if (window.baseConfig.versionUrl) {
			this.$http.get(window.baseConfig.versionUrl).then(res => {
				this.downUrl = res.downUrl;
				this.$loading.hide();
			});
		} else {
			this.$loading.hide();
		}
		this.ifLogined();
		this.cordovash = this.$app();
	},
	computed: {
		dqCity() {
			return window.baseConfig.versionType;
		},
		//检查能否发送短信验证码
		canSendCode() {
		    return this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取";
		},
		 //检查手机号是否输入正确或后台验证手机号是否能够注册
		check_phone() {
		     return /^1[3456789]\d{9}$/.test(this.username);
        },
	},
	mounted() {
		if (window.cordova) {
			this.hasCordova = true;
		}
	},
	methods: {
		//滑动验证
		async success() {
			this.$refs.verify.reset();
			try {
				await loginApi({
					account: this.username,
					password: this.password
				})
					.then(async res => {
						//密码过期
						if (JSON.parse(res).mes) {
							await this.$confirm(JSON.parse(res).mes, [
								{
									text: '知道了',
									onPress: async () => {
										let deviceNo = localStorage.getItem('deviceNo');
										let deviceType = localStorage.getItem('deviceType');
										await this.$bit.storage.clear();
										await this.$bit.session.clear();
										await this.$bit.storage.setItem('deviceNo', deviceNo);
										await this.$bit.storage.setItem('deviceType', deviceType);
										await this.$bit.storage.setItem('isLogin', true);
										await this.$bit.storage.setItem('isToken', JSON.parse(res).token);
										let isLogin = Boolean(localStorage['isLogin']);
										this.$store.commit('isLogin', isLogin);
										this.$store.commit('isToken', JSON.parse(res).token);
										//依据本地配置参数，跳转不同首页
										//登陆之后 有目标路由就跳往目标路由
										//获取用户信息
										await this.$api.getGrInfo().then(async res => {
											//存到vuex
											res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
											await this.$store.commit('userInfo/set', res);
											this.$router.push('/user/resetpassword');
										});
									}
								}
							]);
						} else {
							let deviceNo = localStorage.getItem('deviceNo');
							let deviceType = localStorage.getItem('deviceType');
							await this.$bit.storage.clear();
							await this.$bit.session.clear();
							await this.$bit.storage.setItem('deviceNo', deviceNo);
							await this.$bit.storage.setItem('deviceType', deviceType);
							await this.$bit.storage.setItem('isLogin', true);
							await this.$bit.storage.setItem('isToken', JSON.parse(res).token);
							let isLogin = Boolean(localStorage['isLogin']);
							this.$store.commit('isLogin', isLogin);
							this.$store.commit('isToken', JSON.parse(res).token);
							//依据本地配置参数，跳转不同首页
							//登陆之后 有目标路由就跳往目标路由
							//获取用户信息
							await this.$api.getGrInfo().then(async res => {
								//存到vuex
								res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
								await this.$store.commit('userInfo/set', res);
								if (this.$route.query._id) {
									this.userid = res.userid;
									this.$router.replace(`/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`);
								} else {
									this.$router.replace('/index');
								}
							});
						}
					})
					.catch(err => {
						
					});
			} catch (e) {
				alert(e);
			}
		},
		websocketFn() {
			if (this.versionType.indexOf('重庆') == -1) {
				this.clickNum++;
				if (this.clickNum < 3) {
					return;
				}
				this.$router.replace('/websocket');
			}
		},
		async ifLogined() {
			let Cordova = window.cordova;
			if (Cordova) {
				//只在自己的APP上进行记住密码
				let isToken = this.$bit.storage.getItem('isToken');
				if (isToken) {
					await this.$api
						.getGrInfo()
						.then(async res => {
							res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
							await this.$store.commit('userInfo/set', res);
							await this.$router.replace('/index');
						})
						.catch(err => {
							console.log(err);
						});
				} else {
					await this.$bit.storage.clear();
					await this.$bit.session.clear();
				}
			}
		},
		yanzhen() {
			this.$router.push('checking');
		},
		finger() {
			this.$router.push('finger');
		},
		async loginTab(){
			if( this.isChongQing){
                this.chongQingLogin()
			}else{
                this.testapi()
			}
		},
		async chongQingLogin(){
			if (this.$refs.form.validate()){
				this.$loading.show()
				await ChongQingLogin({
					account: this.username,
					password: this.password,
					code:this.code,
					uuid:this.uuid
				}).then(async res=>{
				   	//密码过期
						if (JSON.parse(res).mes) {
							await this.$confirm(JSON.parse(res).mes, [
								{
									text: '知道了',
									onPress: async () => {
										let deviceNo = localStorage.getItem('deviceNo');
										let deviceType = localStorage.getItem('deviceType');
										await this.$bit.storage.clear();
										await this.$bit.session.clear();
										await this.$bit.storage.setItem('deviceNo', deviceNo);
										await this.$bit.storage.setItem('deviceType', deviceType);
										await this.$bit.storage.setItem('isLogin', true);
										await this.$bit.storage.setItem('isToken', JSON.parse(res).token);
										let isLogin = Boolean(localStorage['isLogin']);
										this.$store.commit('isLogin', isLogin);
										this.$store.commit('isToken', JSON.parse(res).token);
										//依据本地配置参数，跳转不同首页
										//登陆之后 有目标路由就跳往目标路由
										//获取用户信息
										this.$loading.show()
										await this.$api.getGrInfo().then(async res => {
											//存到vuex
											res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
											await this.$store.commit('userInfo/set', res);
											this.$router.push('/user/resetpassword');
										});
									}
								}
							]);
						} else {
							let deviceNo = localStorage.getItem('deviceNo');
							let deviceType = localStorage.getItem('deviceType');
							await this.$bit.storage.clear();
							await this.$bit.session.clear();
							await this.$bit.storage.setItem('deviceNo', deviceNo);
							await this.$bit.storage.setItem('deviceType', deviceType);
							await this.$bit.storage.setItem('isLogin', true);
							await this.$bit.storage.setItem('isToken', JSON.parse(res).token);
							let isLogin = Boolean(localStorage['isLogin']);
							this.$store.commit('isLogin', isLogin);
							this.$store.commit('isToken', JSON.parse(res).token);
							//依据本地配置参数，跳转不同首页
							//登陆之后 有目标路由就跳往目标路由
							//获取用户信息
							this.$loading.show()
							await this.$api.getGrInfo().then(async res => {
								//存到vuex
								res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
								await this.$store.commit('userInfo/set', res);
								if (this.$route.query._id) {
									this.userid = res.userid;
									this.$router.replace(`/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`);
								} else {
									this.$router.replace('/index');
								}
							});
						}
				})
			}
		},
		async testapi() {
			if (this.$refs.form.validate()) {
				await loginApi({
					account: this.username,
					password: this.password
				})
					.then(async res => {
						
						//密码过期
						if (JSON.parse(res).mes) {
							await this.$confirm(JSON.parse(res).mes, [
								{
									text: '知道了',
									onPress: async () => {
										let deviceNo = localStorage.getItem('deviceNo');
										let deviceType = localStorage.getItem('deviceType');
										await this.$bit.storage.clear();
										await this.$bit.session.clear();
										await this.$bit.storage.setItem('deviceNo', deviceNo);
										await this.$bit.storage.setItem('deviceType', deviceType);
										await this.$bit.storage.setItem('isLogin', true);
										await this.$bit.storage.setItem('isToken', JSON.parse(res).token);
										let isLogin = Boolean(localStorage['isLogin']);
										this.$store.commit('isLogin', isLogin);
										this.$store.commit('isToken', JSON.parse(res).token);
										//依据本地配置参数，跳转不同首页
										//登陆之后 有目标路由就跳往目标路由
										//获取用户信息
										await this.$api.getGrInfo().then(async res => {
											//存到vuex
											res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
											await this.$store.commit('userInfo/set', res);
											this.$router.push('/user/resetpassword');
										});
									}
								}
							]);
						} else {
							let deviceNo = localStorage.getItem('deviceNo');
							let deviceType = localStorage.getItem('deviceType');
							await this.$bit.storage.clear();
							await this.$bit.session.clear();
							await this.$bit.storage.setItem('deviceNo', deviceNo);
							await this.$bit.storage.setItem('deviceType', deviceType);
							await this.$bit.storage.setItem('isLogin', true);
							await this.$bit.storage.setItem('isToken', JSON.parse(res).token);
							let isLogin = Boolean(localStorage['isLogin']);
							this.$store.commit('isLogin', isLogin);
							this.$store.commit('isToken', JSON.parse(res).token);
							//依据本地配置参数，跳转不同首页
							//登陆之后 有目标路由就跳往目标路由
							//获取用户信息
							await this.$api.getGrInfo().then(async res => {
								//存到vuex
								res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
								await this.$store.commit('userInfo/set', res);
								if (this.$route.query._id) {
									this.userid = res.userid;
									this.$router.replace(`/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`);
								} else {
									this.$router.replace('/index');
								}
							});
						}
					})
					.catch(er => {
						
					});
			}
		},
		goPage() {
			this.showOverlayCity('/register');
			//this.$router.replace("/register");
		},
		forgetPassworld() {
			this.$router.push('/forgetPassworld');
		},
		getCodeFn() {
			this.imgcodeuuid = this.$bit.uuid();
			this.codeUrl = window.baseConfig.baseUrl + '/sys/login/getvalicode?imgcodeuuid=' + this.imgcodeuuid;
		},
		//重庆获取短信验证码
		sendCode() {
			if (this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取") {
				//倒计时
				let num = 120;
				this.noteCodeText = num + "秒";
				this.timer = setInterval(() => {
				--num;
				if (num > 0) {
					let numStr = num > 9 ? num + "" : "0" + num;
					this.noteCodeText = numStr + "秒";
				} else {
					clearInterval(this.timer);
					this.noteCodeText = "重新获取";
				}
				}, 1000);
				this.$http
				.post("/v1/user/sendVerificationCode", {
					phone: this.username,
					type:"wjmm"
				})
				.then(res => {
					console.log(res);
					this.uuid = res;
				});
		    }
        },
	}
};
</script>
<style scoped>
.applogo1 {
	width: 55%;
	max-width: 250px;
	margin: 0 auto;
	padding-top: 24px;
}
#content {
	/* background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%); */
	height: 100%;
}
.page-login {
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
}
.city-div {
	display: flex;
	justify-content: center;
	align-items: center;
	flex-wrap: nowrap;
	margin-bottom: 10vh;
}
.bit-code-img {
	position: absolute;
	right: 1px;
	bottom: 3px;
}
</style>
