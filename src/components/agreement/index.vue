<template>
  <v-dialog v-model="terms" max-width="1200" width="85%">
    <div class="content">
      <div class="title">《网签合同》</div>
      <v-img :src="url" class="img"></v-img>
      <div class="btn">
        <v-btn color="#2196F3" class="ma-2 white--text" width="40%">
          <a download="agreement" :href="url" style="text-decoration:none;color:#ffffff"><v-icon right dark>mdi-cloud-download</v-icon>下载</a>
        </v-btn>
        <v-btn color="indigo" class="ma-2 white--text" outlined width="40%">
          <v-icon right dark>mdi-share-variant</v-icon>分享
        </v-btn>
      </div>
    </div>
  </v-dialog>
</template>
<script>
export default {
  data() {
    return {

    };
  },
  props: {
    terms: Boolean,
    url:{
        type:String,
        default:require("../../assets/619.gif")
    }
  }
};
</script>
<style scoped>
.title {
  position: fixed;
  z-index: 1;
  width: 85%;
  max-width: 1200px;
  background-color: #ffffff;
  color: #2196f3;
  line-height: 42px;
  text-align: center;
}
.btn {
  display: flex;
  justify-content: center;
  background-color: #ffffff;
}
.img {
  display: block;
  margin-top: 42px;
}
.content {
  position: relative;
  overflow: hidden;
}
</style>