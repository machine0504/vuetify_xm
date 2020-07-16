<template>
  <v-container id="content" fluid>
    <v-container>
      <v-row class="applogo1" justify="center">
        <v-img src="@/assets/applogo1.gif"></v-img>
      </v-row>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12">
            <v-text-field
              prepend-icon="mdi-account"
              name="login"
              v-model="username"
              :rules="usernameRules"
              label="账号"
              color="#9575cd"
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-text-field
              prepend-icon="mdi-lock"
              v-model="password"
              :rules="passwordRules"
              name="password"
              label="密码"
              color="#9575cd"
              :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
              :type="pasShow ? 'text' : 'password'"
              @click:append="pasShow = !pasShow"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
      <v-row justify="space-between">
        <v-btn text @click="goPage">注册账号</v-btn>
        <v-btn text @click="forgetPassworld">忘记密码</v-btn>
      </v-row>
      <v-row justify="center">
        <v-btn class="ma-2" dark ripple large min-width="250" color="#64B5F6" @click="testapi">
          登录
          <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
        </v-btn>
      </v-row>
      <v-row justify="center">
        <v-btn
          outlined
          color="#0099e1"
          ripple
          large
          min-width="250"
          center
          @click="dialog=true"
        >其它登录方式</v-btn>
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
            <v-btn text color="primary" @click="finger">指纹登录</v-btn>
            <v-spacer></v-spacer>
          </v-card-actions>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text color="primary" @click="yanzhen">验证码登录</v-btn>
            <v-spacer></v-spacer>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-container>
  </v-container>
</template>
<script>
// import {http} from '@/common/http'
import { loginApi } from "../../apis/login-login";
import { baseconf } from "../../common/baseurl";
export default {
  data() {
    return {
      dialog: false,
      valid: true,
      username: "",
      pasShow: false,
      usernameRules: [v => !!v || "账号不能为空"],
      password: "",
      passwordRules: [v => !!v || "密码不能为空"],
      //接口返回参数
      userid: 0
    };
  },
  mounted(){
    // //当浏览器放大字体时，字体进行等比例缩放---
    // var $dom = document.createElement('div');
    // $dom.style = 'font-size:10px;';
    // document.body.appendChild($dom);
    // // 计算出放大后的字体
    // var scaledFontSize = parseInt(window.getComputedStyle($dom, null).getPropertyValue('font-size'));
    // document.body.removeChild($dom);
    // // 计算原字体和放大后字体的比例
    // var scaleFactor = 10 / scaledFontSize;
    
    // var originRootFontSize = parseInt(window.getComputedStyle(document.documentElement, null).getPropertyValue('font-size'));
    // // document.documentElement.style.fontSize = originRootFontSize * scaleFactor * scaleFactor + 'px';
    // console.log("bbb---");
    // console.log(document.getElementsByTagName("label")[0]);
    // let labelArry = document.getElementsByTagName("label");
    // for(let i = 0; labelArry.length > i; i++){
    //   labelArry[i].style.fontSize = 0.875 + "rem";
    // }
    // //当浏览器放大字体时，进行等比例缩放---
  },
  created() {
    this.ifLogined();
  },
  methods: {
    async ifLogined(){
      let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
      if(grInfo){
        await this.$http.get("/v1/user/getSession").then(res => {
          console.log("res");
          console.log(res);
          if(res){
            if (baseconf.sysid == "yth") {
              this.$router.replace("/index");
            } else {
              this.$router.replace("/ctt");
            }
          }

        }).catch(err=>{
          console.log("err");
          console.log(err);
        });
      }

    },
    yanzhen() {
      this.$router.push("checking");
    },
    finger() {
      this.$router.push("finger");
    },
    async testapi() {
      if (this.$refs.form.validate()) {
        await loginApi({ account: this.username, password: this.password })
          .then(async res => {
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            //依据本地配置参数，跳转不同首页
            if (baseconf.sysid == "yth") {
              //登陆之后 有目标路由就跳往目标路由
              //获取用户信息
              await this.$api.getGrInfo().then(async res => {
                //存到vuex
                await this.$store.commit("userInfo/set", res);
                if (this.$route.query._topath) {
                  let _topath = decodeURIComponent(this.$route.query._topath);
                  this.$router.replace(`${_topath}`);
                } else if (this.$route.query._id) {
                  this.userid = res.userid;
                  this.$router.replace(
                    `/user/joinunit?dwid=${this.$route.query.dwid}&userid=${this.userid}&dwqch=${this.$route.query.dwqch}`
                  );
                } 
                else {
                  this.$router.replace("/index");
                }
              });
            } else if (baseconf.sysid == "ctt") {
              this.$router.replace("/ctt");
            } else {
              this.$router.replace("/index");
            }
          })
          .catch(err => {
            this.$message.error(err);
          });
      }
    },
    goPage() {
      this.$router.replace("register");
    },
    forgetPassworld() {
      this.$router.replace("forgetPassworld");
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