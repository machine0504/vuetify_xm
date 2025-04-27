<template>
<div class="final_wrap">
    <div class="final_topimg">
      <img :src="topBannerImg" alt="" class="topimg" @load="resize_img">
    </div>
    <div class="final_select">
      <v-tabs v-model="tab" fixed-tabs centered color="#2699FF" height="48px" @change="login">
        <v-tab :value="0">密码登录</v-tab>
        <v-tab :value="1">{{dqtext}}</v-tab>
      </v-tabs>
    </div>
    <div class="final_form">
        <v-container style="padding:0 24px">
            <v-form ref="form" lazy-validation v-model="valid" class="nocq_main_content">
                <v-row>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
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
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="password"
                            placeholder="请输入密码"
                            prepend-inner-icon="mdi-lock"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="passwordRules"
                            :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'" :type="pasShow ? 'text' : 'password'" 
                            @click:append="pasShow = !pasShow"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="passwordSet"
                            placeholder="请确认密码"
                            prepend-inner-icon="mdi-lock-check"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="passwordRules"
                            :append-icon="pasShowSet ? 'mdi-eye' : 'mdi-eye-off'" :type="pasShowSet ? 'text' : 'password'" 
                            @click:append="pasShowSet = !pasShowSet"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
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
                                :rules="codeRules"
                                append-icon="mdi-email-send-outline"
                                @click:append="sendCode"
                            ></v-text-field>
                        </template>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0">
                        <v-text-field
                            v-model="codeimg"
                            placeholder="请输入图形验证码"
                            prepend-inner-icon="mdi-folder-multiple-image"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#F6F7F9"
                            :rules="codeimgRules"
                        ></v-text-field>
                    </v-col>
                    <v-col cols="12" sm="6" style="padding-top:0;padding-bottom:0;display: flex;justify-content: center;">
                        <div id="v_container" ref="verifyCode"></div>
                    </v-col>
                </v-row>
            </v-form>
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn" @click="resetPs" type="button" v-if="hdyz">确定</button>
                    <button class="btn_dis" type="button" v-else>确定</button>
                </div>
            </div>
        </v-container>
    </div>
    <div class="final_footerimg" @click="resetPs">
        <v-img :src="bottomBannerImg" width="100%" height="100%"></v-img>
    </div>
    </div>
