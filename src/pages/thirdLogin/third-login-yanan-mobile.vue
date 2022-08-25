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
      code: ''
    };
  },
  async created() {
    if(!localStorage.getItem("gotourl")){
      localStorage.setItem("gotourl",window.baseConfig.baseUrl.replace('/ii-ui',''))
    }
    if (window.location.href.indexOf('code') == -1) {
      await this.getCode()
    }
    if (this.$route.query.code) {
      this.code = this.$route.query.code
      await this.thirdLogin()
    }
  },
  methods: {
    // isLogin() {
    //   let a = document.createElement("a");
    //   a.href = `https://sfrz.shaanxi.gov.cn/sysauthserver/authorize?authCheck=true&needAuth=true&client_id=0Y3IGGSKREHT2D&redirect_uri=http://192.168.31.75:8080/ii/#/third-login-yanan-mobile`;
    //   a.click();
    // },
    getCode() {
      let a = document.createElement("a");
      if (window.baseConfig.lb.indexOf('测试') != -1) {
        a.href = `http://61.185.238.218:8040/sysauthserver/authorize?response_type=code&client_id=0Y3IGGSKREHT2D&redirect_uri=http://192.168.31.75:8080/ii/#/third-login-yanan-mobile`;
      } else {
        a.href = `http://sfrz.shaanxi.gov.cn/sysauthserver/authorize?response_type=code&client_id=0Y3IGGSKREHT2D&redirect_uri=http://192.168.31.75:8080/ii/#/third-login-yanan-mobile`;
      }
      a.click();
    },
    thirdLogin() {
      this.$loading.show()
      this.$http.get(`/sys/login/yan/an/login/code?code=${this.code}`).then(async res => {
        let deviceNo = localStorage.getItem('deviceNo');
        let deviceType = localStorage.getItem('deviceType');
        await this.$bit.storage.clear();
        await this.$bit.session.clear();
        await this.$bit.storage.setItem('deviceNo', deviceNo);
        await this.$bit.storage.setItem('isYKB', true);
        await this.$bit.storage.setItem('deviceType', deviceType);
        await this.$bit.storage.setItem('isLogin', true);
        await this.$bit.storage.setItem('isToken', res.token);
        let isLogin = Boolean(localStorage['isLogin']);
        this.$store.commit('isLogin', isLogin);
        this.$store.commit('isToken', res.token);
        //获取用户信息
        this.$loading.show()
        await this.$api.getGrInfo().then(async res => {
          //存到vuex
          res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
          await this.$store.commit('userInfo/set', res);
          this.$router.replace('/index');
        });
      }).catch(() => {
        this.$loading.hide()
      })
    },
  }
};
</script>
<style lang="scss" scoped></style>
