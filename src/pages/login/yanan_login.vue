<template>
    <div class="wrap" :class="$bit.deviceType == 'Mobile'?'mwrap':'pwrap'">
        <!-- 新增延安特色顶部装饰 -->
        <!-- <div class="yanan-header">
            <img src="../../assets/yanan/red_flag.png" class="red-flag">
            <h2 class="slogan">红色圣地 · 数字延安</h2>
        </div> -->
        <!-- 新增不动产统一标识 -->
        <div class="property-logo">
            <img src="../../assets/bdcLogo.png" alt="不动产统一标识">
        </div>
        <!-- 新增标题 -->
        <div class="yanan-title">
            <div class="title-text">延安市不动产一体化系统</div>
            <div class="title-decoration"></div>
        </div>
        <v-container :fluid="$bit.deviceType == 'Mobile'?true:false" style="position:relative;max-width:600px">
            <!-- 修改顶部文字样式 -->
            <div class="top_content">
                <template v-if="$bit.deviceType == 'Mobile'">
                <div><span class="dl_text yanan-red-text">用户登录</span></div>
                <div style="position:absolute;right:12px">
                    <span class="zc_text yanan-link" @click="register">账号注册</span>
                </div>
                </template>
            </div>
            <!-- 添加延安标志 -->
            <!-- <div class="yanan-logo">
                <img src="../../assets/yanan/zhengwu.jpeg" alt="延安政务">
            </div> -->
            <div class="aside_content">
                <!-- <div class="img_logo">
                    <img src="../../assets/cq/new_login/logo.svg" alt="">
                </div>
                <div class="text_logo">
                    一体化
                </div> -->
            </div>
            <!-- 修改表单样式 -->
            <v-form ref="form" lazy-validation v-model="valid" class="yanan-form compact-for">
                <v-row>
                <v-col cols="12">
                    <!-- 修改输入框样式 -->
                    <v-text-field
                    class="yanan-input"
                    v-model="username"
                    placeholder="请输入手机号"
                    prepend-inner-icon="mdi-cellphone-android"
                    filled
                    rounded
                    dense
                    color="#D32F2F"
                    background-color="#fff"
                    :rules="usernameRules"
                    ></v-text-field>

                    <!-- 修改密码输入框 -->
                    <v-text-field
                    class="yanan-input"
                    v-model="password"
                    placeholder="请输入密码"
                    prepend-inner-icon="mdi-lock"
                    filled
                    rounded
                    dense
                    color="#D32F2F"
                    background-color="#fff"
                    :rules="passwordRules"
                    :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'" 
                    :type="pasShow ? 'text' : 'password'"
                    ></v-text-field>
                </v-col>
                </v-row>
            </v-form>
            <template v-if="$bit.deviceType == 'Mobile'">
                <div class="ad_pas">
                    <div class="forget_pas">
                        <span @click="forgetPassworld">忘记密码</span>
                    </div>
                </div>
            </template>
            <template v-else>
                <div class="pc_ad_pas">
                    <div class="android_app">
                        <a :href="downUrl" download v-if="!cordova && downUrl">安卓下载</a>
                    </div>
                    <div class="register_zh">
                        <span @click="register">注册账号</span>
                    </div>
                    <div class="forget_pas">
                        <span @click="forgetPassworld">忘记密码</span>
                    </div>
                </div>
            </template>
             <!-- 修改底部登录方式 -->
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn yanan-red-btn" @click="login">立即登录</button>
                </div>
                
                <div class="qt yanan-other-login">
                    <div class="slide yanan-line"></div>
                    <template v-if="$bit.deviceType == 'Mobile'">
                        <div class="m_qtlogin">快捷登录</div>
                    </template>
                    <template v-else>
                        <div class="p_qtlogin">快捷登录</div>
                    </template>
                    <div class="slide yanan-line"></div>
                </div>
                <div class="message">
                    <img src="../../assets/cq/new_login/短信.svg" alt="" @click="dxlogin">
                    <img src="../../assets/cq/new_login/facelogin.svg" alt="" @click="facelogin" style="margin-left:20px;" v-if="cordova">
                    <img src="../../assets/cq/new_login/延安第三方登录.svg" alt="陕西政务服务网登录" @click="toYananThirdLogin" style="margin-left:20px;" v-if="isYanan">
                </div>
                <!-- 新增政务链接 -->
                <template v-if="$bit.deviceType == 'PC'">
                    <div class="yanan-gov-links">
                        <a href="http://zrzy.yanan.gov.cn" target="_blank">延安市自然资源局</a>
                        <a href="http://www.yanan.gov.cn" target="_blank">延安市人民政府</a>
                    </div>
                    <div class="construction-info">
                        <p>建设单位：延安市不动产登记服务中心 咨询电话：0911-2162606</p>
                        <p>技术单位：西安必特思维软件技术有限公司</p>
                    </div>
                </template>
                <!-- 新增底部链接和信息 -->
                <!-- <div class="yanan-footer-links">
                    <div class="gov-links">
                        <a href="http://zrzy.yanan.gov.cn" target="_blank">延安市自然资源局</a>
                        <span class="divider">|</span>
                        <a href="http://www.yanan.gov.cn" target="_blank">延安市人民政府</a>
                    </div>
                    <div class="construction-info">
                        <p>建设单位：延安市不动产登记服务中心 咨询电话：0911-2162606</p>
                        <p>技术单位：西安必特思维软件技术有限公司</p>
                    </div>
                </div> -->
                <template v-if="dqCity&&$bit.deviceType == 'Mobile'">
                    <div class="city_wrap">
                        <div class="city">
                            <span style="color:#fff">当前城市:</span>
                            <a @click="showOverlayCity" class="dqcity">{{ dqCity }}
                                <v-icon size="24" style="color: #1976d2">mdi-chevron-down</v-icon>
                            </a>
                        </div>
                    </div>
                </template>
            </div>
        </v-container>
    </div>
