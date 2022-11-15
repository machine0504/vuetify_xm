<template>
    <div class="content">
        <div class="content_title">
            <div class="wrap_title">
                <div class="title">欢迎登录商品房预售资金监管平台</div>
            </div>
            <div class="content_form">
                <v-form ref="form" lazy-validation v-model="valid">
                    <v-row style="width:90%;margin:0 5%">
                        <v-col cols="12" style="padding:0">
                            <v-text-field
                                v-model="username"
                                placeholder="请输入账号"
                                prepend-inner-icon="mdi-account-outline"
                                filled
                                rounded
                                dense
                                color="#3B94FF"
                                :rules="usernameRules"
                            ></v-text-field>
                        </v-col>
                        <v-col cols="12" style="padding:0">
                            <v-text-field
                                v-model="password"
                                placeholder="请输入密码"
                                prepend-inner-icon="mdi-lock"
                                filled
                                rounded
                                dense
                                color="#3B94FF"
                                :rules="passwordRules"
                                :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'" :type="pasShow ? 'text' : 'password'" 
                                @click:append="pasShow = !pasShow"
                            ></v-text-field>
                        </v-col>
                        <v-col cols="12" style="padding:0;display:flex">
                            <v-text-field style="width:65%"
                                v-model="code"
                                placeholder="请输入短信验证码"
                                prepend-inner-icon="mdi-android-messages"
                                filled
                                rounded
                                dense
                                color="#3B94FF"
                            ></v-text-field>
                            <v-btn @click="dialog=true" style="width:30%;margin-left:5%" color="primary" :disabled="suffix">{{codeText}}</v-btn>
                            <!-- <v-text-field
                                v-else
                                v-model="code"
                                placeholder="请输入短信验证码"
                                prepend-inner-icon="mdi-android-messages"
                                filled
                                rounded
                                dense
                                color="#3B94FF"
                                :rules="coderules"
                                append-icon="mdi-email-send-outline"
                                @click:append="sendCode"
                            ></v-text-field> -->
                        </v-col>
                    </v-row>
                </v-form>
            </div>
            <div class="content_gly">
                <span class="content_gly_sp" @click="adlogin">AITT登录</span>
            </div>
            <div class="content_btn">
                <button class="btn" @click="login">
                    <span style="margin-right:20px">登</span>
                    <span style="margin-left:20px">录</span>
                </button>
            </div>
        </div>
    <v-dialog v-model="dialog" width="90%" persistent max-width="600px">
      <v-card>
        <v-card-text  style="display:flex;align-items: center;justify-content: center;padding:30px 0 0 0">
            <slide-verify 
                :r="10"
                :w="320"
                :h="160"
                ref="slideblock"
                @success="onSuccess"
                @fail="onFail"
                @refresh="onRefresh"
                :accuracy="accuracy"
                slider-text="向右滑动"
                :imgs="imgarr"
            ></slide-verify>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" text @click="dialog = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    </div>
</template>
<script>
import Vue from 'vue';
import { ChongQingLogin } from '../../apis/login-login';
import SlideVerify from 'vue-monoplasty-slide-verify';
Vue.use(SlideVerify);
export default {
    data(){
        return{
            valid:true,
            username:'',
            usernameRules: [v => !!v || '手机号不能为空'],
            password:'',
            passwordRules: [v => !!v || '密码不能为空'],
            pasShow: false,
            code:'',
            coderules: [v => !!v || "验证码不能为空"],
            uuid: '',
            suffix:false,
            codeText:'点击获取',
            timer:null,
            //
            dialog:false,
            // 精确度小，可允许的误差范围小；为1时，则表示滑块要与凹槽完全重叠，才能验证成功。默认值为5
            accuracy: 3,
            imgarr:[
                'https://img1.baidu.com/it/u=3443670360,1452319546&fm=253&fmt=auto&app=138&f=JPEG?w=761&h=500',
                'https://img1.baidu.com/it/u=1414422826,1120188394&fm=253&fmt=auto&app=120&f=JPEG?w=1422&h=800',
                'https://img2.baidu.com/it/u=4091180573,2438402802&fm=253&fmt=auto&app=138&f=JPEG?w=889&h=500',
                'https://img1.baidu.com/it/u=4211516160,8560457&fm=253&fmt=auto&app=120&f=JPEG?w=1280&h=800',
                'https://img0.baidu.com/it/u=1540087360,2619938965&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=500'
            ]
        }
    },
    created(){

    },
    methods:{
        onSuccess(times){
            this.dialog=false
            this.sendCode()
        },
        onFail(){

        },
        onRefresh(){

        },
        //登录
        login(){
            if (this.$refs.form.validate()) {
                this.hzLogin()
            }
        },
        //管理员登录
        adlogin(){
            this.$router.push('/ad_login')
        },
        async hzLogin(){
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
                this.codeText = "点击获取";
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
                this.codeText = "点击获取";
                this.suffix=false
            });
        }
    }
}
</script>
<style scoped>
.content{
    z-index: 99;
    background-image: url(../../assets/cq/new_login/hz-login.png);
    width: 100vw;
    height: 100vh;
    background-size: 100% 100%;
    position: relative;
}
.content_title{
    background: #fff;
    width: 350px;
    height: 400px;
    border: 1px solid #ccc;
    border-radius: 16px;
    box-shadow: 0px 10px 29px 0px rgba(194,215,252,0.2), 0px 2px 4px 0px rgba(0,0,0,0.2);
    position: absolute;
    top: calc(50vh - 180px);
    right: 180px;
    box-sizing: border-box;
}
.wrap_title{
    width: 100%;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.title{
    width: auto;
    font-size: 14px;
    color: #3274D5;
    font-family: Source Han Serif CN;
    font-weight: 600;
    height: 60px;
    line-height: 60px;
    border-bottom: 1px solid #ccc;
}
.content_form{
    margin-top: 20px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.content_gly{
    display: flex;
    align-items: center;
    justify-content: center;
}
.content_gly_sp{
    color: #3274D5;
    display: block;
    height: 40px;
    line-height: 40px;
    cursor: pointer;
}
.content_btn{
    display: flex;
    align-items: center;
    justify-content: center;
}
.btn{
    display: block;
    width: 281.6px;
    height: 40px;
    border-radius: 20px;
    color: #fff;
    font-weight: 400;
    font-family: Source Han Serif CN;
    font-size: 18px;
    background: linear-gradient(270deg, #5B7EF1 0%, #2570CD 100%);
}
</style>