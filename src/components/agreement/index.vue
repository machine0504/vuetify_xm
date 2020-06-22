<template>
  <div>
    <!-- <v-img :src="url" class="img"></v-img>
    <div class="btn">
      <v-btn color="#2196F3" class="ma-2 white--text" width="40%" large>
        <a download="agreement" :href="url" style="text-decoration:none;color:#ffffff">
          <v-icon right dark>mdi-cloud-download</v-icon>下载
        </a>
      </v-btn>
      <v-btn color="indigo" class="ma-2 white--text" outlined width="40%" large>
        <v-icon right dark>mdi-share-variant</v-icon>分享
      </v-btn>
    </div>-->
    <!-- <canvas v-for="item in totalPage" :key="item" :id='"the-canvas" + item' class="pdf-content"></canvas> -->
    <iframe :src="allurl" frameborder="0" width="100%" height="500"></iframe>
  </div>
</template>
<script>
import PDFJS from "pdfjs-dist";
export default {
  data() {
    return {
      allurl:''
    };
  },
  props: {
    url: {
      type: String,
      default: require("../../assets/agreement.jpg")
    }
  },
  methods: {},
  created() {
    let viewerUrl = window.location.href.replace(window.location.hash, '') + 'pdfjs/web/viewer.html?file=http://192.168.125.19:8082/img/agreement.pdf'
    console.log(viewerUrl)
    this.allurl=viewerUrl
  }
};
</script>
<style scoped>
.btn {
  display: flex;
  justify-content: center;
  background-color: #ffffff;
}
</style>