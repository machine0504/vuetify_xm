<template>
  <v-container>
    <v-btn @click="faceRecognition">人脸识别</v-btn>
  </v-container>
</template>
<script>
/*eslint-disable*/
import axios from 'axios';
export default {
  data() {
    return {
      userInfo: '',
    };
  },
  mounted() {
    this.userInfo = JSON.parse(localStorage.getItem("_userinfo"))
    console.log(this.userInfo)
  },
  methods: {
    faceRecognition() {
      let data = {
        options: JSON.stringify({ sycj: "mdm" }),
        grqch: this.userInfo.grqch,
        zjhm: this.userInfo.zjhm,
      }
      this.$http.post('/appfaceication/getBizTokenPost', data)
        .then(res => {
          console.log(`https://api.megvii.com/faceid/lite/do?token=${res.biz_token}`)
          return
          if (res.biz_token) {
            window.open(`https://api.megvii.com/faceid/lite/do?token=${res.biz_token}`, '_blank');
          }
        })
    }
  },
};
</script>
<style scoped>
</style>