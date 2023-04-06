<template>
  <div class="page-detail" ref="pageDetail" v-if='!isLoad'>
    <v-tabs v-model="tab" center-active left>
      <v-tabs-slider color="#F6844A"></v-tabs-slider>
      <v-tab :value="0">
        <span>业务</span>
      </v-tab>
      <v-tab :value="1">
        <span>开发企业</span>
      </v-tab>
      <v-tab :value="2">
        <span>楼盘表</span>
      </v-tab>
      <v-tab :value="3">
        <span>附件资料</span>
      </v-tab>
    </v-tabs>
    <div class="tab-iten-box" ref="tabBoxRef">
      <div class="tab-content" v-show="tab == 0">
        <v-form ref="submitform" lazy-validation>
          <v-card outlined>
            <v-card-text class="pa-1 pb-3 pt-1">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    disabled
                    auto-grow
                    label="业务编号"
                    v-model="ywbht"
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    disabled
                    auto-grow
                    label="业务大类名称"
                    v-model="ywdy.hddy.sjywmc"
                  ></bit-input>
                </v-col>
                <v-col v-if="ywdy.hddy.sjywmc.indexOf('变更') >= 0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
				    required
                    :disabled="ywdy.hddy.hdwzh != '首活动'"
                    auto-grow
                    label="变更原因"
                    v-model="saveInfo.hd.zxyy"
                    :rules="formRules.NOEmpty"
                  >
                  </bit-input>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
		  <div v-if="ywxh == 820445 && ywdy.hddy.sjywmc.indexOf('新建') < 0" class='info-box-item'>
		       <div class='info-title'><span></span>一房一价数据重传</div>
		       <div class='info-file'>
		            <div class='input' >
		                <label for='shuju'></label>
		                <input  type="file" id="shuju"
		                   @change="uploadFile1($event)"
		                   accept=".csv,.fcy, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" 
		                    />
		            </div>
		            <div class='upload-file'  >
		               <img src="../../assets/add.png" alt />
		           </div>
		       </div>
		   </div>
        </v-form>
      </div>

      <div class="tab-content" v-if="tab == 1">
        <v-card outlined>
          <v-card-text class="pa-1 pb-3 pt-1">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  disabled
                  auto-grow
                  label="开发企业名称"
                  v-model="kaifaqiye.grqch"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  disabled
                  auto-grow
                  label="开发企业证件号码"
                  v-model="kaifaqiye.zjhm"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  disabled
                  auto-grow
                  label="开发企业证件种类"
                  v-model="kaifaqiye.zjlb"
                ></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>

      <div class="tab-contenttwo" v-if="tab == 2">
		  <ysxklpb :ywbh="ywbht" :ywdy="ywdy" :data="saveInfo" :zhlist="zhlist" ></ysxklpb>
        <!-- <v-row class="pa-0 ma-0" v-for="(item, i) in zhlist" :key="i + 'loupan'">
			<lpb  :multipleChoice="false" :hddy="ywdy.hddy" :data="$bit.housesGroupFn(item.hlist)" :zl="item.zl" ref="lpb"></lpb>
        </v-row> -->
      </div>
      
      <div class="content" v-if="tab == 3">
		  <div
		    class="info-box-item"
		    v-for="(scwj, index) in wjxh"
		    :key="index + 'scwj'"
		  >
		  <div class="info-title"><span></span>一房一价数据</div>
		    <div class="info-file">
		      <div class="upload-file">
		        <img src="../../assets/excel.jpg" alt @click="exportExclefILE(scwj.wjxh)" />
		        <div class="file-title">{{ scwj.wjmc }}</div>
		      </div>
		    </div>
		  </div>
          <up-load :ywbh="ywbht" :zjlbData="zjlbData" :sfzupload="false"></up-load>
      </div>
    </div>
	
	<!-- 按钮 -->
	<div class="classbts" v-if="ywdy.hddy.hdwzh == '首活动'">
	  <div class="btn-div">
	    <v-row justify="center">
	      <v-col class="px-0" cols="10" sm="7" md="6" lg="4">
	        <bit-tip tip="请仔细核对并确认以上信息真实有效" center nowrap></bit-tip>
	        <div class="mt-2" style="display: flex;justify-content: space-around;align-items: center; width: 100%;">
				<!-- <v-btn class="px-3" x-large dark color="#FF9652" @click="saveFn">保存</v-btn> -->
	            <v-btn class="px-3" x-large dark color="#FF9652" @click="submitNem">提交管理部门</v-btn>
	        </div>
	      </v-col>
	    </v-row>
	  </div>
	</div>
  </div>
</template>

<script>

