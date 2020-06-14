<template>
  <v-container id="content" fluid>
    <v-container>
      <v-row class="applogo1" justify="center">
        <v-img src="@/assets/applogo1.gif"></v-img>
      </v-row>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              prepend-icon="mdi-account"
              name="login"
              dark
              v-model="username"
              :rules="usernameRules"
              label="账号"
              color="#9575cd"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              prepend-icon="mdi-lock"
              v-model="password"
              :rules="passwordRules"
              name="password"
              dark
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
        <v-btn text @click="goPage" dark>注册账号</v-btn>
        <v-btn text @click="forgetPassworld" dark>忘记密码</v-btn>
      </v-row>
      <v-row justify="center">
        <v-btn class="ma-2" dark ripple large min-width="250" color="#64B5F6" @click="testapi">
          登录
          <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
        </v-btn>
      </v-row>
      <v-row justify="center">
        <v-btn outlined color="#0099e1" ripple large min-width="250" center @click="dialog=true">
          其它登录
          <v-icon dark right>mdi-send-circle-outline</v-icon>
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

      <v-snackbar v-model="snackbar" top color="#069bff">
        {{ snackbarText }}
        <v-btn color="#fff" text @click="snackbar = false">Ok</v-btn>
      </v-snackbar>
    </v-container>
  </v-container>
</template>
<script>
// import {http} from '@/common/http'
import { loginApi } from "../../apis/login-login";
export default {
  data() {
    return {
      snackbar: false,
      snackbarText: "",
      dialog: false,
      valid: true,
      username: "",
      pasShow: false,
      usernameRules: [v => !!v || "账号不能为空"],
      password: "",
      passwordRules: [v => !!v || "密码不能为空"]
    };
  },
  methods: {
    testapi() {
      if (this.$refs.form.validate()) {
        loginApi({ account: this.username, password: this.password })
          .then(res => {
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            this.$http.get("/system/config").then(res => {
              if (
                localStorage["version"] !== undefined &&
                localStorage["dictionary"] !== undefined
              ) {
                if (localStorage["version"] !== res.version) {
                  localStorage["version"] = res.version;
                  this.$http.get("/dictionary/all").then(res => {
                    localStorage["dictionary"] = JSON.stringify(res);
                  });
                }
              } else {
                this.$http.get("/dictionary/all").then(res => {
                  localStorage["dictionary"] = JSON.stringify(res);
                });
                this.$http.get("/system/config").then(res => {
                  localStorage["version"] = res.version;
                });
              }
            });
            this.$router.replace("/index");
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
  },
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
  background: linear-gradient(to top, #64b5f6 10%, #b2ebf2 100%);
  height: 100%;
}
</style>