</template>
<script>
import {
  changePassworldApi,
  loginApi,
} from "../../apis/login-login";
import { formRules } from '@/common/validate-rules.js';
import { GVerify } from '@/common/verifyCode.js'
export default {
    data(){
        return{
            verifyCode:null,
            tab: 1,
            dqtext:'忘记密码',
            topBannerImg:require('../../assets/cq/new_login/final_mobile_login.png'),
            bottomBannerImg:require('../../assets/cq/new_login/final_mobile_login_footer.svg'),
            //
            valid:true,
            mobile:'',
            codeimg:'',
            usernameRules: [...[v => !!v || "手机号不能为空"],...formRules.mobileRules],
            codeimgRules:[...[v => !!v || "图形验证码不能为空"]],
            codeRules: [...[v => !!v || "验证码不能为空"],...formRules.length(6)],
            code:'',
            uuid: '',
            suffix:false,
            codeText:'',
            timer:null,
            password:'',
            passwordSet:'',
            passwordRules: [
                (v) => !!v || "密码不能为空",
                (v) =>(v  && v.length >= 8 &&/^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(v)&&v.length<=15) || "密码由8位以上15位以下数字、大小写字母、特殊字符组成"
            ],
            pasShow: false,
            pasShowSet: false,
            hdyz:true,
            isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
        }
    },
    created(){
        if(this.$route.query.text){
            this.dqtext='修改密码'
        }
        if(this.$bit.deviceType == 'Mobile'){
            this.topBannerImg=require('../../assets/cq/new_login/final_mobile_login.png')
            this.bottomBannerImg=require('../../assets/cq/new_login/final_mobile_login_footer.svg')
        }else{
            this.topBannerImg=require('../../assets/cq/new_login/final_pc_login.png')
            this.bottomBannerImg=require('../../assets/cq/new_login/final_pc_login_footer.svg')
        }
    },
    mounted(){
        this.verifyCode = new GVerify({
            id:'v_container',
            width:160,
            height:40
        })  //初始化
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
        //滑动验证
        // success(){
        //     this.hdyz=true
        // },
        //密码登录
        login(){
            if(this.tab==0){
                this.$router.push('/login')
            }
        },
        //重置密码
        async resetPs(){
            if(this.verifyCode.validate(this.codeimg)){
                if (this.$refs.form.validate()) {
                    if (this.password == this.passwordSet) {
                            if(this.hdyz){
                                await changePassworldApi({
                                    lxdh: this.mobile,
                                    password: this.password,
                                    checkData:{
                                        phoneNumByToken:this.mobile,
                                        userCode:this.code,
                                        type:'forget'
                                    }
                                }).then(async (res1) => {
                                    this.$message.success("修改成功");
                                    await loginApi({
                                        account: this.mobile,
                                        password: this.password,
                                    }).then(async (res2) => {
                                        await this.$bit.storage.clear();
                                        await this.$bit.session.clear();
                                        await this.$bit.storage.setItem("isLogin", true);
                                        await this.$bit.storage.setItem(
                                        "isToken",
                                        JSON.parse(res2).token
                                        );
                                        let isLogin = Boolean(localStorage["isLogin"]);
                                        await this.$store.commit("isLogin", isLogin);
                                        await this.$store.commit("isToken", JSON.parse(res2).token);
                                        //获取用户信息
                                        this.$api.getGrInfo().then(async (res3) => {
                                        //存到vuex
                                        res3.userinfo.dqdwlb = res3.dqdwlb[0].dwlb;
                                        await this.$store.commit("userInfo/set", res3);
                                        //判断是否是苏小登忘记密码
                                        if(this.$route.query.sxd){
                                            let isdfq = localStorage.getItem('panduandfq')
                                            if(isdfq=='true'){
                                                this.$router.push('/govlogin?dfq=true');
                                            }else{
                                                this.$router.push('/govlogin');
                                            }
                                        }else{
                                            await this.$router.replace("/index");
                                        }
                                        });
                                    });
                                });
                            }else{
                                this.$confirm('请拖到滑块!',[{
                                    text:'知道了'
                                }])
                            }
                        } else {
                            this.$confirm("密码不一致,请检查!", [
                                {
                                text: "知道了",
                                },
                            ]);
                    }
                }
            }else{
                this.$confirm('图形验证码不正确',[{
                    text:'知道了',
                    onPress:()=>{
                        this.verifyCode.refresh()
                    }
                }])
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
                let allurl=`/v1/user/account/forget/register?userPhone=${this.mobile}&type=forget`
                if(window.baseConfig.versionType.indexOf('宝鸡')!=-1){
                    //加密处理
                    let requestTime=Date.now()
                    allurl=`/v1/user/account/forget/register?userPhone=${this.mobile}&type=forget&requestTime=${requestTime}`
                    let urlObj = this.$bit.transformUrlToObj(allurl);
                    let paramsObj = {...urlObj};
                    let requestUrl=allurl.split( '?' )[ 0 ];
                    let urlParamsStr = this.$bit.transformObjToUrl(paramsObj);
                    if(urlParamsStr.indexOf('?')!=-1){
                        requestUrl += '?encrypt='+this.$bit.sm2EncryptionFn(urlParamsStr.replace('?',''));
                        allurl=requestUrl
                    }
                }
                this.$http.get(allurl).then(res => {
                    this.$message.success("发送成功");
                }).catch(err=>{
                    clearInterval(this.timer);
                    this.codeText = "";
                    this.suffix=false
                });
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
    .nocq_main_content{
        width: 100%;
        height: auto;
    }
    .footer_content{
        width: 100%;
        height: auto;
        margin-top: 5vh;
        .btn_wrap{
            display: flex;
            justify-content: center;
            align-items: center;
            height:8vh;
            .btn{
                width: 100%;
                max-width: 400px;
                height: 50px;
                background: linear-gradient(90deg, #00C6FB 0%, #005BEA 100%);
                box-shadow: 0px 3px 10px 1px rgba(59,148,255,0.5000);
                border-radius: 12px;
                opacity:0.8;
                color: #FFFFFF;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
            }
            .btn_dis{
                width: 100%;
                max-width: 400px;
                height: 50px;
                background-color: #dddddd;
                border-radius: 12px;
                opacity:0.8;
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
  #v_container {
    display: inline-block;
    height: 32px;
    margin-left: 20px;
    margin-top: 3px;
  }
}
</style>