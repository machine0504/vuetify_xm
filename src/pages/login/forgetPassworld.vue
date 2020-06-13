<template>
  <v-container id="wrap" fluid>
    <v-container id="content">
      <v-row class="applogo1" justify="center">
        <v-img src="@/assets/applogo1.gif"></v-img>
      </v-row>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-tablet-android"
              dark
              placeholder="请输入手机号"
              color="#9575cd"
              v-model="mobilePhone"
              :rules="Mobilerules"
              :maxlength="11"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" style="display:flex">
            <v-text-field
              prepend-icon="mdi-whatsapp"
              dark
              placeholder="请输入验证码"
              color="#9575cd"
              v-model="noteCode"
              style="width:60%"
              :rules="Cardrules"
              :maxlength="6"
              dense
            ></v-text-field>

            <v-btn depressed color="#64b5f6" dark @click="getNoteCode1" ripple>{{noteCodeText}}</v-btn>
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-lock"
              dark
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
        <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
          确定
          <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
        </v-btn>
      </v-row>

      <v-snackbar v-model="snackbar" top color="#069bff">
        {{ snackbarText }}
        <v-btn color="#fff" text @click="snackbar = false">Ok</v-btn>
      </v-snackbar>
    </v-container>
  </v-container>
</template>
<script>
import {
  getNoteCode,
  checkNoteCode,
  changePassworldApi
} from "../../apis/login-login";
export default {
  data() {
    return {
      valid: true,
      pasShow: false,
      noteCodeText: "点击获取",
      snackbar: false,
      snackbarText: "",
      mobilePhone: "",
      uuid: "",
      checkbox: false,
      isShowBar: true,
      items: ["开发企业", "银行", "经纪公司", "事业单位"],
      selectShow: false,
      Mobilerules: [
        v => !!v || "手机号不能为空",
        v => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确"
      ],
      noteCode: "",
      Cardrules: [v => !!v || "验证码不能为空"],
      passworld: "",
      Pasrules: [
        v => !!v || "密码不能为空",
        v => (v && v.length <= 12 && v.length >= 6) || "密码长度应在6-12位"
      ]
    };
  },
  created() {},
  methods: {
    getNoteCode1() {
      getNoteCode({ phone: this.mobilePhone })
        .then(resp => {
          this.$message.success("发送成功");
          console.log("111");
          console.log(resp);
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
        })
        .catch(err => {
          this.$message.error(err);
        });
    },
    selectTrue() {
      this.selectShow = true;
    },
    returnPage() {
      this.$router.replace("/");
    },
    goPage() {
      if (this.$refs.form.validate()) {
        checkNoteCode({
          phone: this.mobilePhone,
          uuid: this.uuid,
          code: this.noteCode
        })
          .then(resp => {
            console.log("222");
            console.log(resp);
            changePassworldApi({ uuid: resp, password: this.passworld })
              .then(resp => {
                console.log("333");
                console.log(resp);
                this.$message.success("修改成功");
                this.$router.replace("/");
              })
              .catch(err => {
                this.$message.error(err);
              });
          })
          .catch(err => {
            this.$message.error(err);
          });
      }

      // this.$router.replace('/login')
    }
  }
};
</script>
<style scoped>
#wrap {
  background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%);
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
</style>