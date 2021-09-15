<template>
  <div class="iframe" ref="cont"></div>
</template>
<script>
export default {
  data() {
    return {};
  },
  created() {
    new window.axLib.AosFace({
      container: this.$refs.cont, // 二维码展示的容器
      token: "bed2c4a9-d805-44be-9fbb-f694d6f2aa41", // 获取paas token
      realName: "缪代旭", // 用户真实姓名
      idCardNo: "510311199505042334", // 身份证号码
      callback: ({ description, openId, rncResult, serialNo }) => {
        console.log(description, openId, rncResult, serialNo);
      }, // 回调函数
    });
  },
};
</script>
<style scoped>
.iframe {
  height: 100%;
}
</style>