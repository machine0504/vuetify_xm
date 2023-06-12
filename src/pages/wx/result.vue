<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {
      biz_id: '',
    }
  },
  async created() {
    this.biz_id = window.location.href.split('biz_id=')[1].split('#')[0]
    console.log('query',this.$route.query)
    await this.$bit.storage.setItem('isLogin', true)
    await this.$bit.storage.setItem('isToken', this.$route.query.isToken)
    await this.$loading.show()
    await this.$api.getGrInfo().then(async (res0) => {
      res0.userinfo.dqdwlb = res0.dqdwlb[0].dwlb
      //存到vuex
      await this.$store.commit('userInfo/set', res0)
      await this.$http.post('/appfaceication/getResult', {
          biz_id: this.biz_id,
        }).then((res) => {
            console.log(8956,res)
          if (res.status == 'OK') {
            if (
              res.verify_result.result_faceid.confidence >
              res.verify_result.result_faceid.thresholds['1e-4']
            ) {
            //   this.$message.success(`验证通过`)
            this.$confirm('验证通过!',[{
                text:'知道了',
                onPress:()=>{
                    this.$route.replace(this.$route.query.dqurl)
                }
            }])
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
  },
}
</script>