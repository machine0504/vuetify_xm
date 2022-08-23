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
      a.href = `http://61.185.238.218:8040/sysauthserver/authorize?response_type=code&client_id=0Y3IGGSKREHT2D&redirect_uri=http://192.168.31.75:8080/ii/#/third-login-yanan-mobile`;
      a.click();
    },
    thirdLogin() {
      this.$loading.show()
      this.$http.get(`http://rz7xuc.natappfree.cc/ii-ui/sys/login/yan/an/login/code?code=${this.code}`).then((res) => {
        console.log(res)
        this.$loading.hide()
      }).catch(() => {
        this.$loading.hide()
      })
    },
  }
};
</script>
<style lang="scss" scoped></style>
