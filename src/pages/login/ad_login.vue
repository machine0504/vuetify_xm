<template>
    <div class="content">
        <div class="content_title">
            <div class="wrap_title">
                <div class="title">欢迎登录商品房预售资金监管平台</div>
            </div>
            <div class="content_form">
                <v-form ref="form" lazy-validation v-model="valid">
                    <v-row>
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
                    </v-row>
                </v-form>
            </div>
            <div class="content_gly">
                <span class="content_gly_sp" @click="ptlogin">普通用户登录</span>
            </div>
            <div class="content_btn">
                <button class="btn" @click="login">
                    <span style="margin-right:20px">登</span>
                    <span style="margin-left:20px">录</span>
                </button>
            </div>
        </div>
    </div>
</template>
<script>
import { loginApi } from '../../apis/login-login';
export default {
    data(){
        return{
            valid:true,
            username:'',
            usernameRules: [v => !!v || '手机号不能为空'],
            password:'',
            passwordRules: [v => !!v || '密码不能为空'],
            pasShow: false,
        }
    },
    created(){

    },
    methods:{
        //登录
        login(){
            if (this.$refs.form.validate()) {
                this.hzLogin()
            }
        },
        //普通用户登录
        ptlogin(){
            this.$router.push('/login')
        },
        async hzLogin(){
            if(this.username&&this.username=='AITT'){
                await loginApi({
                    account: this.username,
                    password: this.password
                }).then(async res => {
                    //密码过期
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
                }).catch(err => {
                    if (err == '密码已失效请修改您的密码') {
                        this.$confirm('密码失效!',[{
                            text:'知道了'
                        }])
                    }
                });
            }else{
                this.$confirm('仅支持AITT用户登录!',[{
                    text:'知道了',
                    onPress:()=>{
                        this.$router.push('/login')
                    }
                }])
            }
        },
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