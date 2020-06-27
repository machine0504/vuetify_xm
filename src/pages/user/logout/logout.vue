<template>
  <v-container>
    <v-card class="mx-auto" max-width="1200">
      <v-img
        class="white--text align-end"
        height="200px"
        src="https://cdn.vuetifyjs.com/images/cards/docks.jpg"
      ></v-img>
      <v-card-subtitle class="pb-0">你确定要退出登录?</v-card-subtitle>
      <v-card-text class="text--primary">
        <div>退出登录将清空所有缓存数据</div>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn text color="deep-purple accent-4" @click="cancel">取消</v-btn>
        <v-btn text color="deep-purple accent-4" @click="deleteLogInfo">确认</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {};
  },
  methods: {
    async deleteLogInfo() {
      //清除后台token
      await this.$http.get("/sys/login/logout").then(res => {});
      localStorage.removeItem("isLogin");
      this.$store.commit("isLogin", false);
      localStorage.removeItem("isToken");
      sessionStorage.clear()
      this.$store.commit("isToken", "");
      this.$router.push("/login");
    },
    cancel() {
      this.$router.push("/user");
    }
  }
};
</script>