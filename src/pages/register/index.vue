<template>
  <v-container id="wrap" fluid v-if="cordovash">
    <v-container id="head">
      <v-row class="applogo1" justify="center">
        <v-img src="@/assets/applogo1.gif"></v-img>
      </v-row>
    </v-container>
    <my-unit></my-unit>
  </v-container>
</template>
<script>
/*eslint-disable*/
import Unit from "./components/unit";
import baseconf from "@/common/baseurl.js";
export default {
  data() {
    return {
      cordovash: true,
      downUrl:''
    };
  },
  components: {
    "my-unit": Unit
  },
  // created() {
  //   if (!this.$app()) {
  //     this.cordovash = false;
  //     this.$http.get(baseconf.versionUrl).then(res => {
  //       this.downUrl = res.downUrl;
  //       this.$loading.hide()
  //     });
  //     this.$confirm("注册需要下载app", [
  //       {
  //         text: "暂不需要",
  //         onPress: () => {
  //           this.$router.push("login");
  //         }
  //       },
  //       {
  //         text: "立即下载",
  //         onPress: () => {
  //           let link = document.createElement("a");
  //           link.href = this.downUrl;
  //           link.download = "下载内容";
  //           link.click();
  //           this.$router.push("login");
  //         }
  //       }
  //     ]);
  //   }
  // },
  methods: {
    returnPage() {
      this.$router.go(-1);
    }
  }
};
</script>
<style scoped>
#wrap {
  height: 100%;
}
.applogo1 {
  width: 55%;
  max-width: 250px;
  margin: 0 auto;
}
.v-input--selection-controls {
  margin-top: 0px !important;
}
</style>