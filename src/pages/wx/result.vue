<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {
      biz_id: '',
      cityOpts: [],
    }
  },
  created(){
    var vConsole = new window.VConsole()
  },
  async mounted() {
    this.biz_id = window.location.href.split('biz_id=')[1].split('#')[0]
    await this.$confirm(window.location.href,[{
        text:'知道了'
    }])
    await this.$confirm(this.$route.query.versionType,[{
        text:'知道了'
    }])
    await this.$confirm(window.baseConfig.versionType,[{
        text:'知道了'
    }])
    await this.$confirm(JSON.stringify(this.$route.query),[{
        text:'知道了'
    }])
    console.log('query', this.$route.query)
    await this.getconfig(async () => {
      await this.changeBaseUrlByTxl(this.$route.query.versionType, async () => {
        await this.$bit.storage.setItem('isLogin', true)
        await this.$bit.storage.setItem('isToken', this.$route.query.isToken)
        await this.$api.getGrInfo().then(async (res0) => {
          res0.userinfo.dqdwlb = res0.dqdwlb[0].dwlb
          //存到vuex
          await this.$store.commit('userInfo/set', res0)
          await this.$http
            .post('/appfaceication/getResult', {
              biz_id: this.biz_id,
            })
            .then((res) => {
              console.log(8956, res)
              if (res.status == 'OK') {
                if (
                  res.verify_result.result_faceid.confidence >
                  res.verify_result.result_faceid.thresholds['1e-4']
                ) {
                  //   this.$message.success(`验证通过`)
                  this.$confirm('验证通过!', [
                    {
                      text: '知道了',
                      onPress: () => {
                        this.$route.replace(this.$route.query.dqurl)
                      },
                    },
                  ])
                } else {
                  this.$message.error(`验证不通过`)
                }
              } else if (res.status == 'CANCELLED') {
                this.$message.warning('用户主动取消了验证流程!')
              } else if (res.status == 'FAILED') {
                this.$message.warning('验证流程未完成或出现异常!')
              } else if (res.status == 'NOT_STARTED') {
                this.$message.warning('验证未开始!')
              } else if (res.status == 'PROCESSING') {
                this.$message.warning('验证进行中!')
              } else if (res.status == 'WEBRTC_UNSUPPORTED') {
                this.$message.warning('浏览器不支持引起失败!')
              } else if (res.status == 'TIMEOUT') {
                this.$message.warning('流程超时!')
              }
            })
        })
      })
    })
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
        v.List.forEach((m) => {
          if (cityname.indexOf(m.versionType) != -1) {
            window.baseConfig = { ...window.baseConfig, ...m }
          }
        })
      })
      if (callback) {
        callback()
      }
    },
  },
}
</script>