<template>
    <div class="wrap">
        <v-container :fluid="$bit.deviceType == 'Mobile'?true:false" style="position:relative">
            <div class="top_content">
                <div><span class="dl_text">刷脸登录</span></div>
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
                            v-model="grqch"
                            placeholder="请输入姓名"
                            prepend-inner-icon="mdi-account-outline"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            background-color="#fff"
                            :rules="grqchRules"
                        ></v-text-field>
                        <template>
                        <v-text-field
                            v-model="zjhm"
                            placeholder="请输入证件号码"
                            prepend-inner-icon="mdi-badge-account-horizontal-outline"
                            filled
                            rounded
                            dense
                            color="#3B94FF"
                            maxlength="18"
                            :counter="18"
                            clearable
                            background-color="#fff"
                            :rules="zjhmRules"
                        ></v-text-field>
                        </template>
                    </v-col>
                </v-row>
            </v-form>
            <div class="footer_content">
                <div class="btn_wrap">
                    <button class="btn" @click="facelogin">人脸识别认证</button>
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
            grqch:'',
            zjhm:'',
            zjhmRules: [
                v => !!v || "身份证不能为空",
                v =>
                /(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
                "身份证格式不正确"
            ],
            grqchRules: [v => !!v || "姓名不能为空"],
            isHanzhong: window.baseConfig.versionType.indexOf('汉中') != -1,
        }
    },
    created(){},
    methods:{
        //密码登录
        login(){
            this.$router.push('/login')
        },
        //刷脸登录
        async facelogin(){
            if (this.$refs.form.validate()) {
                await window.bitPlugins.bitKyc({
                    grqch: this.grqch,//姓名
                    zjhm: this.zjhm.toLocaleUpperCase()//身份证号
                }).then(async res=>{
                    if(res.msg == "活体核验成功"){
                        await this.$http.post('/sys/login/loginByNameAndSfzh',{
                                grqch:this.grqch,
                                zjhm:this.zjhm,
                                DLSHI:window.dlshi?window.dlshi:'',
                                DLQX:window.dlqx?window.dlqx:''
                            }).then(async res=>{
                                localStorage["isLogin"] = true;
                                localStorage["isToken"] = JSON.parse(res).token;
                                let isLogin = Boolean(localStorage["isLogin"]);
                                this.$store.commit("isLogin", isLogin);
                                this.$store.commit("isToken", JSON.parse(res).token);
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
                    }else{
                        this.$message.error(res.msg);
                    }
                }).catch(err=>{
                    this.$message.error(err);
                })
            }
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