<template>
    <div class="final_wrap">
    <div class="final_topimg">
      <img :src="topBannerImg" alt="" class="topimg" @load="resize_img">
    </div>
    <div class="final_select">
      <v-tabs v-model="tab" fixed-tabs centered color="#2699FF" height="48px" @change="login">
        <v-tab :value="0">刷脸登录</v-tab>
        <v-tab :value="1">密码登录</v-tab>
      </v-tabs>
    </div>
    <div class="final_form">
        <v-container style="padding:0 24px">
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
                            background-color="#F6F7F9"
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
                            background-color="#F6F7F9"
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