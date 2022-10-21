<template>
  <v-container>
    <v-btn @click="faceRecognition()">开始识别</v-btn>
    <v-btn @click="faceRecognition('http://www.baidu.com/')">开始识别httpbaidu</v-btn>
    <v-btn @click="faceRecognition('https://yancheng.bit-service.com:30004/ii/#/login')">开始识别https</v-btn>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      userInfo: '',
      biz_id: this.$bit.storage.getItem('face_recognition_biz_id')
    };
  },
  mounted() {
    this.userInfo = JSON.parse(localStorage.getItem("_userinfo"))
    if (this.biz_id) {
      this.getRes()
    }
  },
  methods: {
    faceRecognition(url) {
      let data = {
        // return_url: window.location.href,
        return_url: url? url:window.location.href,
        notify_url: window.location.href,
        idcard_name: this.userInfo.grqch,
        idcard_number: this.userInfo.zjhm,
        action_http_method:'GET'
      }
      this.$http.post('/appfaceication/getFaceIDtoken', data)
        .then(res => {
          this.$bit.storage.setItem('face_recognition_biz_id', res.biz_id);
          console.log(`https://api.megvii.com/faceid/lite/do?token=${res.token}`)
          if (res.token) {
            window.open(`https://api.megvii.com/faceid/lite/do?token=${res.token}`, '_self');
          }
        })
    },
    getRes() {
      let data = {
        biz_id: this.biz_id
      }
      this.$http.post('/appfaceication/getResult', data)
        .then(res => {
          console.log(res)
          if (res.status == 'OK') {
            if (res.verify_result.result_faceid.confidence > res.verify_result.result_faceid.thresholds['1e-4']) {
              this.$message.success(`验证通过`);
            } else {
              this.$message.error(`验证不通过`);
            }
          } else if (res.status == 'CANCELLED') {
            this.$message.warning("用户主动取消了验证流程!");
          } else if (res.status == 'FAILED') {
            this.$message.warning("验证流程未完成或出现异常!");
          } else if (res.status == 'NOT_STARTED') {
            this.$message.warning("验证未开始!");
          } else if (res.status == 'PROCESSING') {
            this.$message.warning("验证进行中!");
          } else if (res.status == 'WEBRTC_UNSUPPORTED') {
            this.$message.warning("浏览器不支持引起失败!");
          } else if (res.status == 'TIMEOUT') {
            this.$message.warning("流程超时!");
          }
        })
    },
  },
};
</script>
<style scoped>
</style>