<template>
  <div>
    <template v-if="!thirdPage">
      <div></div>
    </template>
    <template v-else>
      <div class="wrap">
        <a :href="thirdPage" target="_blank" class="content">点击立即前往</a>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  data() {
    return {
      thirdPage: "",
    };
  },
  created() {
    if (this.$bit.deviceType == "Mobile") {
      if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
        // let url = encodeURIComponent(`http://60.173.22.133:8080/cadastralmap/`)
        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
        if(localStorage.getItem("_wstToken") && localStorage.getItem("_wstToken")!='null'){
          let wstToken = localStorage.getItem("_wstToken");
          this.thirdPage = `https://www.tlsbdc.cn:8080/cadastralmap/index.html?token=${wstToken}`;
        }else{
          this.$confirm('皖事通token不存在!',[{
            text:'知道了'
          }])
        }
      } else if (window.baseConfig.versionType.indexOf("盐城") != -1) {
        // let url = encodeURIComponent(
        //   `http://106.14.236.174:8077/proof-server/loginSso-h5?appId=YCYTH&token=${localStorage.getItem(
        //     'isToken'
        //   )}`
        // )
        // this.$bit.router.push('/iframe_page', { iframeUrl: url })
        // this.thirdPage = `http://106.14.236.174:8077/proof-server/loginSso-h5?appId=YCYTH&token=${localStorage.getItem(
        //   "isToken"
        // )}`;
        this.thirdPage = `http://218.92.191.50:8312/proof-server/loginSso-h5?appId=YCYTH&token=${localStorage.getItem(
          "isToken"
        )}`;
      }
    } else {
      if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
        if(localStorage.getItem("_wstToken") && localStorage.getItem("_wstToken")!='null'){
          let wstToken = localStorage.getItem("_wstToken");
          this.thirdPage = `https://www.tlsbdc.cn:8080/cadastralmap/index.html?token=${wstToken}`;
          window.open(url, "_blank");
          this.$router.replace("/index");
        }else{
          this.$confirm('皖事通token不存在!',[{
            text:'知道了'
          }])
        }
      } else if (window.baseConfig.versionType.indexOf("盐城") != -1) {
        // let url = `http://106.14.236.174:8077/proof-server/loginSso-h5?appId=YCYTH&token=${localStorage.getItem(
        //   "isToken"
        // )}`;
        let url = `http://218.92.191.50:8312/proof-server/loginSso-h5?appId=YCYTH&token=${localStorage.getItem(
          "isToken"
        )}`;
        window.open(url, "_blank");
        this.$router.replace("/index");
      }
    }
  },
};
</script>