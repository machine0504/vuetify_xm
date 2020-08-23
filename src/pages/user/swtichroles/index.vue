<template>
  <v-container>
    <v-card elevation="12">
      <go-back></go-back>
      <v-toolbar color="primary" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>角色切换</v-toolbar-title>
      </v-toolbar>
      <v-list shaped rounded>
        <v-list-item-group color="primary" v-model="item">
          <v-list-item v-for="(item, i) in items" :key="i">
            <v-list-item-content @click="loginFn(item.grxh)">
              <v-list-item-title v-text="item.dwlb==='消费者'?'消费者':item.dwlb+'-'+item.dwqch"></v-list-item-title>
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
      items: [],
    };
  },
  async created() {
    //默认进来选中角色
    // await this.$http.get("/v1/user/getSession").then(res => {
    //   console.log(res);
    // });
    let res = JSON.parse(localStorage.getItem("_ssdwlb"));
    this.items = res;
    let dqdwlb = JSON.parse(localStorage.getItem("_userinfo")).dqdwlb;
    this.items.map((v, i) => {
      if (v.dwlb === dqdwlb) {
        this.item = i;
        return;
      }
    });
  },
  methods: {
    async loginFn(logData) {
      await this.$loading.show();
      let tempSelectList = this.$bit.storage.getItem("tempSelectList");
      await this.$http
        .get(`/sys/login/changeRoleType?grxh=${logData}`, { bitload: false })
        .then(async (res1) => {
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          await this.$bit.storage.setItem("isLogin", true);
          await this.$bit.storage.setItem("isToken", res1);
          if (tempSelectList) {
            await this.$bit.storage.setItem("tempSelectList", tempSelectList);
          }
          await this.$store.commit("isLogin", true);
          await this.$store.commit("isToken", res1);
          let timer = setTimeout(async () => {
            clearTimeout(timer);
            await this.$api.getGrInfo().then(async (res) => {
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              //存到vuex
              await this.$store.commit("userInfo/set", res);
              await this.$loading.hide();
              await this.$message.success("账号切换成功!");
              await this.$router.replace("/index");
            });
          }, 1000);
        })
        .catch(async (err) => {
          await this.$loading.hide();
          await this.$bit.storage.clear();
          await this.$bit.session.clear();
          if (tempSelectList) {
            this.$bit.storage.setItem("tempSelectList", tempSelectList);
          }
          await this.$confirm("角色切换失败,请重新登录!", [
            {
              text: "知道了",
              onPress: async () => {
                if (window.baseConfig.versionType=='必特思维') {
                  await this.$router.replace("/login");
                }
              },
            },
          ]);
        });
    },
  },
};
</script>