</template>
<script>
import { loginApi,ChongQingLogin } from '../../apis/login-login';
export default {
    inject: ['showOverlayCity', 'hideOverlayCity'],
    data(){
        return{
            pasShow: false,
            valid:true,
            usernameRules: [v => !!v || '手机号不能为空'],
            passwordRules: [v => !!v || '密码不能为空'],
            coderules: [v => !!v || "验证码不能为空"],
			versionType:window.baseConfig.versionType,
            isBaoJi: window.baseConfig.versionType.indexOf('宝鸡') != -1,
            isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
            isYanan: window.baseConfig.versionType.indexOf('延安') != -1,
            username:'',
            password:'',
            code:'',
            uuid: '',
            suffix:false,
            codeText:'',
            //点击次数
            clickNum: 0,
            //下载地址
            downUrl: '',
            cordova:false,
            timer:null,
            isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
        }
    },
    created(){
        //跳转苏服办 =>应用压缩包上传的方式
        //1.mobile 2.连云港或者盐城 3.不存在third-login 4.不存在cordova =>表示是苏服办登录
        // if(this.$bit.deviceType != 'PC' && (this.versionType.indexOf('连云港')!=-1||this.versionType.indexOf('盐城')!=-1) && window.location.href.indexOf('third-login')==-1 && !window.cordova){
        //     this.$router.push('/third-login-jszw-mobile')
        // }
        //判断缓存里面是否存有当前的dlzh
        if(this.$bit.storage.getItem('dlzh')){
            if(JSON.parse(this.$bit.storage.getItem('dlzh'))){
                this.username = this.$bit.storage.getItem('dlzh')
            }
        }
        if(window.cordova){
            this.cordova=true
        }
        if (window.baseConfig.versionUrl) {
            this.$http.get(window.baseConfig.versionUrl).then(res => {
                this.downUrl = res.downUrl;
                this.$loading.hide();
            });
        } else {
            this.$loading.hide();
        }
        this.appAddPas();
    },
    computed:{
        dqCity() {
            return window.baseConfig.versionType;
        },
    },
    methods:{
        //注册
        register(){
            this.showOverlayCity('/register');
        },
        //登录
        login(){
            if (this.$refs.form.validate()) {
                if (this.isChongQing) {
                    this.cqLogin()
                } else {
                    this.noCqLogin()
                }
            }
        },
        //不是重庆登录
        async noCqLogin(){
            await loginApi({
                account: this.username,
                password: this.password
            }).then(async res => {
                //密码过期
                let deviceNo = localStorage.getItem('deviceNo');
                let deviceType = localStorage.getItem('deviceType');
                await this.$bit.storage.clear();
                await this.$bit.session.clear();
                await this.$bit.storage.setItem('dlzh', this.username)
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
            })
            .catch(err => {
                if (err == '密码已失效请修改您的密码') {
                this.$router.push('/forgetPassworld')
                }
            });
        },
        //重庆登录
        async cqLogin(){
            this.$loading.show()
            await ChongQingLogin({
                account: this.username,
                password: this.password,
                code: this.code,
                uuid: this.uuid
            }).then(async res => {
            //密码过期
                if (JSON.parse(res).mes) {
                    this.$confirm(JSON.parse(res).mes, [
                        {
                        text: '知道了',
                        onPress: async () => {
                            let deviceNo = localStorage.getItem('deviceNo');
                            let deviceType = localStorage.getItem('deviceType');
                            await this.$bit.storage.clear();
                            await this.$bit.session.clear();
                            await this.$bit.storage.setItem('dlzh', this.username)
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
                    } else if(JSON.parse(res).token.indexOf('失败')<0) {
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
                }else{
                    this.$message.error('登录失败,请检查您的验证码或密码是否正确!')
                }
            })
        },
        //发送验证码
        sendCode(){
            //倒计时
            let num = 120;
            this.codeText = num + "秒";
            this.suffix=true
            this.timer = setInterval(() => {
            --num;
            if (num > 0) {
                let numStr = num > 9 ? num + "" : "0" + num;
                this.codeText = numStr + "秒";
            } else {
                clearInterval(this.timer);
                this.codeText = "";
                this.suffix=false
            }
            }, 1000);
            this.$http.post("/v1/user/sendVerificationCode", {
                phone: this.username,
                type: "wjmm"
            }).then(res => {
                this.uuid = res;
            }).catch(err=>{
                clearInterval(this.timer);
                this.codeText = "";
                this.suffix=false
            });
        },
        //信息公示
        goPlatformService() {
            this.$router.push('/service_platform');
        },
        //验证码登录
        dxlogin() {
            this.$router.push('checking');
        },
        //人脸识别登录
        facelogin(){
            this.$router.push('facelogin')
        },
        //渝快办PC登录
        ykbLogin(){
            let gotoUrl=`${window.baseConfig.baseUrl.replace("ii-ui","ii/#/")}third-login-ykb-pc`
            window.location.href=`https://113.207.121.50:18183/sso/login?utype=0&client_id=Z8LQYKLHD&goto=${gotoUrl}`
        },
        //延安第三方登录
        toYananThirdLogin(){
            this.$router.push('/third-login-yanan-mobile');
        },
        //宝鸡第三方登录
        toBaojiThirdLogin(){
            this.$router.push('/third-login-bj-pc');
        },
        //忘记密码
        forgetPassworld() {
            this.$router.push('/forgetPassworld');
        },
        //只在app记住密码
        async appAddPas() {
            let Cordova = window.cordova;
            if (Cordova) {
                //只在自己的APP上进行记住密码
                let isToken = this.$bit.storage.getItem('isToken');
                if (isToken) {
                await this.$api.getGrInfo().then(async res => {
                    res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
                    await this.$store.commit('userInfo/set', res);
                    await this.$router.replace('/index');
                    }).catch(err => {
                        console.log(err);
                    });
                } else {
                    await this.$bit.storage.clear();
                    await this.$bit.session.clear();
                }
            }
        },
        //开启websocket
        websocketFn() {
            if (!this.isChongQing) {
                this.clickNum++;
                if (this.clickNum < 3) {
                    return;
                }
                this.$router.replace('/websocket');
            }
        },
				//安徽政务网登录
				ahzwwlogin(){
					let tlLoginUrl = 'http://yth.tlsbdc.cn/ii-ui/ahtl/tyrz?callback=' + encodeURIComponent(window.location.origin+'/ii/#/third-login-tls-pc-zww');
					window.location.replace(tlLoginUrl);
				}
    }
}
</script>
<style lang="scss" scoped>
/* 主色调 */
$yanan-red: #c62f2f;
$yanan-dark-red: #a51f1f;
$yanan-bg: #fff5f5;
/* 新增不动产标识样式 */
.property-logo {
    position: absolute;
    top: 20px;
    left: 20px;
    z-index: 999;
    img {
        height: 40px;
        @media (max-width: 768px) {
            height: 30px;
        }
    }
}
/* 新增标题样式 */
.yanan-title {
    position: absolute;
    top: 15%;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    z-index: 100;

    .title-text {
        font-family: '华文行楷', cursive;  /* 使用书法字体 */
        font-size: 2.5rem;
        color: #c62f2f;  /* 延安红主色 */
        text-shadow: 2px 2px 4px rgba(198, 47, 47, 0.3);
        position: relative;
        display: inline-block;
        padding: 0 20px;
        background: linear-gradient(to right, #fff 20%, #ffe8e8 50%, #fff 80%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: titleGlow 2s ease-in-out infinite alternate;

        @media (max-width: 768px) {
            font-size: 1.8rem;
            padding: 0 15px;
        }
    }

    .title-decoration {
        height: 4px;
        background: linear-gradient(to right, 
            transparent 10%,
            #c62f2f 40%,
            #c62f2f 60%,
            transparent 90%
        );
        margin: 8px auto;
        width: 120%;
        border-radius: 2px;
        box-shadow: 0 2px 4px rgba(198, 47, 47, 0.2);
    }

    @keyframes titleGlow {
        from {
            text-shadow: 2px 2px 4px rgba(198, 47, 47, 0.3);
        }
        to {
            text-shadow: 3px 3px 6px rgba(198, 47, 47, 0.5),
                        -1px -1px 2px rgba(255, 255, 255, 0.8);
        }
    }
}
/* 新增底部链接样式 */
// .yanan-footer-links {
//     position: fixed;
//     bottom: 20px;
//     width: 100%;
//     text-align: center;
//     color: #666;

//     .gov-links {
//         margin-bottom: 10px;
//         a {
//             color: $yanan-red;
//             font-size: 14px;
//             margin: 0 15px;
//             text-decoration: none;
//             &:hover {
//                 text-decoration: underline;
//             }
//         }
//         .divider {
//             color: #ccc;
//         }
//     }

//     .construction-info {
//         font-size: 12px;
//         line-height: 1.5;
//         p {
//             margin: 4px 0;
//         }
//         @media (max-width: 768px) {
//             font-size: 10px;
//         }
//     }
// }

/* 调整原有登录框高度 */
.yanan-input ::v-deep .v-input__control {
    height: 45px !important;
}
/* 延安红色主题 */
.yanan-theme {
  --primary-red: #D32F2F;
  --secondary-red: #B71C1C;
  --background-red: #FFF3F3;
}
/* 新增延安特色样式 */
.yanan-header {
  position: relative;
  height: 80px;
  .red-flag {
    width: 100%;
    height: 80px;
    object-fit: cover;
  }
  .slogan {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: white;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
  }
}
.yanan-form {
  background: rgba(255,255,255,0.9);
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(211,47,47,0.1);
}

.yanan-red-btn {
  background: linear-gradient(135deg, var(--primary-red), var(--secondary-red)) !important;
  border-radius: 25px !important;
  font-size: 18px !important;
  letter-spacing: 2px !important;
  &:hover {
    transform: scale(1.05);
    transition: all 0.3s ease;
  }
}

.yanan-gov-links {
  margin-top: 20px;
  text-align: center;
  a {
    color: var(--primary-red);
    margin: 0 15px;
    font-size: 14px;
    &::before {
      content: "✦";
      margin-right: 5px;
    }
  }
}
.construction-info {
    font-size: 12px;
    line-height: 1.5;
    text-align: center;
    p {
        margin: 4px 0;
    }
    @media (max-width: 768px) {
        font-size: 10px;
    }
}

.yanan-other-login {
  .yanan-line {
    background: var(--primary-red) !important;
    height: 2px !important;
  }
  .p_qtlogin {
    color: var(--primary-red) !important;
    font-weight: bold;
  }
  .m_qtlogin {
    color: #fff !important;
    font-weight: bold;
  }
}

.yanan-captcha {
  display: flex;
  align-items: center;
  .captcha-img {
    height: 40px;
    margin-left: 10px;
    border: 1px solid var(--primary-red);
    border-radius: 4px;
  }
}
.mwrap{
    background: url('../../assets/yanan/mobile_bg1.png') no-repeat center/cover;
}
.pwrap{
    background: url('../../assets/yanan/pc_bg2.png') no-repeat center/cover;
}
.wrap{
    width:100%;
    height:100vh;
    overflow: hidden;
    .top_content{
        width: 100%;
        height: 5vh;
        display: flex;
        justify-content: center;
        align-items: center;
        .dl_text{
            width: 80px;
            font-size: 20px;
            font-family: PingFang SC-Regular, PingFang SC;
            font-weight: 600;
            color: #fff;
            letter-spacing: 3px;
        }
        .zc_text{
            width: 48px;
            font-family: PingFang SC-Regular, PingFang SC;
            font-weight: 400;
            color: #fff;
            letter-spacing: 2px;
            font-size: 14px;
            cursor: pointer;
        }
    }
    .aside_content{
        width: 100%;
        height:25vh;
        display: flex;
        align-items: center;
        justify-content: center;
        .img_logo{
            margin-right: 14px;
        }
        .text_logo{
            font-size: 50px;
            font-family: PangMenZhengDao-Regular, PangMenZhengDao;
            font-weight: 400;
            color: #3B94FF;
        }
    }
    .cq_main_content{
        width: 100%;
        height: 30vh;
    }
    .nocq_main_content{
        width: 100%;
        height: 25vh;
    }
    .ad_pas{
        width: 100;
        height: 5vh;
        display:flex;
        .forget_pas{
            width: 100%;
            display:flex;
            justify-content: flex-end;
            span{
                font-family: PingFang SC-Regular, PingFang SC;
                font-weight: 400;
                color: #fff;
                letter-spacing: 1px;
                font-size: 14px;
                cursor: pointer;
                display:block;
            }
        }
    }
    .pc_ad_pas{
        width: 100;
        height: 5vh;
        display:flex;
        justify-content: space-between;
        .forget_pas{
            span{
                font-family: PingFang SC-Regular, PingFang SC;
                font-weight: 600;
                color: #fff;
                letter-spacing: 1px;
                font-size: 14px;
                cursor: pointer;
                display:block;
            }
        }
        .register_zh{
            span{
                font-family: PingFang SC-Regular, PingFang SC;
                font-weight: 600;
                color: #fff;
                letter-spacing: 1px;
                font-size: 14px;
                cursor: pointer;
                display:block;
            }
        }
         .android_app{
            a{
                text-decoration: none;
                display: flex;
                align-items: center;
                font-family: PingFang SC-Regular, PingFang SC;
                font-weight: 600;
                color: #fff;
                letter-spacing: 1px;
                font-size: 14px;
                cursor: pointer;
            }
        }
    }
    .footer_content{
        width: 100%;
        height: 40vh;
        .btn_wrap{
            display: flex;
            justify-content: center;
            height:8vh;
            .btn{
                width: 100%;
                max-width: 400px;
                height: 50px;
                background: linear-gradient(135deg, $yanan-red, $yanan-dark-red)!important;
                border-radius: 25px 25px 25px 25px;
                opacity: 1;
                color: #FFFFFF;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
                transition: all 0.3s ease;
            }
        }
        .qt{
            display: flex;
            align-items: center;
            justify-content: center;
            margin-top: 8vh;
            height:2vh;
            .slide{
                width: 30%;
                height: 1px;
                background: #cccccc;
            }
            .qtlogin{
                width: 40%;
                color: #666666;
                height: 20px;
                line-height: 20px;
                text-align: center;
            }
        }
        .message{
            height: 4vh;
            margin-top: 2vh;
            display: flex;
            justify-content: center;
            cursor: pointer;
            img{
                display: block;
				margin:0 5px;
            }
        }
        .city_wrap{
            margin-top: 4vh;
            .city{
                display: flex;
                justify-content: center;
                align-items: center;
                flex-wrap: nowrap;
                .dqcity{
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    color: #1976d2;
                }
                .Platform{
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    color: #1976d2;
                    margin-left:20px;
                    cursor: pointer;
                }
            }
        }
    }
}
</style>
