<template>
  <v-container id="content" fluid>
    <v-container>
      <v-row class="applogo1" justify="center">
        <!-- <v-img v-if="!isBaoJi" src="@/assets/applogo1.gif"></v-img> -->
      </v-row>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12">
            <v-text-field
              prepend-icon="mdi-tablet-android"
              placeholder="请输入手机号"
              color="#9575cd"
              v-model="mobile"
              :rules="Mobilerules"
              :maxlength="11"
              :counter="11"
            ></v-text-field>
            <!-- 验证码的按钮 -->
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" style="display:flex">
            <v-text-field
              dense
              prepend-icon="mdi-whatsapp"
              placeholder="请输入验证码"
              color="#9575cd"
              v-model="code"
              :rules="Cardrules"
              :maxlength="6"
              :counter="6"
              style="width:60%"
            ></v-text-field>
            <v-btn
              depressed
              style="color:#fff"
              :disabled="!check_phone || !canSendCode"
              color="#64B5F6"
              ripple
              @click="sendCode"
            >{{noteCodeText}}</v-btn>
          </v-col>
        </v-row>
      </v-form>
      <v-row justify="space-between">
        <v-btn text @click="goPage">密码登录</v-btn>
        <!-- <v-btn text dark @click="dialog=true">其它登录</v-btn> -->
      </v-row>
      <v-dialog v-model="hdyz" width="95%" style="height:200px">
        <v-container fluid>
          <v-row justify="center">
              <vue-simple-verify ref="verify" @success="success"/>
          </v-row>
        </v-container>
      </v-dialog>
      <v-row justify="center">
        <v-btn class="ma-2" ripple large min-width="250" color="#64B5F6" @click="testapi" style="color:#fff" :disabled="hdyz">
          登录
        </v-btn>
      </v-row>
      <v-dialog v-model="dialog" width="70%">
        <v-card>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text color="primary">刷脸登录</v-btn>
            <v-spacer></v-spacer>
          </v-card-actions>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text color="primary">指纹登录</v-btn>
            <v-spacer></v-spacer>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡')!=-1,
      dialog: false,
      valid: true,
      noteCodeText: "点击获取", //获取验证码按钮的文字
      mobile: "",
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      Cardrules: [v => !!v || "验证码不能为空"],
      code: "",
      uuid: "",
      //
      hdyz:false,
      versionType:window.baseConfig.versionType
    };
  },
  computed: {
    //检查手机号是否输入正确或后台验证手机号是否能够注册
    check_phone() {
      return /^1[3456789]\d{9}$/.test(this.mobile);
    },
    //检查能否发送短信验证码
    canSendCode() {
      return this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取";
    }
  },
  methods: {
            //滑动验证
    async success(){
      this.$refs.verify.reset()
          await this.$http.post('/sys/login/loginWithSMSCode',{
            	"uuid":this.uuid,
              "code":this.code,
              "phone":this.mobile,
          }).then(res => {
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            //依据本地配置参数，跳转不同首页
            if (this.$route.query.id === "1") {
              this.$http.get("/v1/user/getSession").then(res => {
                this.userid = res.userid;
              });
              this.$router.replace(
                `/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}`
              );
            } else {
              this.$router.replace("/index");
            }
          })
    },
    async testapi() {
      if (this.$refs.form.validate()) {
        if(this.versionType.indexOf('重庆')!=-1){
          this.hdyz=true
        }else{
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
      }
    },
    goPage() {
      this.$router.replace("/login");
    },
    sendCode() {
      if (this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取") {
        //倒计时
        let num = 120;
        this.noteCodeText = num + "秒";
        this.timer = setInterval(() => {
          --num;
          if (num > 0) {
            let numStr = num > 9 ? num + "" : "0" + num;
            this.noteCodeText = numStr + "秒";
          } else {
            clearInterval(this.timer);
            this.noteCodeText = "重新获取";
          }
        }, 1000);
        this.$http
          .post("/v1/user/sendVerificationCode", {
            phone: this.mobile,
            type:"wjmm"
          })
          .then(res => {
            console.log(res);
            this.uuid = res;
          });
      }
    }
  }
};
</script>
<style scoped>
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: auto;
  padding-top: 24px;
}
#content {
  /* background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%); */
  height: 100%;
}
</style>
