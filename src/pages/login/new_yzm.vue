<template>
      <div class="final_wrap">
    <div class="final_topimg">
      <img :src="topBannerImg" alt="" class="topimg" @load="resize_img">
    </div>
    <div class="final_select">
      <v-tabs v-model="tab" fixed-tabs centered color="#2699FF" height="48px" @change="login">
        <v-tab :value="0">短信登录</v-tab>
        <v-tab :value="1">密码登录</v-tab>
      </v-tabs>
    </div>
    <div class="final_form">
        <v-container style="padding:0 24px">
            <v-form ref="form" lazy-validation v-model="valid" class="nocq_main_content">
                <v-row>
                    <v-col cols="12">
                        <v-text-field
                            v-model="mobile"
                            placeholder="请输入手机号"
                            prepend-inner-icon="mdi-cellphone-android"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="usernameRules"
                        ></v-text-field>
                        <template>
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
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn" @click="dxlogin">登录</button>
                </div>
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
    <div class="final_footerimg">
        <v-img :src="bottomBannerImg" width="100%" height="100%"></v-img>
    </div>
  </div>
</template>
<script>
export default {
    data(){
        return{
            tab: 0,
            topBannerImg:require('../../assets/cq/new_login/final_mobile_login.png'),
            bottomBannerImg:require('../../assets/cq/new_login/final_mobile_login_footer.svg'),
            //
            valid:true,
            mobile:'',
            usernameRules: [v => !!v || '手机号不能为空'],
            coderules: [v => !!v || "验证码不能为空"],
            code:'',
            uuid: '',
            suffix:false,
            codeText:'',
            timer:null,
            isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
            imgUrl:'',
            dialogVisible: false,
            imgCode: '', // 用户输入的图形验证码
        }
    },
    created(){
        if(this.$bit.deviceType == 'Mobile'){
            this.topBannerImg=require('../../assets/cq/new_login/final_mobile_login.png')
            this.bottomBannerImg=require('../../assets/cq/new_login/final_mobile_login_footer.svg')
        }else{
            this.topBannerImg=require('../../assets/cq/new_login/final_pc_login.png')
            this.bottomBannerImg=require('../../assets/cq/new_login/final_pc_login_footer.svg')
        }
    },
    methods:{
        refreshImageCode() {
            this.imgUrl = window.baseConfig.baseUrl + 
            `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.mobile)}&time=${Date.now()}`;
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
        //密码登录
        login(){
            if(this.tab==1){
                this.$router.push('/login')
            }
        },
        //短信登录
        dxlogin(){
            if (this.$refs.form.validate()) {
                this.$http.post('/sys/login/loginWithSMSCode',{
                    "uuid":this.uuid,
                    "code":this.code,
                    "phone":this.mobile,
                }).then(async res => {
                    localStorage["isLogin"] = true;
                    localStorage["isToken"] = res;
                    let isLogin = Boolean(localStorage["isLogin"]);
                    this.$store.commit("isLogin", isLogin);
                    this.$store.commit("isToken", res);
                    //依据本地配置参数，跳转不同首页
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
            }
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
            this.imgUrl = window.baseConfig.baseUrl + `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.mobile)}&time=${Date.now()}`;
        },
        // 新增方法：发送短信验证码（抽离原有逻辑）
        async sendSmsCode() {
            let encrypt={
                phone: this.mobile,
                type: "wjmm"
            }
            if(window.baseConfig.versionType.indexOf('宝鸡')!=-1){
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
            }else{
                this.$http.post("/v1/user/sendVerificationCode",encrypt).then(res => {
                    this.uuid = res;
                }).catch(err=>{
                    clearInterval(this.timer);
                    this.codeText = "";
                    this.suffix=false
                });
            }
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
        //发送验证码
        async sendCode(){
            if(this.mobile){
                try {
                    // 宝鸡版本需要图形验证码
                    if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
                    // 先获取图形验证码
                    await this.getImageCode();
                    this.dialogVisible = true;
                    } else {
                    // 其他版本直接发送
                    this.startCountdown();
                    await this.sendSmsCode();
                    }
                } catch (error) {
                    console.error('获取验证码失败:', error);
                }
            }else{
                this.$message.error('请先输入手机号!')
            }
        },
    }
}
</script>
<style lang="scss" scoped>
.verify-dialog {
  .verify-card {
    border-radius: 12px !important;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);

    .dialog-title {
      font-size: 20px;
      font-weight: 600;
      color: #333;
      padding: 24px;
      border-bottom: 1px solid #eee;
      background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    }

    .verify-content {
      padding: 24px;

      .image-wrapper {
          margin: 0 auto;
          max-width: 200px;

        .verify-image {
          height: 80px;
          width: 200px;
          border: 1px solid #eee;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s;

          &:hover {
            box-shadow: 0 2px 12px rgba(38, 153, 255, 0.2);
          }
        }

        .refresh-hint {
          font-size: 12px;
          color: #999;
          width: 100%;
          text-align: center;
          span {
            margin-left: 4px;
          }
        }
      }

      .verify-input {
          max-width: 300px;
          margin: 12px auto 0;
        ::v-deep .v-input__slot {
          fieldset {
            border-color: #ddd !important;
          }

          &:hover fieldset {
            border-color: #2699ff !important;
          }
        }

        ::v-deep input::placeholder {
          color: #999 !important;
        }
      }
    }

    .dialog-actions {
      padding: 16px 24px;
      border-top: 1px solid #eee;
      justify-content: flex-end;

      .action-btn {
        margin-left: 12px;
        min-width: 100px;
        border-radius: 6px;
        transition: all 0.3s;

        &:first-child {
          background: linear-gradient(135deg, #2699ff 0%, #1c7cd5 100%);

          &:hover {
            opacity: 0.9;
            transform: translateY(-1px);
          }
        }

        &:last-child {
          &:hover {
            color: #2699ff !important;
          }
        }
      }
    }
  }
}

@media (max-width: 600px) {
  .verify-dialog {
    margin: 16px;

    .verify-card {
      .dialog-title {
        padding: 16px;
        font-size: 18px;
      }

      .verify-content {
        padding: 16px;
      }

      .dialog-actions {
        padding: 12px 16px;
      }
    }
  }
}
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
    .nocq_main_content {
        width: 100%;
        height: auto;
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
                background: linear-gradient(90deg, #00C6FB 0%, #005BEA 100%);
                box-shadow: 0px 3px 10px 1px rgba(59,148,255,0.5000);
                border-radius: 12px;
                opacity: 0.8;
                color: #FFFFFF;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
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