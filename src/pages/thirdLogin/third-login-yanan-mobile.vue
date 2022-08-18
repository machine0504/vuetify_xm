<template>
  <span></span>
</template>
<script>
// 忽略代码语法检查
/*eslint-disable*/
export default {
  components: {},
  data() {
    return {
      userInfo: {}
    };
  },
  async created() {
    // 判断用户是否已登录
    console.log(location.href)
    // if (location.href.indexOf('renew') == -1) {
    //   this.isLogin()
    //   return 
    // }
    if (location.href.indexOf('code') == -1) {
      this.getCode()
    }
    // if (!this.$route.query.renew) {
    //   this.isLogin()
    // } 
  },
  methods: {
    isLogin() {
      let a = document.createElement("a");
      a.href = `https://sfrz.shaanxi.gov.cn/sysauthserver/authorize?authCheck=true&needAuth=true&client_id=0Y3IGGSKREHT2D&redirect_uri=http://192.168.31.75:8080/ii/#/third-login-yanan-mobile`;
      a.click();
    },
    getCode() {
      let a = document.createElement("a");
      a.href = `https://sfrz.shaanxi.gov.cn/sysauthserver/authorize?response_type=code&client_id=0Y3IGGSKREHT2D&redirect_uri=http://192.168.31.75:8080/ii/#/third-login-yanan-mobile`;
      a.click();
    },
  }
};
</script>
<style lang="scss" scoped></style>
