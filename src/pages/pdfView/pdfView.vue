<template>
  <div id="pdfView2" v-if="allurl">
    <v-btn @click="downloadPDf" class="btnDownload" color="#929191" fab x-small dark>
      <v-icon>mdi-arrow-down-thick</v-icon>
    </v-btn>

    <div id="demo"></div>

    <v-dialog
      v-model="dialog"
      max-width="290"
    >
      <v-card>
        <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
      
        <v-card-text>
          <!-- {{allurl}} -->
          <v-textarea
            solo
            name="input-7-4"
            label="Solo textarea"
            :value="allurl"
            id="form_tone"
          ></v-textarea>
		      <!-- <input style="display: none;" type="text" value="form_tone" id="form_tone"> -->
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn
            color="green darken-1"
            text
            @click="copy"
          >
            复制
          </v-btn>

          <v-btn
            color="green darken-1"
            text
            @click="dialog = false"
          >
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import Pdfh5 from 'pdfh5';
import axios from 'axios';
export default {
  data() {
    return {
      pdfh5: null,
      allurl:'',
      dialog:false,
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
		copy() {
			var copycode = document.getElementById("form_tone");
			// console.log(copycode.value);
			// copycode.value = this.allurl;//复制的内容
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
		},
    downloadPDf() {//下载文件
        //连云港市 我的连云港
        // if(window.baseConfig.versionType.indexOf('lyg')!=-1){
        //   this.$bit.plugins.openInBrowseLyg(this.allurl).then(res3=>{//打开外部浏览器
        //   })
        // }else{

        //   setTimeout(
        //     function(){
        //         window.location.href = this.allurl;
        //   }, 0);

        //   // window.location.href = this.allurl;
        // }
        setTimeout(
          function(){
              window.location.href = this.allurl;
        }, 0);
        // this.dialog = true;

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
