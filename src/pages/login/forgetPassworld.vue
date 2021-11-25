<template>
  <v-container id="wrap" fluid>
    <v-container id="content">
      <v-row class="applogo1" justify="center">
        <!-- <v-img v-if="!isBaoJi" src="@/assets/applogo1.gif"></v-img> -->
      </v-row>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-tablet-android"
              placeholder="请输入手机号"
              color="#9575cd"
              v-model="mobilePhone"
              :rules="Mobilerules"
              :maxlength="11"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" style="display: flex">
            <v-text-field
              prepend-icon="mdi-whatsapp"
              placeholder="请输入验证码"
              color="#9575cd"
              v-model="noteCode"
              style="width: 60%"
              :rules="Cardrules"
              :maxlength="6"
              dense
            ></v-text-field>
            <v-btn
              style="color: #fff"
              depressed
              color="#64b5f6"
              @click="getNoteCode1"
              ripple
              :disabled="!check_phone || !canSendCode"
              >{{ noteCodeText }}</v-btn
            >
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-lock"
              placeholder="请输入登录密码"
              color="#9575cd"
              v-model="passworld"
              :rules="Pasrules"
              :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
              :type="pasShow ? 'text' : 'password'"
              @click:append="pasShow = !pasShow"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-lock-check"
              placeholder="请确认登录密码"
              color="#9575cd"
              v-model="passworldSet"
              :rules="Pasrules"
              :append-icon="pasShowSet ? 'mdi-eye' : 'mdi-eye-off'"
              :type="pasShowSet ? 'text' : 'password'"
              @click:append="pasShowSet = !pasShowSet"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
      <v-row justify="start">
        <v-btn
          text
          color="#64B5F6"
          dark
          @click="
            () => {
              $router.go(-1);
            }
          "
          >返回</v-btn
        >
      </v-row>
      <v-row justify="center">
          <vue-simple-verify ref="verify" @success="success" />
      </v-row>
      <v-row justify="center">
        <v-btn
          class="ma-2"
          color="#64b5f6"
          style="color:#fff"
          ripple
          large
          min-width="250"
          @click="goPage"
          :disabled="!hdyz"
          >确定</v-btn
        >
      </v-row>
    </v-container>
  </v-container>
</template>
<script>
import {
  getNoteCode,
  checkNoteCode,
  changePassworldApi,
  loginApi,
} from "../../apis/login-login";
export default {
  data() {
    return {
      isBaoJi: window.baseConfig.versionType.indexOf("宝鸡") != -1,
      dialog: false,
      msg: "",
      text: "向右滑",
      w: document.body.clientWidth * 0.8,
      h: 250,
      valid: true,
      pasShow: false,
      pasShowSet: false,
      noteCodeText: "点击获取",
      mobilePhone: "",
      uuid: "",
      Mobilerules: [
        (v) => !!v || "手机号不能为空",
        (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
      ],
      noteCode: "",
      Cardrules: [(v) => !!v || "验证码不能为空"],
      passworld: "",
      passworldSet: "",
      Pasrules: [
        (v) => !!v || "密码不能为空",
        (v) =>
          (v &&
            v.length >= 8 &&
            /^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(
              v
            )) ||
          "密码由8位以上数字、大小写字母、特殊字符组成",
      ],
      //滑动验证成功
      hdyz:false
    };
  },
  created() {},
  computed: {
    //检查手机号是否输入正确或后台验证手机号是否能够注册
    check_phone() {
      return /^1[3456789]\d{9}$/.test(this.mobilePhone);
    },
    //检查能否发送短信验证码
    canSendCode() {
      return this.noteCodeText == "重新获取" || this.noteCodeText == "点击获取";
    },
  },
  methods: {
    //滑动验证
    success(){
      this.hdyz=true
    },
    getNoteCode1() {
      this.$http.get(`/v1/user/account/forget/register?userPhone=${this.mobilePhone}&type=forget`).then(res=>{
        this.$message.success("发送成功");
        //倒计时
        let num = 120;
        let timer = setInterval(() => {
          --num;
          if (num > 0) {
            let numStr = num > 9 ? num + "" : "0" + num;
            this.noteCodeText = numStr + "秒";
          } else {
            clearInterval(timer);
            this.noteCodeText = "重新获取";
          }
        }, 1000);
      })
    },
    async goPage() {
      if (this.$refs.form.validate()) {
        if (this.passworld == this.passworldSet) {
            await changePassworldApi({
              lxdh: this.mobilePhone,
              password: this.passworld,
              checkData:{
                phoneNumByToken:this.mobilePhone,
                userCode:this.noteCode,
                type:'forget'
              }
            }).then(async (res1) => {
              this.$message.success("修改成功");
              // await this.$router.replace("/login");
              await loginApi({
                account: this.mobilePhone,
                password: this.passworld,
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
        } else {
          this.$confirm("密码不一致,请检查!", [
            {
              text: "知道了",
            },
          ]);
        }
      }
    },
  },
};
</script>
<style>
#wrap {
  /* background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%); */
  height: 100%;
}
#content {
  margin-top: 30px;
}
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: auto;
  padding-top: 30px;
  padding-bottom: 30px;
}
.slide-verify-slider {
  margin-top: 0px !important;
}
.slide-verify-slider-mask {
  background: #64b5f6 !important;
}
</style>