<template>
  <div class="wrap">
    <template v-if="Android">
      <div class="text">即将打开外部浏览器,跳转省政务平台,进行认证</div>
      <template v-if="lb.indexOf('测试')!=-1">
        <a href="http://61.185.238.218:8040/sysauthserver/authorize?response_type=code&client_id=UA1LWC5LUDNPEV&redirect_uri=http://yth.bjsbdc.com.cn:30003/ii/#/third-login-bj-pc">点击跳转</a>
      </template>
      <template v-else>
        <a href="http://sfrz.shaanxi.gov.cn/sysauthserver/authorize?response_type=code&client_id=UA1LWC5LUDNPEV&redirect_uri=http://yth.bjsbdc.com.cn/ii/#/third-login-bj-pc">点击跳转</a>
      </template>
      <div @click="returnLogin" style="color:#4CAF50">返回首页</div>
      <div><span style="color:orange">温馨提示</span>:登录省政务平台,完成认证以后,请切换到宝鸡不动产APP登录!</div>
      <div>登录账号:手机号</div>
      <div>初始密码:Bit@123456</div>
    </template>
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
      lb:window.baseConfig.lb,
      Android:false,
      IOS:false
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
    returnLogin(){
      this.$router.push('/login')
    },
    getCode() {
      /*
      安卓app打开第三方链接 会唤起默认的浏览器打开 这个暂时网上没有找到解决的办法
      准备采用提示 告知用户 即将跳转第三方链接 登录成功后请切换到一体化app使用 默认密码Bit@123456
      */
      let u = navigator.userAgent;
      let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
      let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
      if(isAndroid){
        this.Android=isAndroid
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
.wrap{
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding: 32px;
}
.text{
  text-align: center;
  font-family: PingFang SC-Medium, PingFang SC;
  font-weight: 500;
  color: #333333;
  font-size: 20px;
}
</style>
