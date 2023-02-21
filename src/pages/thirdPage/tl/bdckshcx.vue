<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {}
  },
  created() {
    this.$loading.show()
    if (this.$bit.deviceType == 'Mobile') {
      if (window.baseConfig.versionType.indexOf('铜陵') != -1) {
        let url = encodeURIComponent(`http://60.173.22.133:8080/cadastralmap/`)
        this.$bit.router.push('/iframe_page', { iframeUrl: url })
      } else if (window.baseConfig.versionType.indexOf('盐城') != -1) {
        let url = encodeURIComponent(
          `http://106.14.236.174:8177/proof-server/loginSso-h5?appId=YCYTH&token=${localStorage.getItem(
            'isToken'
          )}`
        )
        this.$bit.router.push('/iframe_page', { iframeUrl: url })
      }
    } else {
      if (window.baseConfig.versionType.indexOf('铜陵') != -1) {
        let url = `http://60.173.22.133:8080/cadastralmap/`
        window.open(url, '_blank')
        this.$router.replace('/index')
      } else if (window.baseConfig.versionType.indexOf('盐城') != -1) {
        let url = `http://106.14.236.174:8177/proof-server/loginSso-h5?appId=YCYTH&token=${localStorage.getItem(
          'isToken'
        )}`
        window.open(url, '_blank')
        this.$router.replace('/index')
      }
    }
  },
}
</script>