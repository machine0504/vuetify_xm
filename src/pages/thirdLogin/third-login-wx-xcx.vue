<template>
  <div></div>
</template>
<script>
//微信小程序单点登录
export default {
  data() {
    return {
        cityOpts:[]
    }
  },
  async created() {
    let query = this.$route.query
    this.$confirm(JSON.stringify(query),[{
        text:'知道了'
    }])
    if (query.DLSHI) {
    await this.getconfig(async () => {
      await this.changeBaseUrlByTxl(query.DLSHI, async () => {
        await this.$http.post('/sys/login/sign_wxxcx',{
            grqch:query.grqch,
            zljb:query.zjlb,
            zjhm:query.zjhm,
            lxdh:query.lxdh,
            DLSHI:query.DLSHI,
        }).then(async res=>{
            await this.$bit.storage.setItem('isLogin', true)
            await this.$bit.storage.setItem('isToken', res.token)
            await this.$bit.storage.setItem('_fromLogin', '/third-login-wx-xcx'+this.$bit.transformObjToUrl(query));
            await this.$store.commit('isLogin', true);
            await this.$api.getGrInfo().then(async (res0) => {
                res0.userinfo.dqdwlb = res0.dqdwlb[0].dwlb
                //存到vuex
                await this.$store.commit('userInfo/set', res0)
                await this.$emit('dqcityselect',query.DLSHI)
                await this.$bit.router.replace('/index');
        })
        })
      })
    })
    }else{
        this.$confirm('DLSHI不存在!',[{
            text:'知道了',
            onPress:()=>{
                this.$bit.router.replace('/login');
            }
        }])
    }
  },
  methods: {
    async getconfig(callback) {
      let tyzyData = {}
      if (window.baseConfig.versionType == '体验区开发') {
        tyzyData.tyzybslb = ''
      }
      if (window.baseConfig.lb && window.baseConfig.lb == 'II测试服务器') {
        tyzyData.tyzybslb = 'II测试服务器'
      }
      if (window.baseConfig.lb && window.baseConfig.lb == 'II服务器') {
        tyzyData.tyzybslb = 'II服务器'
      }
      await this.$http
        .post('/bms/tyzygx/listMainTyzybs', tyzyData, { bitload: false })
        .then(async (res) => {
          this.cityOpts = []
          res.forEach((val) => {
            let configObj = {
              versionType: '',
              baseUrl: '',
              versionUrl: '',
              lb: '',
              bm: '',
            }
            if (val.tyzybs && val.tyzybs.yfwq) {
              configObj.versionType = val.tyzybs.mc
              configObj.lb = val.tyzybs.lb
              configObj.bm = val.tyzybs.bm
              val.tyzybs.yfwq.forEach((val1) => {
                if (val1.bm == 'APIURL') {
                  configObj.baseUrl = val1.ip
                }
                if (val1.bm == 'androidversion') {
                  configObj.versionUrl = val1.ip
                }
              })
              this.cityOpts.push(configObj)
            }
          })
          await this.$loading.hide()
          if (callback) {
            callback()
          }
        })
    },
    //小程序环境切换
    changeBaseUrlByTxl(cityname, callback) {
      this.cityOpts.forEach((v) => {
        if (cityname.indexOf(v.versionType) != -1) {
          window.baseConfig = { ...window.baseConfig, ...v }
        }
      })
      if (callback) {
        callback()
      }
    },
  },
}
</script>