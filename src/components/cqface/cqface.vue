<template>
  <div class="mask" v-if="isShow && $bit.deviceType == 'PC'">
    <div class="wrap">
      <div class="message" style="position: relative">
        请使用微信扫描此二维码
      </div>
      <v-img
        src="../../assets/close.png"
        alt=""
        width="24"
        height="24"
        style="position: absolute; top: 10px; right: 16px"
        @click="closeYW"
      />
      <div ref="code" class="qrcode"></div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      isShow: false,
      grInfo: null,
    }
  },
  created() {
    try {
      if(window.baseConfig.lb.indexOf('测试')==-1){
      //测试环境调用 --standard
      fetch('https://paas.isigning.cn/gateway/paas-auth/oauth/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: 'Basic Yml0LXNlcnZlcjoxMjM0NTY=',
        },
        body: 'grant_type=aos_client_credentials',
      }).then((res) => {
          return res.json()
      }).then((res) => {
          if (this.$bit.deviceType == 'PC') {
            new window.axLib.AosFace({
              container: this.$refs.code, // 二维码展示的容器
              token: res.data.access_token, // 获取paas token
              realName: this.grInfo.grqch, // 用户真实姓名
              idCardNo: this.grInfo.zjhm, // 身份证号码
              extra: {}, // [V1.1.0+]额外参数，可选参数，参与后端回调，
              callback: ({
                description,
                rncResult,
                rncCategory,
                rncType,
                rncTime,
                serialNo,
                extra,
              }) => {
                this.nextStep(description, rncResult)
              },
            })
          } else {
            new window.axLib.AosFace({
              token: res.data.access_token, // 获取paas token
              realName: this.grInfo.grqch, // 用户真实姓名
              idCardNo: this.grInfo.zjhm, // 身份证号码
              extra: {}, // [V1.1.0+]额外参数，可选参数，参与后端回调，
              callback: ({
                description,
                rncResult,
                rncCategory,
                rncType,
                rncTime,
                serialNo,
                extra,
              }) => {
                this.nextStep(description, rncResult)
              },
            })
          }
        })
      }else{
      //测试环境调用 --standard
      fetch('https://paasstandard.isigning.cn/gateway/paas-auth/oauth/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: 'Basic Yml0LXNlcnZlcjoxMjM0NTY=',
        },
        body: 'grant_type=aos_client_credentials',
      }).then((res) => {
          return res.json()
      }).then((res) => {
          if (this.$bit.deviceType == 'PC') {
            new window.axLib.AosFace({
              container: this.$refs.code, // 二维码展示的容器
              token: res.data.access_token, // 获取paas token
              realName: this.grInfo.grqch, // 用户真实姓名
              idCardNo: this.grInfo.zjhm, // 身份证号码
              extra: {}, // [V1.1.0+]额外参数，可选参数，参与后端回调，
              callback: ({
                description,
                rncResult,
                rncCategory,
                rncType,
                rncTime,
                serialNo,
                extra,
              }) => {
                this.nextStep(description, rncResult)
              },
            })
          } else {
            new window.axLib.AosFace({
              token: res.data.access_token, // 获取paas token
              realName: this.grInfo.grqch, // 用户真实姓名
              idCardNo: this.grInfo.zjhm, // 身份证号码
              extra: {}, // [V1.1.0+]额外参数，可选参数，参与后端回调，
              callback: ({
                description,
                rncResult,
                rncCategory,
                rncType,
                rncTime,
                serialNo,
                extra,
              }) => {
                this.nextStep(description, rncResult)
              },
            })
          }
        })
      }
    } catch (err) {
      alert('1:' + err)
    }
  },
  methods: {
    /*eslint-disable*/
    //关闭窗口
    closeYW() {
      this.isShow = false
    },
    nextStep(description, rncResult) {
      // 创建自定义事件
      var event = document.createEvent('HTMLEvents')
      // 初始化testEvent事件
      event.initEvent('cqface', false, true)
      event.data = { description: description, rncResult: rncResult }
      document.querySelector('.mask').remove()
      // 触发自定义事件
      window.dispatchEvent(event)
    },
  },
}
</script>
<style scoped >
.mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 900;
  left: 0px;
  top: 0px;
  background: rgba(0, 0, 0, 0.2);
}
.wrap {
  width: 70%;
  max-width: 300px;
  height: auto;
  background-color: #ffffff;
  position: absolute;
  z-index: 1;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;
}
.message {
  text-align: center;
  height: 40px;
  line-height: 40px;
  font-size: 18px;
  font-weight: 300;
}
.qrcode {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>