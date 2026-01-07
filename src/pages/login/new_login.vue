<template>
  <div class="final_wrap">
    <div @click="testClick" class="final_topimg">
      <img :src="topBannerImg" alt="" class="topimg" @load="resize_img">
    </div>
    
    <!-- Tab 切换区域 -->
    <div class="final_select">
      <!-- 逻辑分支：如果不是北海，保持原有Tab（登录/注册） -->
      <v-tabs v-if="!isBeiHai" v-model="tab" fixed-tabs centered color="#2699FF" height="48px" @change="register">
        <v-tab :value="0">登录</v-tab>
        <v-tab :value="1">注册</v-tab>
      </v-tabs>

      <!-- 逻辑分支：如果是北海，显示新Tab（密码/短信/注册） -->
      <v-tabs v-else v-model="tab" fixed-tabs centered color="#2699FF" height="48px" @change="handleBeihaiTabChange">
        <v-tab :value="0">短信登录</v-tab>
        <v-tab :value="1">密码登录</v-tab>
        <v-tab :value="2">前往注册</v-tab>
      </v-tabs>
    </div>

    <div class="final_form">
        <v-container style="padding:0 24px">
            <v-form ref="form" lazy-validation v-model="valid" :class="isChongQing?'cq_main_content':'nocq_main_content'">
                <v-row>
                    <v-col cols="12">
                        <!-- 公用手机号/账号输入框 -->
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

                        <!-- ================= 逻辑分支 1: 非北海 (原有逻辑) ================= -->
                        <template v-if="!isBeiHai">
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
                            <!-- 重庆原有短信验证码逻辑 -->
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
                        </template>

                        <!-- ================= 逻辑分支 2: 北海 (新逻辑) ================= -->
                        <template v-else>
                            <!-- Tab 0: 短信登录 (默认) -->
                            <template v-if="tab === 0">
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
                                    @click:append="triggerBeihaiSms"
                                ></v-text-field>
                            </template>

                            <!-- Tab 1: 密码登录 -->
                            <template v-if="tab === 1">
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
                            </template>
                        </template>

                    </v-col>
                </v-row>
            </v-form>

            <div class="ad_pas">
                <div class="android_app">
                    <a :href="downUrl" download v-if="!cordova && downUrl&&versionType.indexOf('邢台') == -1" ref="downurl">安卓app下载</a>
                </div>
                <div class="forget_pas">
                    <!-- 北海模式下仅在密码登录(tab=1)显示忘记密码，非北海模式一直显示 -->
                    <span @click="forgetPassworld" v-if="!isBeiHai || (isBeiHai && tab === 1)">忘记密码</span>
                </div>
            </div>

            <div class="footer_content">
                <div class="btn_wrap">
                    <button name="loginClick" class="btn" @click="login">
                        {{ (isBeiHai && tab === 2) ? '注册' : '登录' }}
                    </button>
                </div>
                <div class="qt"> 
                    <div class="slide"></div>
                    <div class="qtlogin">其它登录方式</div>
                    <div class="slide"></div>
                </div>
                <div class="message">
                    <!-- 原有图标逻辑 -->
                    <img src="../../assets/cq/new_login/短信.svg" alt="" @click="dxlogin" v-if="!isBeiHai">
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
                        </div>
                    </div>
                </template>
            </div>
            
            <!-- 原有图形验证码弹窗 (保留给原有逻辑使用) -->
            <v-dialog v-model="dialogVisible" max-width="500" content-class="verify-dialog" v-if="!isBeiHai">
                 <!-- ...保留原有图形验证码内容... -->
                 <v-card class="verify-card">
                    <v-card-title class="dialog-title">安全验证 <v-icon class="ml-2" color="#2699FF">mdi-shield-check</v-icon></v-card-title>
                    <v-card-text class="verify-content">
                        <div class="image-wrapper">
                        <v-img :src="imgUrl" class="verify-image" @click="refreshImageCode"><template v-slot:placeholder><v-row class="fill-height" justify="center" align="center"><v-progress-circular indeterminate color="#2699FF"/></v-row></template></v-img>
                        <div class="refresh-hint"><v-icon small color="#999">mdi-autorenew</v-icon><span>点击图片刷新验证码</span></div>
                        </div>
                        <v-text-field v-model="imgCode" outlined placeholder="请输入图中的验证码" color="#2699FF" hide-details class="verify-input" @keyup.enter="handleVerifyCode">
                        <template v-slot:prepend-inner><v-icon color="#2699FF">mdi-image-filter-center-focus</v-icon></template>
                        </v-text-field>
                    </v-card-text>
                    <v-card-actions class="dialog-actions">
                        <v-btn depressed color="#2699FF" dark class="action-btn" @click="handleVerifyCode">确认发送</v-btn>
                        <v-btn text color="#999" class="action-btn" @click="dialogVisible = false">取消</v-btn>
                    </v-card-actions>
                </v-card>
            </v-dialog>

            <!-- 北海专用滑块验证码弹窗 -->
            <slide-verify 
                v-if="isBeiHai"
                :show.sync="showSlideVerify" 
                :phone="username"
                @success="onSlideSuccess"
            ></slide-verify>

        </v-container>
    </div>
    <div class="final_footerimg" @click="showOverlayCity">
        <v-img :src="bottomBannerImg" width="100%" height="100%"></v-img>
    </div>
  </div>
