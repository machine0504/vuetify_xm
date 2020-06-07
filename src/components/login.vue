<template>
  <v-layout align-center justify-center>
    <v-flex xs12 sm8 md4>
      <v-card class="elevation-12" color="#ececec3f">
        
        <v-row class="applogo1" justify="center">
			<v-img width="20%" src="@/assets/applogo1.gif"></v-img>
        </v-row>
        <v-row justify="center">
            <h2 style="color:#ffffff">一体化平台</h2>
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
              label="Login"
              id="login"
              type="text"
            ></v-text-field>
            <v-text-field
              prepend-icon="mdi-lock"
              v-model="password"
              :rules="passwordRules"
              name="password"
              dark
              label="Password"
              id="password"
              type="password"
            ></v-text-field>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="goPage" dark>注册账号</v-btn>
          <!-- <v-btn dark color="pink" @click="testapi">Login</v-btn> -->
          <v-spacer></v-spacer>
          <v-btn text @click="dialog=true" dark>其它登录</v-btn>
        </v-card-actions>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn width="80%" dark ripple large min-width="250" color="#64b5f6" center @click="testapi">Login</v-btn>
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
  </v-layout>
</template>
<script>
// import {http} from '../common/http'
export default {
    data(){
        return{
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
            v => (v && v.length >= 6) || '密码不能少于六位',
            // v => /.+@.+\..+/.test(v) || 'E-mail must be valid',
          ],
        }
    },
    methods:{
        testapi(){
          this.$refs.form.validate()
          this.$router.replace('/');
          localStorage['isLogin']=true
          let isLogin=Boolean(localStorage['isLogin'])
          this.$store.commit('isLogin',isLogin)
          // http({
          //     url:'/detailsimg'
          // }).then(res=>{
          //     console.log(res)
          // })
        },
        goPage(){
          this.$router.replace('register')
        }
    }
}
</script>
<style scoped>
.applogo1{
	width: 50%;
	max-width: 200px;
	margin: auto;
	padding-top: 20px;
}
</style>