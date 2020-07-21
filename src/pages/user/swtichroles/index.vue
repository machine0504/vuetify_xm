<template>
  <v-container>
    <v-card elevation="12">
      <v-toolbar color="primary" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>角色切换</v-toolbar-title>
      </v-toolbar>
      <v-list shaped rounded>
        <v-list-item-group color="primary" v-model="item">
          <v-list-item v-for="(item, i) in items" :key="i">
            <v-list-item-content @click="loginFn(item.grxh)">
              <v-list-item-title v-text="item.dwlb"></v-list-item-title>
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
      item: 0,
      items: []
    };
  },
  async created() {
    //默认进来选中角色
    await this.$http.get("/v1/user/getSession").then(res => {
      console.log(res);
      this.items = res.ssdwlb;
      let dqdwlb = res.dqdwlb[0].dwlb;
      this.items.map((v, i) => {
        if (v.dwlb === dqdwlb) {
          this.item = i;
          return;
        }
      });
    });
  },
  methods: {
    async loginFn(logData) {
      await this.$loading.show();
      let wstToken = this.$bit.storage.getItem("wstToken");
      let tempSelectList = this.$bit.storage.getItem("tempSelectList");
      await this.$http
        .get(`/sys/login/changeRoleType?grxh=${logData}`)
        .then(async res => {
          this.$bit.storage.clear();
          this.$bit.session.clear();
          this.$bit.storage.setItem("isLogin", true);
          this.$bit.storage.setItem("isToken", res);
          if (wstToken) {
            this.$bit.storage.setItem("wstToken", wstToken);
          }
          if (tempSelectList) {
            this.$bit.storage.setItem("tempSelectList", tempSelectList);
          }
          this.$store.commit("isLogin", true);
          this.$store.commit("isToken", res);
          //存到vuex
          await this.$store.commit("userInfo/set", res);
          await this.$loading.hide();
          await this.$message.success("角色切换成功!");
          this.$router.replace("/index");
        })
        .catch(async err => {
          await this.$loading.hide();
          await this.$message.error("角色切换失败,请重试!");
        });
    }
  }
};
</script>