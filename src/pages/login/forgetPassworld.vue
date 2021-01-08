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
              depressed
              color="#64b5f6"
              @click="getNoteCode1"
              ripple
              dark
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
        </v-row>
      </v-form>
      <v-row justify="center">
        <v-btn
          text
          @click="
            () => {
              $router.replace('/');
            }
          "
          color="primary"
          >去登录</v-btn
        >
      </v-row>
      <v-row justify="center">
        <v-btn
          class="ma-2"
          color="#64b5f6"
          dark
          ripple
          large
          min-width="250"
          @click="goPage"
          >确定</v-btn
        >
      </v-row>
      <!-- <v-dialog v-model="dialog" :max-width="w">
        <slide-verify
          :l="42"
          :r="10"
          :w="w"
          :h="h"
          @success="onSuccess"
          @fail="onFail"
          @refresh="onRefresh"
          :slider-text="text"
        ></slide-verify>
      </v-dialog> -->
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
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡')!=-1,
      dialog: false,
      msg: "",
      text: "向右滑",
      w: document.body.clientWidth * 0.8,
      h: 250,
      valid: true,
      pasShow: false,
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
      Pasrules: [
        (v) => !!v || "密码不能为空",
        (v) => (v && v.length <= 12 && v.length >= 6) || "密码长度应在6-12位",
      ],
    };
  },
  created() {},
  methods: {
    async onSuccess() {
      this.$message.success("验证成功");
      this.dialog = false;
      await checkNoteCode({
        phone: this.mobilePhone,
        uuid: this.uuid,
        code: this.noteCode,
      }).then(async (res) => {
        await changePassworldApi({ uuid: res, password: this.passworld }).then(
          async (res1) => {
            this.$message.success("修改成功");
            await loginApi({
              account: this.mobilePhone,
              password: this.passworld,
            }).then(async (res2) => {
              let tempSelectList = this.$bit.storage.getItem("tempSelectList");
              await this.$bit.storage.clear();
              await this.$bit.session.clear();
              await this.$bit.storage.setItem("isLogin", true);
              await this.$bit.storage.setItem("isToken", res2);
              let isLogin = Boolean(localStorage["isLogin"]);
              await this.$store.commit("isLogin", isLogin);
              await this.$store.commit("isToken", res2);
              if (tempSelectList) {
                this.$bit.storage.setItem("tempSelectList", tempSelectList);
              }
              //获取用户信息
              this.$api.getGrInfo().then(async (res3) => {
                //存到vuex
                res3.userinfo.dqdwlb = res3.dqdwlb[0].dwlb;
                await this.$store.commit("userInfo/set", res3);
                await this.$router.replace("/index");
              });
            });
          }
        );
      });
    },
    onFail() {
      this.$message.error("验证失败");
    },
    onRefresh() {
      this.msg = "";
    },
    getNoteCode1() {
      getNoteCode({ phone: this.mobilePhone }).then((resp) => {
        this.$message.success("发送成功");
        this.uuid = resp;
        //倒计时
        let num = 60;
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
      });
    },
    async goPage() {
      if (this.$refs.form.validate()) {
        await checkNoteCode({
          phone: this.mobilePhone,
          uuid: this.uuid,
          code: this.noteCode,
        }).then(async (res) => {
          await changePassworldApi({
            uuid: res,
            password: this.passworld,
          }).then(async (res1) => {
            this.$message.success("修改成功");
            await loginApi({
              account: this.mobilePhone,
              password: this.passworld,
            }).then(async (res2) => {
              let tempSelectList = this.$bit.storage.getItem("tempSelectList");
              await this.$bit.storage.clear();
              await this.$bit.session.clear();
              await this.$bit.storage.setItem("isLogin", true);
              await this.$bit.storage.setItem("isToken", res2);
              let isLogin = Boolean(localStorage["isLogin"]);
              await this.$store.commit("isLogin", isLogin);
              await this.$store.commit("isToken", res2);
              if (tempSelectList) {
                this.$bit.storage.setItem("tempSelectList", tempSelectList);
              }
              //获取用户信息
              this.$api.getGrInfo().then(async (res3) => {
                //存到vuex
                res3.userinfo.dqdwlb = res3.dqdwlb[0].dwlb;
                await this.$store.commit("userInfo/set", res3);
                await this.$router.replace("/index");
              });
            });
          });
        });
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