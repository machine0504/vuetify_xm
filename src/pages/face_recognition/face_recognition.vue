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
        options: { sycj: "mdm" },
        grqch: this.userInfo.grqch,
        zjhm: this.userInfo.zjhm,
      }
      this.$http.post('/appfaceication/getBizTokenPost', data)
        .then(res => {
          console.log(res)
        })
        this
      // axios.get(`https://restapi.amap.com/v3/geocode/regeo?key=27267e93b1de9bd09f66e1e79168db6e&location=102.54,30.05`)
      //   .then(res => {
      //     console.log(res)
      //   })
    }
  },
};
</script>
<style scoped>
</style>