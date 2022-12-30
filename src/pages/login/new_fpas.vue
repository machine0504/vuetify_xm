<template>
    <div class="wrap">
        <v-container :fluid="$bit.deviceType == 'Mobile'?true:false" style="position:relative">
            <div class="top_content">
                <div><span class="dl_text">忘记密码</span></div>
                <div style="position:absolute;right:12px"><span class="zc_text" @click="login">登录账号</span></div>
            </div>
            <template v-if="isHanzhong">
                <div class="aside_content_hz" style="margin-bottom:16px">
                    <div style="display:flex;align-items: center;justify-content: center;">
                        <img src="../../assets/cq/new_login/hzzjjg.svg" alt="" style="display:block" width="120" height="120">
                    </div>
                    <div style="display:flex;align-items: center;justify-content: center;">
                        <img src="../../assets/cq/new_login/hzzjjgpt.png" alt="" style="display:block" width="60%">
                    </div>
                </div>
            </template>
            <template v-else>
                <div class="aside_content">
                    <div class="img_logo">
                        <img src="../../assets/cq/new_login/logo.svg" alt="">
                    </div>
                    <div class="text_logo">
                        一体化
                    </div>
                </div>
            </template>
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                            background-color="#fff"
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
                                background-color="#fff"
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
                                background-color="#fff"
                                :rules="codeRules"
                                append-icon="mdi-email-send-outline"
                                @click:append="sendCode"
                            ></v-text-field>
                        </template>
                    </v-col>
                </v-row>
                <v-row justify="center">
                    <vue-simple-verify ref="verify" @success="success" />
                </v-row>
            </v-form>
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn" @click="resetPs">确定</button>
                </div>
            </div>
        </v-container>
    </div>
</template>
<script>
import {
  getNoteCode,
  checkNoteCode,
  changePassworldApi,
  loginApi,
} from "../../apis/login-login";
import { formRules } from '@/common/validate-rules.js';
export default {
    data(){
        return{
            valid:true,
            mobile:'',
            usernameRules: [...[v => !!v || "手机号不能为空"],...formRules.mobileRules],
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
            hdyz:false,
            isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
        }
    },
    created(){},
    methods:{
        //滑动验证
        success(){
            this.hdyz=true
        },
        //密码登录
        login(){
            this.$router.push('/login')
        },
        //重置密码
        async resetPs(){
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
            this.$http.get(`/v1/user/account/forget/register?userPhone=${this.mobile}&type=forget`).then(res => {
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
.wrap{
    width:100%;
    height:100vh;
    overflow: hidden;
    background: linear-gradient(180deg, #AECEF9 0%, #FFFFFF 100%);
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
            font-weight: 400;
            color: #333333;
            letter-spacing: 3px;
        }
        .zc_text{
            width: 48px;
            font-family: PingFang SC-Regular, PingFang SC;
            font-weight: 400;
            color: #3B94FF;
            letter-spacing: 2px;
            font-size: 14px;
            cursor: pointer;
        }
    }
    .aside_content{
        width: 100%;
        height:20vh;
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
                background: #3B94FF;
                box-shadow: 0px 3px 10px 1px rgba(59,148,255,0.5000);
                border-radius: 25px 25px 25px 25px;
                opacity: 1;
                color: #FFFFFF;
                font-size: 20px;
                font-weight: 400;
                font-family: PingFang SC-Regular, PingFang SC;
                letter-spacing: 3px;
            }
        }
    }
}
</style>