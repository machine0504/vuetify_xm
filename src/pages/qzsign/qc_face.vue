<template>
  <div></div>
</template>
<script>
import { loginApi } from '../../apis/login-login'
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
      //表示注册
      if (params.key.registerData) {
        //实名认证通过
        if (axdata.rncResult == 2) {
          this.$http
            .post('/v1/user/register', params.key.registerData)
            .then((res) => {
              this.$message.success('注册成功!')
              loginApi({
                account: params.key.registerData.lxdh,
                password: params.key.registerData.dlmm,
              }).then((res) => {
                localStorage['isLogin'] = true
                localStorage['isToken'] = JSON.parse(res).token
                let isLogin = Boolean(localStorage['isLogin'])
                this.$store.commit('isLogin', isLogin)
                this.$store.commit('isToken', JSON.parse(res).token)
                this.$router.push({
                  name: 'index',
                  params: {
                    account: params.key.registerData.lxdh,
                    password: params.key.registerData.dlmm,
                    firstlogin: 1,
                  },
                })
              })
            })
        } else {
          this.$confirm('人脸识别未通过!', [
            {
              text: '知道了',
              onPress: () => {
                this.$router.push('/login')
              },
            },
          ])
        }
      } else {
        if (!localStorage.getItem('isToken') || !localStorage.getItem('isLogin')) {
          localStorage['isLogin'] = true
          localStorage['isToken'] = params.key.isToken
          let isLogin = Boolean(localStorage['isLogin'])
          this.$store.commit('isLogin', isLogin)
          this.$store.commit('isToken', params.key.isToken)
          alert('isToken:'+params.key.isToken)
        }
        if (axdata.rncResult) {
          params.key.url = params.key.url.replace(/oo/, '#') //特殊字符处理
          params.key.url = params.key.url.replace(/pp/, '&') //特殊字符处理
          //实名认证通过
          if (axdata.rncResult == 2) {
            // if (params.key.url.split('ii/')[1].indexOf('?') != -1) {
            //   params.key.url = params.key.url + '&' + 'rzbd=1'
            // } else {
            //   params.key.url = params.key.url + '?' + 'rzbd=1'
            // }
            // this.$router.push(params.key.url.split('ii/#')[1])
            alert('1:'+localStorage.getItem('isToken'))
            alert('2:'+localStorage.getItem('isToken'))
          } else {
            // if (params.key.url.split('ii/')[1].indexOf('?') != -1) {
            //   params.key.url = params.key.url + '&' + 'rzbd=0'
            // } else {
            //   params.key.url = params.key.url + '?' + 'rzbd=0'
            // }
            // this.$router.push(params.key.url.split('ii/#')[1])
            alert('1:'+localStorage.getItem('isToken'))
            alert('2:'+localStorage.getItem('isToken'))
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