import { formRules } from "@/common/validate-rules.js";
//import lpb from "@/components/modules/lpb.vue";
import upLoad from "@/components/uploads/zjdata";
import {http_no_response} from '@/common/http';
import ysxklpb from '@/components/yushou/ysxklpb.vue'
export default {
  name: "detail_ysjgba",
  components: {
   // lpb,
    upLoad,
	ysxklpb
  },
  data() {
    return {
      formRules,
      tab: "开发企业",
      ywbh: "",

      yjnr: "",
      listData: [],

      ywbht: "",
      kaifaqiye: {
        grqch: "",
        zjhm: "",
        zjlb: "",
      },
      hdxh: "",
      wjxh: [],

      submitInfo: {},
      //保存信息
      saveInfo: {},
      isBeiHai: window.baseConfig.versionType.indexOf("北海") != -1,
      ywxh: "",
      zhlist: [],
      zjlbData: [],
      zxqh: [],

      isLoad:true,
      fileFirstName:'',
      fileid:'',
    };
  },

  async mounted() {
    this.$loading.show();
    this.ywbht = this.$route.query.ywbh;
    this.ywxh = this.$route.query.ywxh;
    //获取业务定义
    this.ywdy = await this.$api.getYwdy({ ywmcxh: this.ywxh });
    await this.getDetailDataFn();
	await this.initExcel(this.ywbht);
	await this.getfujian();
  },
  methods: {
    //新增一个excel文件上传功能
	async uploadFile1(e) {
	  let file = Array.from(e.target.files);
	  file.forEach((v) => {
	    if (v.type.split("/")[1].indexOf('sheet') != -1 || v.type.split("/")[1].indexOf('excel') != -1) {
		  let fileType =''
		  if(file.type=='application/vnd.ms-excel'){
		      fileType='xls'
		  }else{
		      fileType='xlsx'
		  }
	      let reader = new FileReader();
	      reader.readAsDataURL(v);
	      const that = this;
	      reader.onload = async function () {
	        that.valueUrl = this.result;
	        let uploadUrl = "/saveBHHuNsdjByBatchImport";
	        await that.$http
	          .post(uploadUrl, {
	            ywbh: that.ywbht,
	            fileName: v.name,
	            fileData: that.valueUrl.split(",")[1]
	          }).then((res) => {
				  console.log("res", res);
				  that.uploadFile2(that.valueUrl.split(",")[1],v.name,that.ywbht,fileType);
				  that.$message.success('导入成功!');
				  e.target.value = "";
				  that.getDetailDataFn();
	          });
	      };
	    } else {
	      this.$message.error("上传格式不正确.014MDX");
	    }
	  });
	},
	uploadFile2(excelDate,fileName,ywbh,fileType) {
		 this.$http.post('/file/excelUpload',{
			 excelDate:excelDate,
			 fileName:fileName,
			 suffix:fileType,
			 ywbh:ywbh
		 }).then(res=>{
		     this.$loading.hide()
			 this.initExcel(res.ywbh);
		 })
	},
    initExcel(ywbh) {
      this.$http
        .post("/chcgba/ywsjwjhx", {
          ywbh: ywbh,
        })
        .then((res) => {
          this.wjxh = res;
        });
    },
    getfujian() {
      return new Promise((reslove, rej) => {
        this.$api
          .getZjList({ ywbh: this.$route.query.ywbh })
          .then(async (res) => {
            this.zjlbData = res.total;
            reslove();
          });
      });
    },
    //将数据提交
    async submitNem() {
      if (this.$refs.submitform.validate()) {
        this.$loading.show();
        await this.$api.saveData(this.saveInfo)
        this.$loading.show();
        this.$api.submitData({
            ywbh: this.$route.query.ywbh,
            yijian: "同意",
            ywxh: this.ywxh,
          })
          .then((res) => {
            this.$message.success("提交成功");
            this.$router.push({ path: "/index" });
          });
      } else {
        this.tab = 0;
        this.$message.error("必填信息未填写，或格式错误");
      }
    },
    exportExclefILE(wjx) {
      this.$http.get("/file/getExcel?wjxh=" + wjx).then((res) => {
        console.log(res);
        if (res.excelDate != null && res.excelDate != undefined) {
          this.saveData(res.excelDate, res.fileName);
        } else {
          this.$message.error("导出文件失败");
        }
      });
    },
    saveData(data, filename) {
      let byteString = atob(data); //base64 解码
      let arrayBuffer = new ArrayBuffer(byteString.length); //创建缓冲数组
      let intArray = new Uint8Array(arrayBuffer); //创建视图
      for (let i = 0; i < byteString.length; i++) {
        intArray[i] = byteString.charCodeAt(i);
      }
      let blob = new Blob([intArray], {
        type: "application/vnd.ms-excel;charset=utf-8;",
      });
      let objectUrl = URL.createObjectURL(blob);
      let aLink = document.createElement("a"); //新添加的  尝试
      let evt = document.createEvent("HTMLEvents");
      evt.initEvent("click", true, true);
      aLink.download = filename; //新添加的  尝试
      aLink.href = objectUrl;
      aLink.click();
      document.body.removeChild(aLink);
    },
    getDetailDataFn() {
      this.listData = [];
      this.$api.queryDetailData({ ywbh: this.ywbht }).then((res) => {
        
        this.saveInfo = res;
        this.kaifaqiye = res.jd_gr[0];
        if (res.jd_f && res.jd_f.zhlist) {
          this.zhlist = res.jd_f.zhlist;
          this.submitInfo = res.jd_f.zddjdydm;
        } else {
          this.zhlist = res.yd_f.zhlist;
          this.submitInfo = res.yd_f.zddjdydm;
        }
        this.zhlist.forEach((item) => {
          item.zhzcs = item.dscs + item.dxcs;
          item.zh_qh = (item.zhdjdydm + "").substring(0, 6);
          if (item.zh_qh + "" == "130521") {
            item.zh_qh = 130500;
          }
        });
        let xaqhArr = JSON.parse(localStorage.getItem("allXZQH"));
        this.xzqh = [];
        xaqhArr.forEach((item) => {
          this.xzqh.push({
            dicvalue: item.dicvalue,
            dickey: item.dickey,
          });
          item.shiList.forEach((shi) => {
            this.xzqh.push({
              dicvalue: shi.dicvalue,
              dickey: shi.dickey,
            });
            shi.qxList.forEach((qx) => {
              this.xzqh.push(qx);
            });
          });
        });

        this.hdxh = res.ywxh;
        this.isLoad = false
        this.$loading.hide();

      });
    },
  },
};
</script>

