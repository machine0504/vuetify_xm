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
    if (this.$route.query.accessLink) {
      alert(1111)
      setTimeout(() => {
        this.loginYkb(this.$route.query.accessLink)
      }, 660000)
    }
  },
  methods: {
    async loginYkb(accessLink) {
      //2022-6-16 愉快办单点登录一体化
      await this.$http.get('v1/user/silent/login', { headers: { 'accessLink': accessLink } }).then(async res => {
        if (!res.token) {
          this.getTempToken()
        } else {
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
        }
      }).catch(error => {
        this.getTempToken()
      })
    },
    getTempToken() {
      var u = navigator.userAgent, APP = navigator.APPVersion;
      var isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1; //android终端或者uc浏览器器
      var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
      if (isiOS) {
        window.webkit.messageHandlers.GetTempToken.postMessage("");
      } else {
        javascript: android.GetTempToken("")
      }
      window.GetTempToken4JS = (token) => {
        alert(token)
        this.loginYkb(token)
      }
    }
  }
};
</script>
<style lang="scss" scoped></style>
