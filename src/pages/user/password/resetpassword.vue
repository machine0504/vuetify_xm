<template>
  <v-container id="content" fluid>
    <my-loading v-if="loadShow"></my-loading>
    <v-container v-else>
      <v-form ref="form" lazy-validation v-model="valid">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-lock"
              placeholder="请输入旧密码"
              color="#9575cd"
              :rules="oldpasrules"
              v-model="oldpas"
            ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              dense
              prepend-icon="mdi-lock-check"
              placeholder="请输入新密码"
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
          <v-icon dark right>mdi-checkbox-marked-circle</v-icon>
        </v-btn>
      </v-row>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      loadShow: true, //延迟加载,
      valid: true,
      oldpas: "",
      newpas: "",
      pasShow: false, //显示/隐藏密码
      oldpasrules: [
        v => !!v || "旧密码不能为空",
        v => (v && v.length <= 12 && v.length >= 6) || "密码长度不小于6位"
      ],
      newpasrules: [
        v => !!v || "新密码不能为空",
        v => (v && v.length <= 12 && v.length >= 6) || "密码长度不小于6位"
      ]
    };
  },
  created() {
    //2s以后消失loading
    let timer = setTimeout(() => {
      this.loadShow = false;
      clearTimeout(timer);
    }, 2000);
  },
  methods: {
    //修改密码
    reset() {
      this.$refs.form.validate();
      if (this.$refs.form.validate()) {
        console.log("sss");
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