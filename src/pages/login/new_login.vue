<template>
    <div class="wrap animated bounce bounceOutLeft" id="dowebok">
        <v-container :fluid="$bit.deviceType == 'Mobile'?true:false">
            <div class="top_content">
                <div @click="register"><v-icon dark color="#333333">mdi-arrow-left</v-icon></div>
                <div><span class="dl_text">登录账号</span></div>
                <div><span class="zc_text" @click="register">注册账号</span></div>
            </div>
            <div class="aside_content">
                <div class="img_logo">
                    <img src="../../assets/cq/new_login/logo.svg" alt="">
                </div>
                <div class="text_logo">
                    一体化
                </div>
            </div>
            <v-form ref="form" lazy-validation v-model="valid">
                <v-row>
                    <v-col cols="12">
                        <v-text-field
                            placeholder="请输入手机号"
                            prepend-inner-icon="mdi-cellphone-android"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#fff"
                            :rules="usernameRules"
                        ></v-text-field>
                        <v-text-field
                            placeholder="请输入密码"
                            prepend-inner-icon="mdi-lock"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#fff"
                            :rules="passwordRules"
                            :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'" :type="pasShow ? 'text' : 'password'" @click:append="pasShow = !pasShow"
                        ></v-text-field>
                        <v-text-field
                            placeholder="请输入短信验证码"
                            prepend-inner-icon="mdi-android-messages"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#fff"
                            :rules="coderules"
                            append-icon="mdi-email-send-outline"
                            v-if="isChongQing"
                        ></v-text-field>
                    </v-col>
                </v-row>
            </v-form>
            <div class="forget_pas" @click="forgetPassworld">忘记密码</div>
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn" @click="login">登录</button>
                </div>
                <div class="qt"> 
                    <div class="slide"></div>
                    <div class="qtlogin">其它登录方式</div>
                    <div class="slide"></div>
                </div>
                <div class="message" @click="yanzhen">
                    <img src="../../assets/cq/new_login/短信.svg" alt="">
                </div>
                <template v-if="dqCity">
                    <div class="city_wrap">
                        <div class="city">
                            <span>当前城市:</span>
                            <a @click="showOverlayCity" class="dqcity">{{ dqCity }}
                                <v-icon size="24" style="color: #1976d2">mdi-chevron-down</v-icon>
                            </a>
                            <a  v-if="!isBaoJi&&!isChongQing" @click="goPlatformService" class="Platform">信息公示</a>
                        </div>
                    </div>
                </template>
            </div>
        </v-container>
    </div>
</template>
<script>
import Vue from 'vue'
//animate动画
import animate from 'animate.css'
Vue.use(animate)
export default {
    inject: ['showOverlayCity', 'hideOverlayCity'],
    data(){
        return{
            pasShow: false,
            valid:true,
            usernameRules: [v => !!v || '手机号不能为空'],
            passwordRules: [v => !!v || '密码不能为空'],
            coderules: [v => !!v || "验证码不能为空"],
            isBaoJi: window.baseConfig.versionType.indexOf('宝鸡') != -1,
            isXingTai: window.baseConfig.versionType.indexOf('邢台') != -1,
            isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
        }
    },
    created(){

    },
    computed:{
        dqCity() {
            return window.baseConfig.versionType;
        },
    },
    methods:{
        //注册
        register(){
            this.showOverlayCity('/register');
        },
        //登录
        login(){
            if (this.$refs.form.validate()) {

            }
        },
        //信息公示
        goPlatformService() {
            this.$router.push('/service_platform');
        },
        //验证码登录
         yanzhen() {
            this.$router.push('checking');
        },
        //忘记密码
        forgetPassworld() {
            this.$router.push('/forgetPassworld');
        },
    }
}
</script>
<style lang="scss" scoped>
.wrap{
    width:100%;
    height:100%;
    background: linear-gradient(180deg, #AECEF9 0%, #FFFFFF 100%);
    position: inherit;
    .top_content{
        display: flex;
        justify-content: space-between;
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
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 47px;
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
    .forget_pas{
        text-align: right;
        font-family: PingFang SC-Regular, PingFang SC;
        font-weight: 400;
        color: #3B94FF;
        letter-spacing: 2px;
        font-size: 14px;
        cursor: pointer;
    }
    .footer_content{
        margin-top: 28px;
        .btn_wrap{
            display: flex;
            justify-content: center;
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
        .qt{
            display: flex;
            align-items: center;
            justify-content: center;
            margin-top: 50px;
            .slide{
                width: 30%;
                height: 1px;
                background: #cccccc;
            }
            .qtlogin{
                width: 40%;
                color: #666666;
                height: 20px;
                line-height: 20px;
                text-align: center;
            }
        }
        .message{
            margin-top: 20px;
            display: flex;
            justify-content: center;
            cursor: pointer;
            img{
                display: block;
            }
        }
        .city_wrap{
            position: absolute;
            bottom: 20px;
            left: 0;
            right: 0;
            .city{
                display: flex;
                justify-content: center;
                align-items: center;
                flex-wrap: nowrap;
                .dqcity{
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    color: #1976d2;
                }
                .Platform{
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    color: #1976d2;
                    margin-left:20px;
                    cursor: pointer;
                }
            }
        }
    }
}
</style>