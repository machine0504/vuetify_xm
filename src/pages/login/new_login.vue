<template>
  <div class="final_wrap">
    <div @click="testClick" class="final_topimg">
      <img :src="topBannerImg" alt="" class="topimg" @load="resize_img">
    </div>
    <div class="final_select">
      <v-tabs v-model="tab"  fixed-tabs centered color="#2699FF" height="48px" @change="register">
        <v-tab :value="0">登录</v-tab>
        <v-tab :value="1">注册</v-tab>
      </v-tabs>
    </div>
    <div class="final_form">
        <v-container style="padding:0 24px">
            <v-form ref="form" lazy-validation v-model="valid" :class="isChongQing?'cq_main_content':'nocq_main_content'">
                <v-row>
                    <v-col cols="12">
                        <v-text-field
                            v-model="username"
                            placeholder="请输入手机号"
                            prepend-inner-icon="mdi-cellphone-android"
                            filled
                            rounded
                            dense
                            name="phone"
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="usernameRules"
                            @click:prepend-inner="consoleFn"
                        ></v-text-field>
                        <v-text-field
                            v-model="password"
                            placeholder="请输入密码"
                            prepend-inner-icon="mdi-lock"
                            filled
                            name="password"
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="passwordRules"
                            :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'" :type="pasShow ? 'text' : 'password'" 
                            @click:append="pasShow = !pasShow"
                            @click:prepend-inner="websocketFn"
                        ></v-text-field>
                        <template v-if="isChongQing">
                            <v-text-field
                                v-if="suffix"
                                v-model="code"
                                placeholder="请输入短信验证码"
                                prepend-inner-icon="mdi-android-messages"
                                filled
                                rounded
                                dense
                                color="#3B94FF"
                                background-color="#F6F7F9"
                                :suffix="codeText"
                            ></v-text-field>
                            <v-text-field
                                v-else
                                v-model="code"
                                placeholder="请输入短信验证码"
                                prepend-inner-icon="mdi-android-messages"
                                filled
                                rounded
                                dense
                                color="#3B94FF"
                                background-color="#F6F7F9"
                                :rules="coderules"
                                append-icon="mdi-email-send-outline"
                                @click:append="sendCode"
                            ></v-text-field>
                        </template>
                    </v-col>
                </v-row>
            </v-form>
            <div class="ad_pas">
                <div class="android_app">
                    <a :href="downUrl" download v-if="!cordova && downUrl&&versionType.indexOf('邢台') == -1" ref="downurl">安卓app下载</a>
                </div>
                <div class="forget_pas">
                    <span @click="forgetPassworld">忘记密码</span>
                </div>
            </div>
            <div class="footer_content">
                <div class="btn_wrap">
                    <button name="loginClick" class="btn" @click="login">登录</button>
                </div>
                <div class="qt"> 
                    <div class="slide"></div>
                    <div class="qtlogin">其它登录方式</div>
                    <div class="slide"></div>
                </div>
                <div class="message">
                    <img src="../../assets/cq/new_login/短信.svg" alt="" @click="dxlogin">
                    <img src="../../assets/cq/new_login/ah_zww.png" alt="" title="安徽政务网" @click="ahzwwlogin" v-if="versionType.indexOf('铜陵') != -1">
                    <img src="../../assets/cq/new_login/facelogin.svg" alt="" @click="facelogin" style="margin-left:20px;" v-if="cordova">
                    <img src="../../assets/cq/new_login/ykb.svg" alt="" @click="ykbLogin" style="margin-left:20px;" v-if="isChongQing&&$bit.deviceType == 'PC'">
                    <img src="../../assets/cq/new_login/延安第三方登录.svg" alt="陕西政务服务网登录" @click="toYananThirdLogin" style="margin-left:20px;" v-if="isYanan">
                    <img src="../../assets/cq/new_login/延安第三方登录.svg" alt="陕西政务服务网登录" @click="toBaojiThirdLogin" style="margin-left:20px;" v-if="isBaoJi">
                </div>
                <template v-if="dqCity">
                    <div class="city_wrap">
                        <div class="city">
                            <span @click="showOverlayCity">当前城市:</span>
                            <span @click="showOverlayCity" class="dqcity">{{ dqCity }}
                                <v-icon size="24" style="color: #1976d2">mdi-chevron-down</v-icon>
                            </span>
                            <!-- <span  v-if="!isBaoJi&&!isChongQing" @click="goPlatformService" class="Platform">信息公示/资料下载</span> -->
                        </div>
                    </div>
                </template>
            </div>
                        <!-- 新增图形验证码弹窗 -->
            <v-dialog 
                v-model="dialogVisible" 
                max-width="500"
                content-class="verify-dialog"
            >
                <v-card class="verify-card">
                <v-card-title class="dialog-title">
                    安全验证
                    <v-icon class="ml-2" color="#2699FF">mdi-shield-check</v-icon>
                </v-card-title>
                
                <v-card-text class="verify-content">
                    <!-- 验证码图片 -->
                    <div class="image-wrapper">
                    <v-img 
                        :src="imgUrl" 
                        class="verify-image"
                        @click="refreshImageCode"
                    >
                        <template v-slot:placeholder>
                        <v-row class="fill-height" justify="center" align="center">
                            <v-progress-circular indeterminate color="#2699FF"/>
                        </v-row>
                        </template>
                    </v-img>
                    <div class="refresh-hint">
                        <v-icon small color="#999">mdi-autorenew</v-icon>
                        <span>点击图片刷新验证码</span>
                    </div>
                    </div>

                    <!-- 输入框 -->
                    <v-text-field
                    v-model="imgCode"
                    outlined
                    placeholder="请输入图中的验证码"
                    color="#2699FF"
                    hide-details
                    class="verify-input"
                    @keyup.enter="handleVerifyCode"
                    >
                    <template v-slot:prepend-inner>
                        <v-icon color="#2699FF">mdi-image-filter-center-focus</v-icon>
                    </template>
                    </v-text-field>
                </v-card-text>

                <v-card-actions class="dialog-actions">
                    <v-btn 
                    depressed
                    color="#2699FF"
                    dark
                    class="action-btn"
                    @click="handleVerifyCode"
                    >
                    确认发送
                    </v-btn>
                    <v-btn 
                    text 
                    color="#999" 
                    class="action-btn"
                    @click="dialogVisible = false"
                    >
                    取消
                    </v-btn>
                </v-card-actions>
                </v-card>
            </v-dialog>
        </v-container>
    </div>
    <div class="final_footerimg" @click="showOverlayCity">
        <v-img :src="bottomBannerImg" width="100%" height="100%"></v-img>
    </div>
  </div>
