<template>
  <v-container>
    <v-card elevation="12">
      <v-toolbar color="primary" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>角色切换</v-toolbar-title>
      </v-toolbar>
      <v-list shaped rounded>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in items" :key="i">
            <v-list-item-icon>
              <v-icon v-text="item.icon" color="info"></v-icon>
            </v-list-item-icon>
            <v-list-item-content>
              <v-list-item-title v-text="item.text" @click="item.fn"></v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      items: [
        {
          text: "开发企业",
          icon: "mdi-domain",
          fn: () => {
            let wstToken = localStorage["wstToken"];
            localStorage.clear();
            sessionStorage.clear();
            this.$http
              .post("/sys/login/login", {
                account: "13880605025",
                password: "123456"
              })
              .then(res => {
                if (wstToken !== undefined) {
                  localStorage["wstToken"] = wstToken;
                }
                localStorage["isLogin"] = true;
                localStorage["isToken"] = res;
                let isLogin = Boolean(localStorage["isLogin"]);
                this.$store.commit("isLogin", isLogin);
                this.$store.commit("isToken", res);
                this.$router.replace("/index");
              });
          }
        },
        {
          text: "消费者",
          icon: "mdi-account",
          fn: () => {
            let wstToken = localStorage["wstToken"];
            localStorage.clear();
            sessionStorage.clear();
            this.$http
              .post("/sys/login/login", {
                account: "18384235086",
                password: "123456"
              })
              .then(res => {
                if (wstToken !== undefined) {
                  localStorage["wstToken"] = wstToken;
                }
                localStorage["isLogin"] = true;
                localStorage["isToken"] = res;
                let isLogin = Boolean(localStorage["isLogin"]);
                this.$store.commit("isLogin", isLogin);
                this.$store.commit("isToken", res);
                this.$router.replace("/index");
              });
          }
        },
        {
          text: "银行",
          icon: "mdi-city",
          fn: () => {
            let wstToken = localStorage["wstToken"];
            localStorage.clear();
            sessionStorage.clear();
            this.$http
              .post("/sys/login/login", {
                account: "15208343404",
                password: "123456"
              })
              .then(res => {
                if (wstToken !== undefined) {
                  localStorage["wstToken"] = wstToken;
                }
                localStorage["isLogin"] = true;
                localStorage["isToken"] = res;
                let isLogin = Boolean(localStorage["isLogin"]);
                this.$store.commit("isLogin", isLogin);
                this.$store.commit("isToken", res);
                this.$router.replace("/index");
              });
          }
        },
        {
          text: "住建局",
          icon: "mdi-garage",
          fn: () => {
            let wstToken = localStorage["wstToken"];
            localStorage.clear();
            sessionStorage.clear();
            this.$http
              .post("/sys/login/login", {
                account: "18792647289",
                password: "123456"
              })
              .then(res => {
                if (wstToken !== undefined) {
                  localStorage["wstToken"] = wstToken;
                }
                localStorage["isLogin"] = true;
                localStorage["isToken"] = res;
                let isLogin = Boolean(localStorage["isLogin"]);
                this.$store.commit("isLogin", isLogin);
                this.$store.commit("isToken", res);
                this.$router.replace("/index");
              });
          }
        },
        {
          text: "资规局",
          icon: "mdi-office-building",
          fn: () => {
            let wstToken = localStorage["wstToken"];
            localStorage.clear();
            sessionStorage.clear();
            this.$http
              .post("/sys/login/login", {
                account: "18086822012",
                password: "123456"
              })
              .then(res => {
                if (wstToken !== undefined) {
                  localStorage["wstToken"] = wstToken;
                }
                localStorage["isLogin"] = true;
                localStorage["isToken"] = res;
                let isLogin = Boolean(localStorage["isLogin"]);
                this.$store.commit("isLogin", isLogin);
                this.$store.commit("isToken", res);
                this.$router.replace("/index");
              });
          }
        }
      ]
    };
  },
  created() {}
};
</script>