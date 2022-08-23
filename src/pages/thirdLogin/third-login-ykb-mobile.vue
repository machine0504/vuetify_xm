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
    //2022-6-16 愉快办单点登录一体化
    alert(this.$route.query.accessLink)
    if (this.$route.query.accessLink) {
      await this.$http.get('v1/user/silent/login', { headers: { 'accessLink': this.$route.query.accessLink } }).then(async res => {
        alert(res)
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
      })
    }
  },
  methods: {

  }
};
</script>
<style lang="scss" scoped></style>
