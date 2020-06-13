<template>
  <v-container>
    <v-container>
      <v-btn @click="deleteLogInfo">清空数据</v-btn>
    </v-container>
  </v-container>
</template>
<script>
/*eslint-disable*/
export default {
  data() {
    return {

    };
  },
  methods: {
    deleteLogInfo() {
      //清除后台token
      this.$http.get("/sys/login/logout").then(res => {
      });
      this.$confirm("确认要清空缓存数据?", [
        {
          text: "取消",
          onPress: () => {
            console.log("取消");
          }
        },
        {
          text: "确认",
          onPress: () => {
            localStorage.removeItem("isLogin");
            this.$store.commit("isLogin", false);
            localStorage.removeItem("isToken");
            this.$store.commit("isToken", "");
            this.$router.replace("/");
          }
        }
      ]);
    },
  },
};
</script>