<style lang="scss" scoped>
::v-deep .tab-iten-box {
  overflow-y: auto;
}
.classbts {
    position: fixed;
    margin-left: auto;
    margin-right: auto;
    width: 100%;
    bottom: 0px;
  }
.page-detail {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
  height: calc(100% - 60px);
}
.bottom-button {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 4;
  background: rgba(255, 255, 255, 0.9);
  box-sizing: border-box;
  border-top: 1px solid rgba(0, 0, 0, 0.02);
  height: 60px;

  div {
    width: 100%;
    height: 100%;
    text-align: center;
    line-height: 60px;
  }
}

.tab-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
  padding: 0 10px;
}
.tab-contenttwo {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
  height: 100%;
  width: 100%;
  padding: 0 10px;
}


//文件列表样式

.info-box-item {
  height: 172px;
  width: 100%;

  box-sizing: border-box;
  .info-title {
    width: 100%;
    height: 24px;
    span {
      display: inline-block;
      width: 6px;

      height: 13px;
      background-color: #ffb25a;
      margin-right: 8px;
    }
  }
  .info-file {
    padding: 12px;
    height: 126px;
    box-sizing: border-box;
    position: relative;
    .input {
      position: absolute;
      z-index: 10;
      left: 12px;
      top: 12px;
      width: 102px;
      height: 102px;
      background: none;
      cursor: pointer;
      input {
        display: none;
      }
      label {
        display: inline-block;
        width: 100%;
        height: 100%;
        cursor: pointer;
      }
    }
    .upload-file {
      width: 102px;
      height: 102px;
      border: 1px dashed #8a8a8a;
      padding-top: 0px;
      box-sizing: border-box;
      margin-top: 0px;
      border-radius: 10px;
      position: relative;
      img {
        width: 100px;
        height: 100px;
      }
      .file-title {
        position: absolute;
        bottom: -30px;
        left: -10px;
        height: 30px;
        text-align: left;
        font-size: 16px;
        line-height: 30px;
        width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .delete-img {
        position: absolute;
        top: -15px;
        right: -15px;
        width: 30px;
        height: 30px;
        cursor: pointer;
      }
    }
  }
}

.v-tab--active {
  background-color: #fff2e8 !important;
  color: #f6844a !important;
}
.tab-iten-box {
  height: calc(100% - 140px);
  margin-top: 5px;
  border-top: 2px solid rgba(0, 0, 0, 0.12);
  padding-top: 5px;
}
.info-file{
                padding: 12px;
              
                height: 126px;
                box-sizing: border-box;
                position: relative;
                .input{
                    position: absolute;
                    z-index: 1;
                    left: 12px;
                    top: 12px;
                    width: 102px;
                    height: 102px;
                    background: none;
                    cursor: pointer;
                    input{
                        display: none;
                    }
                    label{
                        display: inline-block;
                        width: 100%;
                        height: 100%;
                       cursor: pointer;
                    }
                }
                .upload-file {
                    width: 102px ;
                    height: 102px ;
                    border: 1px dashed #8a8a8a;
                    padding-top: 0px ;
                    box-sizing: border-box;
                    margin-top: 0px ;
                    border-radius: 10px;
                    position: relative;
                    cursor: pointer;
                   img{
                        width: 100px ;
                        height: 100px ;
                   }
                   .file-title{
                       position: absolute;
                       bottom: -30px;
                       left: -10px;
                       height: 30px;
                       text-align: center;
                       font-size: 16px;
                       line-height: 30px;
                       width: 200px;
                       overflow:hidden;
                       text-overflow:ellipsis;
                        white-space:nowrap;
                      
                       margin-left: 10px;
                     
                   }
                   .delete-img{
                        position: absolute;
                        top:-15px;
                        right: -15px;
                        width: 30px;
                        height: 30px;
                        cursor: pointer;
                   }
                  
                  }
            }
</style>