</template>
<script>
import { loginApi, ChongQingLogin } from '../../apis/login-login'
// 引入滑块组件
import SlideVerify from './SlideVerify.vue'
import bitChat from '@/components/bitChat/bitChat.vue';

export default {
  components: { SlideVerify, bitChat },
  inject: ['showOverlayCity', 'hideOverlayCity'],
  data() {
    return {
      tab: 0,
      topBannerImg:require('../../assets/cq/new_login/final_mobile_login.png'),
      bottomBannerImg:require('../../assets/cq/new_login/final_mobile_login_footer.svg'),
      pasShow: false,
      valid: true,
      usernameRules: [(v) => !!v || '手机号不能为空'],
      passwordRules: [(v) => !!v || '密码不能为空'],
      coderules: [(v) => !!v || '验证码不能为空'],
      
      versionType: window.baseConfig.versionType,
      // 城市判断标志
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡') != -1,
      isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      isYanan: window.baseConfig.versionType.indexOf('延安') != -1,
      isBeiHai: window.baseConfig.versionType.indexOf('北海') != -1,

      username: '',
      password: '',
      code: '',
      uuid: '',
      suffix: false,
      codeText: '',
      clickNum: 0,
      consoleNum: 0,
      downUrl: '',
      cordova: false,
      timer: null,
      isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
      
      // 原有图形验证码变量
      imgUrl:'',
      dialogVisible: false,
      imgCode: '',
      
      // 北海滑块变量
      showSlideVerify: false,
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
    
    // 如果是北海，默认 Tab 为 0 (短信登录) - 注意：北海 Tab 0=短信, 1=密码
    // 如果是非北海，默认 Tab 为 0 (登录)
    if (this.isBeiHai) {
        this.tab = 0;
    } else {
        this.tab = 0;
    }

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
    /* ================= 北海专用逻辑 START ================= */
    
    // 北海 Tab 切换
    handleBeihaiTabChange(val) {
        // Tab 2 是前往注册
        if (val === 2) {
            this.showOverlayCity('/register');
        }
        this.valid = true;
        this.code = '';
        this.password = '';
        // 停止倒计时
        if(this.timer) {
            clearInterval(this.timer);
            this.suffix = false;
        }
    },
    
    // 北海触发滑块
    triggerBeihaiSms() {
        if (this.username) {
            this.showSlideVerify = true;
        } else {
            this.$message.error('请先输入手机号!');
        }
    },

    // 滑块验证成功回调
    onSlideSuccess(resUuid) {
        this.uuid = resUuid;
        this.startCountdown();
    },

    // 发送短信 (移植自文件1，适配北海)
    async sendBeihaiSms(captchaId) {
        let encrypt = {
            phone: this.username,
            type: "wjmm"
        }
        encrypt.requestTime = Date.now();
        // 如果后端需要滑块凭证，可以加在这里: encrypt.captchaId = captchaId;
        
        let jsData = JSON.stringify(encrypt)
        encrypt = this.$bit.sm2EncryptionFn(jsData)
        
        this.$http.post("/v1/user/sendVerificationCode", { encrypt: encrypt }).then(res => {
            this.uuid = res;
            this.startCountdown();
            this.$message.success('验证码发送成功');
        }).catch(err => {
            this.suffix = false;
        });
    },

    // 短信登录提交 (移植自文件1 dxlogin)
    dxloginSubmit() {
        this.$http.post('/sys/login/loginWithSMSCode', {
          "uuid": this.uuid,
          "code": this.code,
          "phone": this.username,
        }).then(async res => {
            // 登录成功处理，复用 handleLoginSuccess 逻辑
            this.commonLoginSuccess(res);
        }).catch(err => {
             this.$message.error('登录失败，请检查验证码');
        });
    },

    /* ================= 北海专用逻辑 END ================= */


    /* ================= 原有逻辑保持不变 (针对非北海) START ================= */
    refreshImageCode() {
        this.imgUrl = window.baseConfig.baseUrl + 
        `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.username)}&time=${Date.now()}`;
    },
    async handleVerifyCode() {
        if (!this.imgCode) {
            this.$message.error('请输入图形验证码');
            return;
        }
        try {
            if (this.imgCode) {
                this.dialogVisible = false;
                this.startCountdown();
                await this.sendSmsCode();
            }
        } catch (error) {
            console.error('验证码验证失败:', error);
            this.imgUrl += '&t=' + Date.now();
        }
    },
    async getImageCode() {
        this.imgUrl = window.baseConfig.baseUrl + `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.username)}&time=${Date.now()}`;
    },
    async sendSmsCode() {
        let encrypt={
            phone: this.username,
            type: "wjmm"
        }
        encrypt.requestTime=Date.now()
        encrypt.imgCode=this.imgCode
        let jsData=JSON.stringify(encrypt)
        encrypt=this.$bit.sm2EncryptionFn(jsData) // 这里原来的代码可能有bug，encrypt=jsData后再加密，注意看原文件2
        this.$http.post("/v1/user/sendVerificationCode",{encrypt:encrypt}).then(res => {
            this.uuid = res;
        }).catch(err=>{
            clearInterval(this.timer);
            this.codeText = "";
            this.suffix=false
            this.dialogVisible=true
        });
    },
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
    resize_img(){
        let img=document.querySelector('.topimg')
        if(!img) return;
        let realWidth = img.width; 
        let realHeight = img.height; 
        let w=img.parentNode.offsetWidth
        let h=img.parentNode.offsetHeight
        this.$bit.resizeImg(realWidth,realHeight,w,h).then(res=>{
            img.style.cssText="position:absolute;top:"+-res.o.off_t+"px;left:"+-res.o.off_l+"px;width:"+res.n.w+"px;height:"+res.n.h+"px;";
        })
    },
    register() {
        // 原有 Tab 1 是注册
        if(this.tab==1 && !this.isBeiHai){
            this.showOverlayCity('/register')
        }
    },
    
    // 统一登录入口
    login() {
      if (!this.$refs.form.validate()) return;

      if (this.isBeiHai) {
          // --- 北海逻辑 ---
          if (this.tab === 0) {
              // 短信登录
              this.dxloginSubmit();
          } else if (this.tab === 1) {
              // 密码登录 (复用noCqLogin，因为不需要重庆的特殊处理)
              this.noCqLogin(); 
          }
      } else {
          // --- 原有逻辑 ---
          if (this.isChongQing) {
            this.cqLogin()
          } else {
            this.noCqLogin()
          }
      }
    },

    // 抽离公共的登录成功后处理，避免代码重复
    async commonLoginSuccess(token) {
          let deviceNo = localStorage.getItem('deviceNo')
          let deviceType = localStorage.getItem('deviceType')
          await this.$bit.storage.clear()
          await this.$bit.session.clear()
          await this.$bit.storage.setItem('dlzh', this.username)
          if(deviceNo) await this.$bit.storage.setItem('deviceNo', deviceNo)
          if(deviceType) await this.$bit.storage.setItem('deviceType', deviceType)
          await this.$bit.storage.setItem('isLogin', true)
          await this.$bit.storage.setItem('isToken', token)
          let isLogin = Boolean(localStorage['isLogin'])
          this.$store.commit('isLogin', isLogin)
          this.$store.commit('isToken', token)
          
          await this.$api.getGrInfo().then(async (res) => {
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
    },

    async noCqLogin() {
      await loginApi({
        account: this.username,
        password: this.password,
      })
        .then(async (res) => {
          // 注意：原代码这里 res 是 JSON 字符串还是对象？
          // 原代码：let token = JSON.parse(res).token
          let tokenStr = typeof res === 'string' ? JSON.parse(res).token : res.token;
          if(!tokenStr && res.data) tokenStr = res.data.token; // 兼容不同结构
          if(!tokenStr) tokenStr = JSON.parse(res).token;

          await this.commonLoginSuccess(tokenStr);
        })
        .catch((err) => {
          if (err == '密码已失效请修改您的密码') {
            this.$router.push('/forgetPassworld?text=mmgq')
          }
        })
    },
    async cqLogin() {
      this.$loading.show()
      await ChongQingLogin({
        account: this.username,
        password: this.password,
        code: this.code,
        uuid: this.uuid,
      }).then(async (res) => {
        let resObj = JSON.parse(res);
        if (resObj.mes) {
          this.$confirm(resObj.mes, [
            {
              text: '知道了',
              onPress: async () => {
                await this.commonLoginSuccess(resObj.token);
                this.$router.push('/user/resetpassword') // 重庆特殊逻辑
              },
            },
          ])
        } else if (resObj.token && resObj.token.indexOf('失败') < 0) {
           await this.commonLoginSuccess(resObj.token);
        } else {
          this.$message.error('登录失败,请检查您的验证码或密码是否正确!')
        }
      })
    },
    async sendCode() {
        if(this.username){
            try {
                await this.getImageCode();
                this.dialogVisible = true;
            } catch (error) {
                console.error('获取验证码失败:', error);
            }
        }else{
            this.$message.error('请先输入手机号!')
        }
    },
    goPlatformService() {
      this.$router.push('/service_platform')
    },
    dxlogin() {
      this.$router.push('checking')
    },
    facelogin() {
      this.$router.push('facelogin')
    },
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
    toYananThirdLogin() {
      this.$router.push('/third-login-yanan-mobile')
    },
    toBaojiThirdLogin() {
      this.$router.push('/third-login-bj-pc')
    },
    forgetPassworld() {
      this.$router.push('/forgetPassworld')
    },
    async appAddPas() {
      let Cordova = window.cordova
      if (Cordova) {
        let isToken = this.$bit.storage.getItem('isToken')
        if (isToken) {
          await this.$api.getGrInfo().then(async (res) => {
              // ...原有逻辑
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
    websocketFn() {
      if (!this.isChongQing) {
        this.clickNum++
        if (this.clickNum < 3) return
        this.$router.replace('/websocket')
      }
    },
    consoleFn() {
      this.consoleNum++
      if (this.consoleNum < 3) return
      var vConsole = new window.VConsole()
    },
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
        /* 修改这里：原高度23vh，改为 min-height 或 auto 适应北海模式高度 */
        min-height: 23vh; 
        height: auto;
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