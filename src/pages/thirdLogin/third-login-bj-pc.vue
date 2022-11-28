<template>
  <div class="wrap">
  </div>
</template>
<script>
// 忽略代码语法检查
/*eslint-disable*/
document.addEventListener('touchstart', function (ev) {
  ev.preventDefault() //全面禁止事件的默认行为
})
export default {
  components: {},
  data() {
    return {
      code: '',
      lb:window.baseConfig.lb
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
    getCode() {
      let u = navigator.userAgent;
      let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
      let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
      if(isAndroid){
        if (window.baseConfig.lb.indexOf('测试') != -1) {
          this.$bit.router.push('/goThreePage', { payUrl: `http://61.185.238.218:8040/sysauthserver/authorize?response_type=code&client_id=UA1LWC5LUDNPEV&redirect_uri=http://yth.bjsbdc.com.cn:30003/ii/#/third-login-bj-pc` });
        } else {
          this.$bit.router.push('/goThreePage', { payUrl: `http://sfrz.shaanxi.gov.cn/sysauthserver/authorize?response_type=code&client_id=UA1LWC5LUDNPEV&redirect_uri=http://yth.bjsbdc.com.cn/ii/#/third-login-bj-pc` });
        }
      }else{
        let a = document.createElement("a");
        if (window.baseConfig.lb.indexOf('测试') != -1) {
          a.href = `http://61.185.238.218:8040/sysauthserver/authorize?response_type=code&client_id=UA1LWC5LUDNPEV&redirect_uri=http://yth.bjsbdc.com.cn:30003/ii/#/third-login-bj-pc`;
        } else {
          a.href = `http://sfrz.shaanxi.gov.cn/sysauthserver/authorize?response_type=code&client_id=UA1LWC5LUDNPEV&redirect_uri=http://yth.bjsbdc.com.cn/ii/#/third-login-bj-pc`;
        }
        a.click();
      }
    },
    thirdLogin() {
      this.$loading.show()
      this.$http.get(`/login/sxbj/login?code=${this.code}`).then(async res => {
        let deviceNo = localStorage.getItem('deviceNo');
        let deviceType = localStorage.getItem('deviceType');
        await this.$bit.storage.clear();
        await this.$bit.session.clear();
        await this.$bit.storage.setItem('deviceNo', deviceNo);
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
<style lang="scss" scoped>
// .wrap{
//   width: 100vw;
//   height: 100vh;
//   display: flex;
//   justify-content: center;
//   align-items: center;
// }
</style>
