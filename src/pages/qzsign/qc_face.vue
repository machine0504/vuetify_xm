<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {}
  },
  created() {
    if (this.$route.query.extra) {
      console.log(JSON.parse(this.$route.query.extra))
      let url=JSON.parse(this.$route.query.extra)
      if (this.$route.query.rncResult) {
        //实名认证通过
        if (this.$route.query.rncResult == 2) {
            // this.$router.push(url.key.split('ii/')[1])
        } else {
          //实名认证未通过
        }
      } else {
        this.$confirm('认证信息不存在!', [
          {
            text: '知道了',
          },
        ])
      }
    } else {
      this.$confirm('路由信息不存在!', [
        {
          text: '知道了',
        },
      ])
    }
  },
}
</script>