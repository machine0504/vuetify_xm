<template>
  <v-container>
    <v-card elevation="12">
      <v-toolbar color="primary" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>角色切换</v-toolbar-title>
      </v-toolbar>
      <v-select
        :items="items"
        label="请选择需要切换的角色"
        prepend-icon="mdi-account"
        @change="selectData"
        full-width
      ></v-select>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      items: ["开发企业", "消费者", "银行", "住建局", "资规局"]
    };
  },
  methods: {
    //切换角色
    selectData(e) {
      switch (e) {
        case "开发企业":
          this.$http.post("/sys/login/login", {
            account: "13880605025",
            password: "123456"
          }).then(res=>{
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            this.$router.replace("/index");
          });
          break;
        case "消费者":
          this.$http.post("/sys/login/login", {
            account: "18384235086",
            password: "123456"
          }).then(res=>{
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            this.$router.replace("/index");
          });
          break;
        case "银行":
          this.$http.post("/sys/login/login", {
            account: "15208343404",
            password: "123456"
          }).then(res=>{
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            this.$router.replace("/index");
          });
          break;
        case "住建局":
          this.$http.post("/sys/login/login", {
            account: "18792647289",
            password: "123456"
          }).then(res=>{
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            this.$router.replace("/index");
          });
          break;
        case "资规局":
          this.$http.post("/sys/login/login", {
            account: "18086822012",
            password: "123456"
          }).then(res=>{
            localStorage["isLogin"] = true;
            localStorage["isToken"] = res;
            let isLogin = Boolean(localStorage["isLogin"]);
            this.$store.commit("isLogin", isLogin);
            this.$store.commit("isToken", res);
            this.$router.replace("/index");
          });
          break;
      }
    }
  }
};
</script>