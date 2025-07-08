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
            imgUrl:'',
            dialogVisible: false,
            imgCode: '', // 用户输入的图形验证码
        }
    },
    created(){

    },
    methods:{
         refreshImageCode() {
            this.imgUrl = window.baseConfig.baseUrl + 
            `/v2/business/imgCodeCaptcha?phone=${encodeURIComponent(this.mobile)}&time=${Date.now()}`;
        },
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
        //发送验证码
        async sendCode(){
            if(this.mobile){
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