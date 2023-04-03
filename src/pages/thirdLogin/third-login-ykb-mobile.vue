<template>
  <span>正在请求登录，请稍候</span>
</template>
<script>
import axios from "axios";
// 忽略代码语法检查
/*eslint-disable*/
export default {
  components: {},
  data() {
    return {
      userInfo: {},
      loginTime: 0,
      loginCode: ''
    };
  },
  async created() {
    if (this.$route.query.accessLink) {
      this.loginYkb(this.$route.query.accessLink)
    }
  },
  methods: {
    async loginYkb(accessLink) {
      //2022-6-16 愉快办单点登录一体化
      // let a = new Date().getTime()
      await axios
        .get(window.baseConfig.baseUrl + '/v1/user/silent/login', {
          headers: { 'accessLink': accessLink }
        }).then(async res1 => {
          let res = res1.data.data
          if (res1.data.code == 401) {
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
              // let b = new Date().getTime()
              // this.$message.success(b-a)
              //存到vuex
              res.userinfo.dqdwlb = res.dqdwlb[0].dwlb;
              await this.$store.commit('userInfo/set', res);
              this.$router.replace('/index');
            });
          }
        })
    },
    getTempToken() {
      if (this.loginTime == 2) {
        this.$confirm(`登录异常，请联系技术人员处理[${this.loginCode}]`, [{ text: '好的' }])
        return
      }
      this.loginTime++
      var u = navigator.userAgent, APP = navigator.APPVersion;
      var isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1; //android终端或者uc浏览器器
      var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
      if (isiOS) {
        window.webkit.messageHandlers.GetTempToken.postMessage("");
      } else {
        javascript: android.GetTempToken("")
      }
      window.GetTempToken4JS = (res) => {
        let data = JSON.parse(res)
        this.loginCode = data.data
        this.loginYkb(data.data)
      }
    }
  }
};
</script>
<style lang="scss" scoped></style>
