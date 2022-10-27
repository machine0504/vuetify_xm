<template>
    <div class="content">
        <div class="btn">
            <v-form ref="form" lazy-validation v-model="valid">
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
        </div>
        <div>
            <button class="do" style="background:#247cff" @click="dxlogin">登录</button>
        </div>
        <div>
            <button class="do" style="background:#0670c3" @click="returnpage">返回</button>
        </div>
    </div>
</template>
<script>
export default {
    data(){
        return{
            valid:true,
            mobile:'',
            usernameRules: [v => !!v || '手机号不能为空'],
            coderules: [v => !!v || "验证码不能为空"],
            code:'',
            uuid: '',
            suffix:false,
            codeText:'',
            timer:null,
        }
    },
    created(){

    },
    methods:{
        returnpage(){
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
<style scoped>
.content{
    background-image: url(../../assets/cq/new_login/tl-login.png);
    width: 100vw;
    height: 100vh;
    background-size: 100% 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
}
.btn{
    z-index: 99;
    width: 50%;
}
.do{
    display: block;
    margin: 0 0 16px 0;
    width: 300px;
    height: 40px;
    border-radius: 20px;
    font-size: 18px;
    color: #fff;
    font-weight: 400;
}
</style>