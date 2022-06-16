<template>
  <div id="pdfView2">
    <v-btn class="btnDownload" color="#706f6f98" fab x-small dark>
      <v-icon>mdi-arrow-down-thick</v-icon>
    </v-btn>

    <div id="demo"></div>
  </div>
</template>
<script>
import Pdfh5 from 'pdfh5';
import axios from 'axios';
export default {
  data() {
    return {
      pdfh5: null
    };
  },
  mounted() {
    axios
      .get('https://www.gjtool.cn/pdfh5/git.pdf', {
        responseType: 'arraybuffer'
      })
      .then(res => {
        console.log('3333')
        this.pdfh5 = new Pdfh5('#demo', {
          data: res.data
        });
      });

    // //跨域代理 proxyTable
    // axios
    //   .get('/api/pdfh5/git.pdf', {
    //     responseType: 'arraybuffer'
    //   })
    //   .then(res => {
    //     this.pdfh5 = new Pdfh5('#demo', {
    //       data: res.data
    //     });
    //   });


    // //实例化
    //  this.pdfh5 = new Pdfh5("#demo", {
    //     pdfurl: "../../static/git.pdf"
    //  });
    //  //监听完成事件
    //  this.pdfh5.on("complete", function (status, msg, time) {
    //     console.log("状态：" + status + "，信息：" + msg + "，耗时：" + time + "毫秒，总页数：" + this.totalNum)
    //  })
  }
};
</script>

<style lang="scss" scoped>
@import './pdfh5.css';
#pdfView2 {
  width: 100%;
  height: 100%;
}
.btnDownload{
  position: fixed;
  top: 65px;
  right: 15px;
  z-index: 10;
  // color: #706f6f;
}
</style>
