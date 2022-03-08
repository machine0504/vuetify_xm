<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {}
  },
  created() {
    //邢台app-便利邢
    let queObj;
    queObj = JSON.parse(JSON.stringify(this.$route.query));
    this.xtlogin(queObj)
  },
  methods: {
    async xtlogin(queObj) {
      if (queObj.code) {
        this.$bit.storage.clear()
        this.$bit.session.clear()
        this.$store.commit('isLogin', false)
        await this.$http.get('/hbxt/yttdl?code=' + queObj.code).then(async (res1) => {
            await this.$bit.storage.setItem('isLogin', true)
            await this.$bit.storage.setItem('isToken', res1.token)
            await this.$bit.storage.setItem('_fromLogin','/third-login-xt-mobile' + this.$bit.transformObjToUrl(this.$route.query))
            await this.$store.commit('isLogin', true)
            //存到vuex
            await this.$api.getGrInfo().then(async (res2) => {
              res2.userinfo.dqdwlb = res2.dqdwlb[0].dwlb
              await this.$store.commit('userInfo/set', res2)
              await this.$bit.router.replace('/index');
            })
          })
          .catch(async (err) => {
            await this.$loading.hide()
            await this.$confirm('获取个人信息失败,请退出重试。015HZJ', [
              { text: '知道了' },
            ])
          })
      } else {
        this.$confirm('code不存在!', [
          {
            text: '知道了',
          },
        ])
      }
    },
  },
}
</script>