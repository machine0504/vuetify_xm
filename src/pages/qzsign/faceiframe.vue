<template>
  <div class="iframe" ref="cont"></div>
</template>
<script>
export default {
  data() {
    return {};
  },
  created() {
    fetch("https://paas.isigning.cn/gateway/paas-auth/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: "Basic Yml0LXNlcnZlcjoxMjM0NTY=",
      },
      body: "grant_type=aos_client_credentials",
    })
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        if (this.$bit.deviceType == "PC") {
          new window.axLib.AosFace({
            container: this.$refs.cont, // 二维码展示的容器
            token: res.data.access_token, // 获取paas token
            realName: "缪代旭", // 用户真实姓名
            idCardNo: "510311199505042334", // 身份证号码
            extra:{},
            callback: ({ description, rncResult, rncCategory, rncType, rncTime, serialNo, extra}) => {
              // console.log(description, openId, rncResult, serialNo);
              alert(description);
              alert(rncResult);
              alert(rncCategory);
              alert(rncType);
              alert(rncTime);
              alert(serialNo);
              alert(extra);
            }, // 回调函数
          });
        } else {
          new window.axLib.AosFace({
            // container: this.$refs.cont, // 二维码展示的容器
            token: res.data.access_token, // 获取paas token
            realName: "缪代旭", // 用户真实姓名
            idCardNo: "510311199505042334", // 身份证号码
            extra:{},
            callback: ({ description, rncResult, rncCategory, rncType, rncTime, serialNo, extra}) => {
              // console.log(description, openId, rncResult, serialNo);
              alert(description);
              alert(rncResult);
              alert(rncCategory);
              alert(rncType);
              alert(rncTime);
              alert(serialNo);
              alert(extra);
            }, // 回调函数
          });
        }
        // this.token = res.data.access_token;
      });
  },
};
</script>
<style scoped>
.iframe {
  height: 100%;
}
</style>