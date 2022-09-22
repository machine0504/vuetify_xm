<template>
    <div class="wrap">
        <v-container :fluid="$bit.deviceType == 'Mobile'?true:false" style="position:relative">
            <div class="top_content">
                <div><span class="dl_text">短信登录</span></div>
                <div style="position:absolute;right:12px"><span class="zc_text" @click="login">密码登录</span></div>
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
                    <v-col cols="12">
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
</template>
<script>
export default {
    data(){
        return{
            valid:true,
            mobile:'',
            usernameRules: [v => !!v || '手机号不能为空'],
            passwordRules: [v => !!v || '密码不能为空'],
            coderules: [v => !!v || "验证码不能为空"],
            code:'',
            uuid: '',
            suffix:false,
            codeText:'',
            timer:null,
            isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
        }
    },
    created(){},
    methods:{
        //密码登录
        login(){
            this.$router.push('/login')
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
            this.$http.post("/v1/user/sendVerificationCode", {
                phone: this.mobile,
                type: "wjmm"
            }).then(res => {
                this.uuid = res;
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
        height: 25vh;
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