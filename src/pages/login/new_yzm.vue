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
            let encrypt={
                phone: this.mobile,
                type: "wjmm"
            }
            if(window.baseConfig.versionType.indexOf('宝鸡')!=-1){
                encrypt.requestTime=Date.now()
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
    }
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