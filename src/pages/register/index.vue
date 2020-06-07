<template>
  <v-container id="wrap" fluid>
<v-container id="head">
    <v-row justify="space-between" align="center" v-if="isShowBar">
      <v-icon dark large @click="returnPage">mdi-chevron-left</v-icon>
      <span style="color:#ffffff;margin-right:20px;font-size:18px">注册</span>
    </v-row>
    </v-container>
    
<v-container id="content">
    <v-row justify="center">
      <v-btn class="mx-2" fab dark large color="#9575cd" min-width="100" min-height="100" depressed>
        <v-icon dark x-large>mdi-camera-outline</v-icon>
      </v-btn>
    </v-row>

    <v-row>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-badge-account-horizontal-outline"
          dark
          placeholder="请输入身份证号"
          color="#9575cd"
          :rules="Idrules"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-account-outline"
          dark
          placeholder="请输入姓名"
          color="#9575cd"
          :rules="Namerules"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-tablet-android"
          dark
          placeholder="请输入手机号"
          color="#9575cd"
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
        <v-btn depressed color="#64b5f6" dark ripple>点击获取</v-btn>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field dense prepend-icon="mdi-lock" dark placeholder="请输入登录密码" color="#9575cd" :rules="Pasrules"></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-select :items="items" label="请选择单位类型，若无则不选" solo light @change="selectTrue"></v-select>
      </v-col>
      <v-col cols="12" sm="6" v-if="selectShow">
        <v-text-field dense prepend-icon="mdi-city-variant-outline" dark placeholder="请输入单位名称" color="#9575cd"></v-text-field>
      </v-col>
      <v-col cols="12" sm="6" v-if="selectShow">
      <v-file-input chips multiple label="请上传营业执照数据及其图片" dark dense></v-file-input>
      </v-col>
    </v-row>
  
  
    <v-row justify="center" align="center">
      <v-checkbox
        v-model="checkbox"
        :rules="[v => !!v || 'You must agree to continue!']"
        label="Do you agree?"
        required
        dark
      ></v-checkbox>
      <a href="#">一体化用户须知</a>
    </v-row>
    <v-row justify="center">
      <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="goPage">
        Register
        <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
      </v-btn>
    </v-row>

</v-container>
  </v-container>
</template>
<script>
import { isSystem } from "../../common/system";
export default {
  data() {
    return {
      checkbox: false,
      isShowBar: true,
      items: ["开发企业", "银行", "经纪公司","事业单位"],
      selectShow: false,
      Idrules: [
        v => !!v || '身份证不能为空',
        v =>/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) || '身份证格式不正确',
      ],
      Namerules:[
        v => !!v || '姓名不能为空'
      ],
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
    selectTrue() {
      this.selectShow = true;
    },
    returnPage(){
      this.$router.go(-1)
    },
    goPage(){
      this.$router.replace('/login')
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