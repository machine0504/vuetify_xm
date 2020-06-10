<template>
  <v-container class="containerLogin" fluid>
      <v-layout align-center justify-center class="mt-5">
    <v-flex xs12 sm12 md12>
      <v-card class="elevation-12 login">
        
        <v-row class="applogo1" justify="center">
            <v-img src="@/assets/applogo1.gif"></v-img>
        </v-row>
        <v-row justify="center">
            <h2 style="color:#ffffff;margin-top: 5px;">一体化平台</h2>
        </v-row>
        <v-card-text>
          <v-form
            ref="form"
            lazy-validation
            v-model="valid"
          >
            <v-text-field
              prepend-icon="mdi-account"
              name="login"
              dark
              v-model="username"
              :rules="usernameRules"
              label="账号"
              id="login"
              type="text"
            ></v-text-field>
            <v-text-field
              prepend-icon="mdi-lock"
              v-model="password"
              :rules="passwordRules"
              name="password"
              dark
              label="密码"
              id="password"
              type="password"
            ></v-text-field>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="goPage" dark>注册账号</v-btn>
          <!-- <v-btn dark color="pink" @click="testapi">Login</v-btn> -->
          <v-spacer></v-spacer>
          <v-btn text @click="forgetPassworld" dark>忘记密码</v-btn>
        </v-card-actions>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn width="80%" dark ripple large min-width="250" color="#0099e1" center @click="testapi">登&nbsp;录</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn width="80%" outlined color="#0099e1" ripple large min-width="250" center @click="dialog=true">其它登录</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>

    </v-flex>

    <v-dialog
      v-model="dialog"
    >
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


    <v-snackbar
      v-model="snackbar"
      top
      color="#069bff"
    >
      {{ snackbarText }}
      <v-btn
        color="#fff"
        text
        @click="snackbar = false"
      >
        Ok
      </v-btn>
    </v-snackbar>

  </v-layout>
  </v-container>
</template>
<script>
// import {http} from '@/common/http'
import {loginApi} from '../../apis/login-login'
export default {
    data(){
        return{
          snackbar: false,
          snackbarText: '',
          dialog: false,
          valid: true,
          username:'',
          usernameRules: [
            v => !!v || '用户名不能为空',
            v => (v && v.length >= 4) || '用户名不能少于四位',
          ],
          password: '',
          passwordRules: [
            v => !!v || '密码不能为空',
            v => (v && v.length >= 4) || '密码不能少于四位',
            // v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
          ],
        }
    },
    methods:{
        testapi(){
          if(this.$refs.form.validate()){
            console.log("111");
            loginApi({"account": this.username,"password":this.password}).then(resp => {
                localStorage['isLogin']= resp;
                let isLogin=Boolean(localStorage['isLogin'])
                this.$store.commit('isLogin',isLogin)
                this.$router.replace('/index');

            }).catch((err) => {
                this.$message.error(err)
            })
          }
 


        },
        goPage(){
          this.$router.replace('register')
        },
        forgetPassworld(){
          this.$router.replace('forgetPassworld')
        },
    }
}
</script>
<style scoped>
.login {
  background: linear-gradient(to top, #e8e9e9 10%, #0099e1 100%);
  height: 100%;
}

.applogo1{
	width: 55%;
	max-width: 250px;
	margin: auto;
	padding-top: 20px;
}
.containerLogin{
  background: linear-gradient(to top, #d1dddd 5%, #ffffff 100%);
  height: 100%;
  width: 100%;
}
</style>