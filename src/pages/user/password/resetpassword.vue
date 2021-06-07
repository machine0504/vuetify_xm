<template>
  <v-container id="content" fluid>
    <v-container>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-lock"
              label="旧密码"
              color="#9575cd"
              :rules="oldpasrules"
              v-model="oldpas"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-lock-check"
              label="新密码"
              color="#9575cd"
              :rules="newpasrules"
              v-model="newpas"
              :append-icon="pasShow ? 'mdi-eye' : 'mdi-eye-off'"
              :type="pasShow ? 'text' : 'password'"
              @click:append="pasShow = !pasShow"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
      <v-row justify="center">
        <v-btn class="ma-2" color="#64b5f6" dark ripple large min-width="250" @click="reset" elevation="12">
          修改
        </v-btn>
      </v-row>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      valid: true,
      oldpas: "",
      newpas: "",
      pasShow: false, //显示/隐藏密码
      oldpasrules: [
        v => !!v || "旧密码不能为空",
        v => (v && v.length <= 18 && v.length >= 6) || "密码长度不小于6位"
      ],
      newpasrules: [
        v => !!v || "新密码不能为空",
          v => (v  && v.length >= 8 &&/^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(v)) || "密码由8位以上数字、大小写字母、特殊字符组成"
      ]
    };
  },
  methods: {
    //修改密码
    reset() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        this.$http.post('/v1/user/account/changePassword',{   
          "passwordold":this.oldpas,
          "passwordnew":this.newpas
        }).then(res=>{
          console.log(res)
          this.$router.push('/login')
        })
      }
    }
  }
};
</script>
<style scoped>
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: 0 auto;
}
</style>