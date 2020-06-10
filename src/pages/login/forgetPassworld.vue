<template>
  <v-container id="wrap" fluid>
<v-container id="head">
    <v-row justify="space-between" align="center" v-if="isShowBar">
      <v-icon dark large @click="returnPage">mdi-chevron-left</v-icon>
      <span style="color:#ffffff;margin-right:20px;font-size:18px">忘记密码</span>
    </v-row>
    </v-container>
    
<v-container id="content">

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
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6" style="display:flex">
        <v-text-field
          dense
          prepend-icon="mdi-whatsapp"
          dark
          placeholder="请输入验证码"
          color="#9575cd"
          style="width:60%"
          :rules="Cardrules"
        ></v-text-field>
        <v-btn depressed color="#64b5f6" dark @click="getNoteCode" ripple>点击获取</v-btn>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field dense prepend-icon="mdi-lock" dark placeholder="请输入登录密码" color="#9575cd" :rules="Pasrules"></v-text-field>
      </v-col>
    </v-row>
  
  

    <v-row justify="center">
      <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
        OK
        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
      </v-btn>
    </v-row>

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

</v-container>
  </v-container>
</template>
<script>
import { isSystem } from "../../common/system";
import {forgetPassworldApi} from '../../apis/login-login'
export default {
  data() {
    return {
      snackbar: false,
      snackbarText: '',
      mobilePhone:'',
      checkbox: false,
      isShowBar: true,
      items: ["开发企业", "银行", "经纪公司","事业单位"],
      selectShow: false,
      Mobilerules:[
        v => !!v || '手机号不能为空',
        v =>/^1[3456789]\d{9}$/.test(v) || '手机号格式不正确'
      ],
      Cardrules:[
        v => !!v || '验证码不能为空',
      ],
      Pasrules:[
        v => !!v || '密码不能为空',
        v => (v && v.length <= 12&&v.length>=6) || '密码长度应在6-12位',
      ]
    };
  },
  created() {
    console.log(isSystem());
    this.isShowBar = isSystem();
  },
  methods: {
    getNoteCode(){
        console.log("111");
        forgetPassworldApi({"phone": this.mobilePhone}).then(resp => {
            this.$message.success("发送成功");
        }).catch((err) => {
            this.$message.error(err)
        })
    },
    selectTrue() {
      this.selectShow = true;
    },
    returnPage(){
      this.$router.replace('/')
    },
    goPage(){
      this.$refs.form.validate()
      // this.$router.replace('/login')
    }
  }
};
</script>
<style scoped>
#wrap {
  background: linear-gradient(to top, #9575cd 10%, #64b5f6 100%);
  height: 100%;
}
#head{
  position: fixed;
  left: 0;top: 0;z-index: 99;
}
#content{
  margin-top: 30px;
}
</style>