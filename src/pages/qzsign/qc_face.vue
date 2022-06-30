<template>
  <div></div>
</template>
<script>
export default {
  data() {
    return {}
  },
  mounted() {
    try {
      if (!sessionStorage.getItem('axdata')) {
        sessionStorage.setItem('axdata', JSON.stringify(this.$route.query))
      }
      let axdata = JSON.parse(sessionStorage.getItem('axdata'))
      let params = JSON.parse(axdata.extra)
      if (!localStorage.getItem('isToken')) {
        localStorage.setItem('isToken', params.key.isToken)
        alert('isToken')
      }
      if (axdata.rncResult) {
        params.key.url = params.key.url.replace(/oo/, '#') //特殊字符处理
        params.key.url = params.key.url.replace(/pp/, '&') //特殊字符处理
        //实名认证通过
        if (axdata.rncResult == 2) {
          if (params.key.url.split('ii/')[1].indexOf('?') != -1) {
            params.key.url = params.key.url + '&' + 'rzbd=1'
          } else {
            params.key.url = params.key.url + '?' + 'rzbd=1'
          }
          this.$router.push(params.key.url.split('ii/#')[1])
        } else {
          if (params.key.url.split('ii/')[1].indexOf('?') != -1) {
            params.key.url = params.key.url + '&' + 'rzbd=0'
          } else {
            params.key.url = params.key.url + '?' + 'rzbd=0'
          }
          this.$router.push(params.key.url.split('ii/#')[1])
        }
      } else {
        this.$confirm('认证信息不存在!', [
          {
            text: '知道了',
            onPress: () => {
              this.$router.push('/index')
            },
          },
        ])
      }
    } catch (err) {
      alert(err)
    }
  },
  methods: {
    //处理url中的参数
    getQueryVariable(variable, url) {
      var query = url.split('?')[1]
      var vars = query.split('&')
      for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split('=')
        if (pair[0] == variable) {
          return pair[1]
        }
      }
      return false
    },
  },
}
</script>