<template>
  <div id="pdfView2" v-if="allurl">
    <v-btn @click="downloadPDf" class="btnDownload" color="#929191" fab x-small dark>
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
      pdfh5: null,
      allurl:''
    };
  },
  mounted() {
    if(this.$route.query.pdfUrl){
      this.allurl = decodeURIComponent(this.$route.query.pdfUrl);
      console.log("this.allurl");
      console.log(this.allurl);
      // this.allurl = 'http://bdc.mylyg.cn/ii-ui/export/file/download?isup=1&wjxh=50&wjbm=2020081200004&id=1057&ywbh=2020081200004';
      axios.get(this.allurl, {
          responseType: 'arraybuffer'
        })
        .then(res => {
          this.pdfh5 = new Pdfh5('#demo', {
            data: res.data
          });
        });
    }else{
      this.$message.error('paf路径不存在');
      let timer = setTimeout(()=>{
        clearTimeout(timer);
        this.$bit.router.back();
      },1500)
    }
  },
  methods: {
    downloadPDf() {//下载文件
        //连云港市 我的连云港
        if(window.baseConfig.versionType.indexOf('lyg')!=-1){
          this.$bit.plugins.openInBrowseLyg(this.allurl).then(res3=>{//打开外部浏览器
          })
        }else{
          window.location.href = this.allurl;
        }

        // fetch(this.allurl ,{
        //   credentials: 'include',
        // }).then(res => res.blob().then(blob => {
        //   const a = document.createElement('a');
        //   const url = window.URL.createObjectURL(blob);
        //   let fname = 'download.pdf';
        //   a.href = url;
        //   a.download = url;
        //   a.setAttribute('download', fname);
        //   a.click();
        //   window.URL.revokeObjectURL(url);
        // }))
    }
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
  // color: #929191;
}
</style>