</template>
<script>
import { loginApi, ChongQingLogin } from '../../apis/login-login'
export default {
  inject: ['showOverlayCity', 'hideOverlayCity'],
  data() {
    return {
      tab: 0,
      topBannerImg:require('../../assets/cq/new_login/final_mobile_login.png'),
      bottomBannerImg:require('../../assets/cq/new_login/final_mobile_login_footer.svg'),
        //
      pasShow: false,
      valid: true,
      usernameRules: [(v) => !!v || '手机号不能为空'],
      passwordRules: [(v) => !!v || '密码不能为空'],
      coderules: [(v) => !!v || '验证码不能为空'],
      versionType: window.baseConfig.versionType,
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡') != -1,
      isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      isYanan: window.baseConfig.versionType.indexOf('延安') != -1,
      username: '',
      password: '',
      code: '',
      uuid: '',
      suffix: false,
      codeText: '',
      //点击次数
      clickNum: 0,
      consoleNum: 0,
      //下载地址
      downUrl: '',
      cordova: false,
      timer: null,
      isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
      imgUrl:'',
      dialogVisible: false,
      imgCode: '', // 用户输入的图形验证码
    }
  },
  created() {
    if(this.$bit.deviceType == 'Mobile'){
        this.topBannerImg=require('../../assets/cq/new_login/final_mobile_login.png')
        this.bottomBannerImg=require('../../assets/cq/new_login/final_mobile_login_footer.svg')
    }else{
        this.topBannerImg=require('../../assets/cq/new_login/final_pc_login.png')
        this.bottomBannerImg=require('../../assets/cq/new_login/final_pc_login_footer.svg')
    }
    //判断缓存里面是否存有当前的dlzh
    if (this.$bit.storage.getItem('dlzh')) {
      if (JSON.parse(this.$bit.storage.getItem('dlzh'))) {
        this.username = this.$bit.storage.getItem('dlzh')
      }
    }
    if (window.cordova) {
      this.cordova = true
    }
    if (window.baseConfig.versionUrl) {
      this.$http.get(window.baseConfig.versionUrl).then((res) => {
        this.downUrl = res.downUrl
        this.$loading.hide()
      })
    } else {
      this.$loading.hide()
    }
    this.appAddPas()
  },
  computed: {
    dqCity() {
      return window.baseConfig.versionType
    },
  },
  methods: {
    refreshImageCode() {
        this.imgUrl = window.baseConfig.baseUrl + 
        `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.username)}&time=${Date.now()}`;
    },
    // 新增方法：处理验证码验证
    async handleVerifyCode() {
        if (!this.imgCode) {
            this.$message.error('请输入图形验证码');
            return;
        }
        try {
            // 这里需要根据实际情况验证图形验证码
            // 示例使用简单的非空验证，实际情况可能需要调用API验证
            if (this.imgCode) {
                this.dialogVisible = false;
                this.startCountdown();
                await this.sendSmsCode();
            }
        } catch (error) {
            console.error('验证码验证失败:', error);
            this.imgUrl += '&t=' + Date.now(); // 刷新验证码
        }
    },
    // 新增方法：获取图形验证码
    async getImageCode() {
        this.imgUrl = window.baseConfig.baseUrl + `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.username)}&time=${Date.now()}`;
    },
    // 新增方法：发送短信验证码（抽离原有逻辑）
    async sendSmsCode() {
        let encrypt={
            phone: this.username,
            type: "wjmm"
        }
        encrypt.requestTime=Date.now()
        encrypt.imgCode=this.imgCode
        let jsData=JSON.stringify(encrypt)
        encrypt=jsData
        //加密处理
        encrypt=this.$bit.sm2EncryptionFn(encrypt)
        this.$http.post("/v1/user/sendVerificationCode",{encrypt:encrypt}).then(res => {
            this.uuid = res;
        }).catch(err=>{
            clearInterval(this.timer);
            this.codeText = "";
            this.suffix=false
            this.dialogVisible=true
        });
    },
      // 新增方法：启动倒计时
    startCountdown() {
        let num = 120;
        this.codeText = num + "秒";
        this.suffix = true;
        this.timer = setInterval(() => {
            --num;
            if (num > 0) {
                this.codeText = num > 9 ? `${num}秒` : `0${num}秒`;
            } else {
            clearInterval(this.timer);
                this.codeText = "";
                this.suffix = false;
            }
        }, 1000);
    },
    testClick(){
      console.log('1111')
    },
    //获取图片加载完成事件
    resize_img(){
        let img=document.querySelector('.topimg')
        let realWidth = img.width; //储存图片实际宽度
        let realHeight = img.height; //储存图片实际高度
        let w=img.parentNode.offsetWidth
        let h=img.parentNode.offsetHeight
        this.$bit.resizeImg(realWidth,realHeight,w,h).then(res=>{
            //重新定位图片
            img.style.cssText="position:absolute;top:"+-res.o.off_t+"px;left:"+-res.o.off_l+"px;width:"+res.n.w+"px;height:"+res.n.h+"px;";
        })
    },
    //注册
    register() {
        if(this.tab==1){
            this.showOverlayCity('/register')
        }
    },
    //登录
    login() {
      if (this.$refs.form.validate()) {
        if (this.isChongQing) {
          this.cqLogin()
        } else {
          this.noCqLogin()
        }
      }
    },
    //不是重庆登录
    async noCqLogin() {
      await loginApi({
        account: this.username,
        password: this.password,
      })
        .then(async (res) => {
          //密码过期
          let deviceNo = localStorage.getItem('deviceNo')
          let deviceType = localStorage.getItem('deviceType')
          await this.$bit.storage.clear()
          await this.$bit.session.clear()
          await this.$bit.storage.setItem('dlzh', this.username)
          await this.$bit.storage.setItem('deviceNo', deviceNo)
          await this.$bit.storage.setItem('deviceType', deviceType)
          await this.$bit.storage.setItem('isLogin', true)
          await this.$bit.storage.setItem('isToken', JSON.parse(res).token)
          let isLogin = Boolean(localStorage['isLogin'])
          this.$store.commit('isLogin', isLogin)
          this.$store.commit('isToken', JSON.parse(res).token)
          //依据本地配置参数，跳转不同首页
          //登陆之后 有目标路由就跳往目标路由
          //获取用户信息
          await this.$api.getGrInfo().then(async (res) => {
            //存到vuex
            res.userinfo.dqdwlb = res.dqdwlb[0].dwlb
            await this.$store.commit('userInfo/set', res)
            if (this.$route.query._id) {
              this.userid = res.userid
              this.$router.replace(
                `/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`
              )
            } else {
              if(this.$route.query.ai_share&&this.$route.query.ai_share == 'ai_share'){
                this.$router.replace('/ai_chat')
                return false
              }
              this.$router.replace('/index')
            }
          })
        })
        .catch((err) => {
          if (err == '密码已失效请修改您的密码') {
            this.$router.push('/forgetPassworld?text=mmgq')
          }
        })
    },
    //重庆登录
    async cqLogin() {
      this.$loading.show()
      await ChongQingLogin({
        account: this.username,
        password: this.password,
        code: this.code,
        uuid: this.uuid,
      }).then(async (res) => {
        //密码过期
        if (JSON.parse(res).mes) {
          this.$confirm(JSON.parse(res).mes, [
            {
              text: '知道了',
              onPress: async () => {
                let deviceNo = localStorage.getItem('deviceNo')
                let deviceType = localStorage.getItem('deviceType')
                await this.$bit.storage.clear()
                await this.$bit.session.clear()
                await this.$bit.storage.setItem('dlzh', this.username)
                await this.$bit.storage.setItem('deviceNo', deviceNo)
                await this.$bit.storage.setItem('deviceType', deviceType)
                await this.$bit.storage.setItem('isLogin', true)
                await this.$bit.storage.setItem(
                  'isToken',
                  JSON.parse(res).token
                )
                let isLogin = Boolean(localStorage['isLogin'])
                this.$store.commit('isLogin', isLogin)
                this.$store.commit('isToken', JSON.parse(res).token)
                //依据本地配置参数，跳转不同首页
                //登陆之后 有目标路由就跳往目标路由
                //获取用户信息
                this.$loading.show()
                await this.$api.getGrInfo().then(async (res) => {
                  //存到vuex
                  res.userinfo.dqdwlb = res.dqdwlb[0].dwlb
                  await this.$store.commit('userInfo/set', res)
                  this.$router.push('/user/resetpassword')
                })
              },
            },
          ])
        } else if (JSON.parse(res).token.indexOf('失败') < 0) {
          let deviceNo = localStorage.getItem('deviceNo')
          let deviceType = localStorage.getItem('deviceType')
          await this.$bit.storage.clear()
          await this.$bit.session.clear()
          await this.$bit.storage.setItem('deviceNo', deviceNo)
          await this.$bit.storage.setItem('deviceType', deviceType)
          await this.$bit.storage.setItem('isLogin', true)
          await this.$bit.storage.setItem('isToken', JSON.parse(res).token)
          let isLogin = Boolean(localStorage['isLogin'])
          this.$store.commit('isLogin', isLogin)
          this.$store.commit('isToken', JSON.parse(res).token)
          //依据本地配置参数，跳转不同首页
          //登陆之后 有目标路由就跳往目标路由
          //获取用户信息
          this.$loading.show()
          await this.$api.getGrInfo().then(async (res) => {
            //存到vuex
            res.userinfo.dqdwlb = res.dqdwlb[0].dwlb
            await this.$store.commit('userInfo/set', res)
            if (this.$route.query._id) {
              this.userid = res.userid
              this.$router.replace(
                `/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`
              )
            } else {
              if(this.$route.query.ai_share&&this.$route.query.ai_share == 'ai_share'){
                this.$router.replace('/ai_chat')
                return false
              }
              this.$router.replace('/index')
            }
          })
        } else {
          this.$message.error('登录失败,请检查您的验证码或密码是否正确!')
        }
      })
    },
    //发送验证码
    async sendCode() {
        console.log(8855,this.username)
        if(this.username){
            try {
                // 先获取图形验证码
                await this.getImageCode();
                this.dialogVisible = true;
            } catch (error) {
                console.error('获取验证码失败:', error);
            }
        }else{
            this.$message.error('请先输入手机号!')
        }
    },
    //信息公示
    goPlatformService() {
      this.$router.push('/service_platform')
    },
    //验证码登录
    dxlogin() {
      this.$router.push('checking')
    },
    //人脸识别登录
    facelogin() {
      this.$router.push('facelogin')
    },
    //渝快办PC登录
    ykbLogin() {
      if(window.baseConfig.lb.indexOf('测试')!=-1){
        let gotoUrl = `${window.baseConfig.baseUrl.replace(
          'ii-ui',
          'ii/#/'
        )}third-login-ykb-pc`
        window.location.href = `https://113.207.121.50:18183/sso/login?utype=0&client_id=Z8LQYKLHD&goto=${gotoUrl}`
      }else{
        let gotoUrl = `${window.baseConfig.baseUrl.replace(
          'ii-ui',
          'ii/#/'
        )}third-login-ykb-pc`
        window.location.href = `https://auth.cq.gov.cn:81/sso/login?utype=0&client_id=AJE9TZ5MQ&goto=${gotoUrl}`
      }
    },
    //延安第三方登录
    toYananThirdLogin() {
      this.$router.push('/third-login-yanan-mobile')
    },
    //宝鸡第三方登录
    toBaojiThirdLogin() {
      this.$router.push('/third-login-bj-pc')
    },
    //忘记密码
    forgetPassworld() {
      this.$router.push('/forgetPassworld')
    },
    //只在app记住密码
    async appAddPas() {
      let Cordova = window.cordova
      if (Cordova) {
        //只在自己的APP上进行记住密码
        let isToken = this.$bit.storage.getItem('isToken')
        if (isToken) {
          await this.$api
            .getGrInfo()
            .then(async (res) => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb
              await this.$store.commit('userInfo/set', res)
              if(this.$route.query.ai_share&&this.$route.query.ai_share == 'ai_share'){
                this.$router.replace('/ai_chat')
                return false
              }
              await this.$router.replace('/index')
            })
            .catch((err) => {
              console.log(err)
            })
        } else {
          await this.$bit.storage.clear()
          await this.$bit.session.clear()
        }
      }
    },
    //开启websocket
    websocketFn() {
      if (!this.isChongQing) {
        this.clickNum++
        if (this.clickNum < 3) {
          return
        }
        this.$router.replace('/websocket')
      }
    },
    consoleFn() {
      this.consoleNum++
      if (this.consoleNum < 3) {
        return
      }
      var vConsole = new window.VConsole()
    },
    //安徽政务网登录
    ahzwwlogin() {
      let tlLoginUrl =
        'http://yth.tlsbdc.cn/ii-ui/ahtl/tyrz?callback=' +
        encodeURIComponent(
          window.location.origin + '/ii/#/third-login-tls-pc-zww'
        )
      window.location.replace(tlLoginUrl)
    },
  },
}
</script>
<style lang="scss" scoped>
.final_wrap {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  .final_topimg {
    width: 100%;
    height: 27vh;
    position: relative;
  }
  .final_select{
    width: 100%;
    height: 8vh;
    display: flex;
    align-items: center;
    justify-content: center;
    .v-tab{
        font-size: 16px !important;
    }
  }
  .final_form{
    .cq_main_content {
        width: 100%;
        height: 28vh;
    }
    .nocq_main_content {
        width: 100%;
        height: 23vh;
    }
    .ad_pas {
        width: 100;
        height: 4vh;
        display: flex;
        .forget_pas {
            width: 50%;
            display: flex;
            justify-content: flex-end;
            span {
                font-family: PingFang SC-Regular, PingFang SC;
                font-weight: 400;
                color: #3B94FF;
                letter-spacing: 1px;
                font-size: 14px;
                cursor: pointer;
                display: block;
            }
        }
        .android_app {
        width: 50%;
        a {
            text-decoration: none;
            display: flex;
            align-items: center;
            font-family: PingFang SC-Regular, PingFang SC;
            font-weight: 400;
            color: #3B94FF;
            letter-spacing: 1px;
            font-size: 14px;
            cursor: pointer;
        }
        }
    }
    .footer_content {
        width: 100%;
        height: 33vh;
        z-index: 99;
        .btn_wrap {
            display: flex;
            justify-content: center;
            height: 8vh;
            .btn {
                width: 100%;
                max-width: 400px;
                height: 50px;
                background: linear-gradient(90deg, #00C6FB 0%, #005BEA 100%);
                box-shadow: 0px 3px 10px 1px rgba(59, 148, 255, 0.5);
                border-radius: 12px;
                opacity: 0.8;
                color: #ffffff;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
            }
        }
        .qt {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-top: 5vh;
            height: 2vh;
            .slide {
                width: 30%;
                height: 1px;
                background: #cccccc;
            }
            .qtlogin {
                width: 40%;
                color: #666666;
                height: 20px;
                line-height: 20px;
                text-align: center;
            }
        }
        .message {
            height: 4vh;
            margin-top: 2vh;
            display: flex;
            justify-content: center;
            cursor: pointer;
            img {
                display: block;
                margin: 0 5px;
            }
        }
        .city_wrap {
            margin-top: 4vh;
            z-index: 99;
        .city {
                display: flex;
                justify-content: center;
                align-items: center;
                flex-wrap: nowrap;
                .dqcity {
                text-decoration: none;
                display: flex;
                align-items: center;
                color: #1976d2;
                }
                .Platform {
                text-decoration: none;
                display: flex;
                align-items: center;
                color: #1976d2;
                margin-left: 20px;
                cursor: pointer;
                }
            }
        }
    }
  }
  .final_footerimg{
        width: 100%;
        height: 7vh;
        position: fixed;
        bottom: 0;
  }
}
</style>
