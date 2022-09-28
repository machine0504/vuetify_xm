<template>
  <div id="pdfSee" v-if="this.components_allurl">
    <v-btn @click="downloadPDf" class="btnDownload" :style="{'top':isComponent?'15px':'65px'}" color="#4caf50" fab small dark>
      <v-icon>mdi-arrow-down-thick</v-icon>
    </v-btn>
    <v-btn @click="deletePDf" class="delete" :style="{'top':isComponent?'15px':'65px'}" color="#ff5252" fab small dark title="删除">
      <v-icon>mdi-delete-forever-outline</v-icon>
    </v-btn>
    <div ref='pdfdiv' :id="`demo_${uuid}`"></div>
    <v-dialog v-model="dialog" max-width="290">
      <v-card>
        <v-card-title class="headline" style="font-size: 30px;color:#929191;">请复制链接使用浏览器打开下载</v-card-title>
        <v-card-text>
          <v-textarea
            solo
            name="input-7-4"
            label="Solo textarea"
            :value="decodeURIComponent(this.components_allurl)"
            id="form_tone"
          ></v-textarea>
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
	props:{
		components_allurl:{
			type:String,
			default:''
		},
    //删除功能的文件序号
    components_wjxh:{
      type:Number,
			default:100
    }
	},
  data() {
    return {
      uuid:this.$bit.uuid(),
      pdfh5: null,
      allurl:'',
      dialog:false,
      pdfDownUrl:'',
      isComponent:true,
      config:{
        responseType: 'arraybuffer',
      }
    };
  },
  watch:{
    components_allurl(nval,oval){
      this.components_allurl=nval
        axios.get(decodeURIComponent(this.components_allurl), this.config).then(res => {
          this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
                data: res.data
              });
            });
    }
  },
  mounted() {
    if(this.components_allurl){
        axios.get(decodeURIComponent(this.components_allurl), this.config).then(res => {
          this.pdfh5 = new Pdfh5(`#demo_${this.uuid}`, {
                data: res.data
              });
            });
        }else{
          this.$confirm('pdf路径不存在!',[{
            text:'知道了'
      }])
    }
  },
  methods: {
		copy() {
			var copycode = document.getElementById("form_tone");
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
		},
    downloadPDf() {//下载文件
        if (this.$bit.deviceType == 'Mobile') {
            //移动端------
            let u = navigator.userAgent;
            let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
            let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
            if(isAndroid){
              //这个是安卓操作系统
              window.location.href = decodeURIComponent(this.components_allurl);
            }
            if(isIOS){
              //这个是ios操作系统
              this.dialog = true;//使用复制链接的方法
            }
        }else {
          //PC端
          window.open(decodeURIComponent(this.components_allurl));
        }
    },
    //删除户型图PDF
    deletePDf(){
      this.$http.post('/v2/business/bdc/house/deleteFwHxt',{//这个接口是删除户型图PDF 可以根据自身情况换掉
        wjxh:this.components_wjxh
      }).then(res=>{
        this.$emit('callFn',true)
      })
    }
  }
};
</script>

<style lang="scss" scoped>
@import './pdfh5.css';
#pdfSee {
  width: 100%;
  height: 100%;
}
.btnDownload{
  position: absolute;
  top: 65px;
  right: 15px;
  z-index: 10;
}
.delete{
    position: absolute;
    top: 65px;
    right: 65px;
    z-index: 10;
}
.pdfjs .viewerContainer{
	height: auto !important;
	overflow: visible;
}
</style>
