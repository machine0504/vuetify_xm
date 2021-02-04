<template>
  <div class="page-list pa-4">
    <div class="bit-title">
      <bit-title :title="'时间筛选'"></bit-title>
    </div>
    <v-col cols="12" class="py-2">
      <bit-date label="开始时间" v-model="startDatatime"></bit-date>
      <bit-date label="结束时间" v-model="endDateTime"></bit-date>
    </v-col>
    <v-card-actions class="d-flex justify-space-around">
      <v-btn color="primary" @click="submit"> 查询 </v-btn>
    </v-card-actions>

    <div class="bit-title">
      <bit-title :title="'办件效率列表'"></bit-title>
    </div>
    <v-card>
      <v-card-text>
        <v-row class="pa-0 ma-0">
            <!-- PDF -->
          <v-btn v-if="hasPDF" @click="downloadPDf" class="btnDownload" color="#929191" fab x-small dark>
              <v-icon>mdi-arrow-down-thick</v-icon>
          </v-btn>
          <div style="width:100%;hight:400px;" id="demo"></div>
        </v-row>
      </v-card-text>
    </v-card>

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
  components: {},
  data() {
    return {
      isLoad: true,
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      currPageNo: 1, //当前页
      pageSize: 1000, //每页显示多少
      pageTotal: 0, //总页数
      total: 0, //总数
      dataList: [], //登陆日志列表
      startDatatime: "", //开始时间
      endDateTime: "", //结束时间
      allurl:"",
      dialog:false,
      hasPDF:false,
    };
  },
  async mounted() {
      var nowDate = new Date();
      var year = nowDate.getFullYear();
      var month = nowDate.getMonth() + 1 < 10
          ? "0" + (nowDate.getMonth() + 1)
          : nowDate.getMonth() + 1;
      var dateStr = year + "-" + month + "-" + "01";
      this.startDatatime=dateStr;//默认进入时开始时间为当月第一天

    await this.init();
  },
  methods: {
    //初始化
    async init() {
      this.dataList = [];
      await this.getFDataFn();
    },
    submit() {
      this.getFDataFn();
    },

    //获取办件效率
    async getFDataFn() {
        console.log("this.startDatatime:",this.startDatatime);
        console.log("this.endDateTime:",this.endDateTime);
        this.allurl = window.baseConfig.baseUrl + "export/file/download?id=51471&datastart1="+this.startDatatime+"&dataend1="+this.endDateTime;
        axios.get(this.allurl, {
            responseType: 'arraybuffer'
          })
          .then(res => {
            if(res.data){
              this.hasPDF = true;
            }else{
              this.hasPDF = false;
            }
            this.pdfh5 = new Pdfh5('#demo', {
              data: res.data
            });
            console.log(this.pdfh5)
          });
    },
		copy() {
			var copycode = document.getElementById("form_tone");
			// console.log(copycode.value);
			// copycode.value = this.allurl;//复制的内容
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
		},
    downloadPDf() {//下载文件

        // setTimeout(()=>{
        //     alert("111");
        //     window.location.href = this.allurl;
        // },0);
        
        // window.location.href = this.allurl;


        function checkMobile() {
            var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
                    "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
                    "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
                    "Opera Mini", "Opera Mobi",
                    "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
                    "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
                    "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
            var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
            var user_agent = navigator.userAgent.toString();
            for (let i = 0; i < pda_user_agent_list.length; i++) {
                if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
                    return true;
                }
            }
            var appName = navigator.appName.toString();
            for (let i = 0; i < pda_app_name_list.length; i++) {
                if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
                    return true;
                }
            }
            return false;
        }
        if (checkMobile()) {
            //移动端------
            let u = navigator.userAgent;
            let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
            let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
            if(isAndroid){
                //这个是安卓操作系统
              if(window.baseConfig.versionType == '连云港'){//连云港市 我的连云港
                window.bitPlugins.openInBrowseLyg(this.allurl).then(res3=>{//打开外部浏览器
                })
              }else{
                window.location.href = this.allurl;
              }
            }
            if(isIOS){
              //这个是ios操作系统
              this.dialog = true;//使用复制链接的方法
            }
        }else {
            window.open(this.allurl);
        }
    }
  },
};
</script>

<style scoped>
.btnDownload{
  position: absolute;
  top: 60px;
  right: 60px;
  z-index: 999;
}
</style>