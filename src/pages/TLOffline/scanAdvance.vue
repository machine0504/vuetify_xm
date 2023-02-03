<template>
  <v-container>
    <v-card class="pa-3">
        <v-alert text color="info">
            <h4 @click="test" style="margin-bottom:20px;" class="headline"><v-icon large color="info">mdi-animation</v-icon>业务类别</h4>
            <template>
                <v-row class="pa-0 ma-0">
                  <v-radio-group v-model="ywxh" row>
                    <v-radio label="存量房转移(不含抵押)" value="15991"></v-radio>
                    <!-- <v-radio label="存量房转移(含抵押)" value="16181"></v-radio> -->
                  </v-radio-group>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="info">
            <h4 @click="test" style="margin-bottom:20px;" class="headline"><v-icon large color="info">mdi-animation</v-icon>业务细类</h4>
            <template>
                <v-row class="pa-0 ma-0">
                  <v-radio-group v-model="ywxlxh" row>
                    <v-radio v-for="(item,index) in ywxls" :key="index" :label="item.hdmc" :value="item.ywdyxh"></v-radio>
                    <!-- <v-radio label="存量房转移(含抵押)" value="16181"></v-radio> -->
                  </v-radio-group>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="info">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon large color="info">mdi-account-search</v-icon>申请人</h4>
            <id-card-read-tl btnType=1 @read="idCardReadTlFn"></id-card-read-tl>
            <template>
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="姓名" v-model="grqch"></bit-input></v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="身份证号" v-model="zjhm"></bit-input></v-col>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="info">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon large color="info">mdi-text-box-search</v-icon>证件列表</h4>
            <template>
              <v-btn class="add-btn" depressed color="primary" @click="showFn">
                  <span style="font-size: 16px;"><v-icon size="18" style="width: 10px;margin-top: 0px;margin-right: 4px;">mdi-file-video-outline</v-icon>扫描</span>
              </v-btn>
              <div v-if="captureDeviceTlShow">
			          <capture-device-tl :ywxh="ywxh" :ywxlxh="ywxlxh" :ywbh="ywbh" :zjhm="zjhm" :grqch="grqch" :data="zjlistData" @upload="captureUploadFn" @hide="hideFn"></capture-device-tl>
              </div>
              <div class="modules-content pt-3" v-for="(up, index) in zjlistData" :key="index">
                <div class="modules-div">
                  <div class="bit-title"><bit-title :title="up.wjmc"></bit-title></div>
                  <div class="modules-content">
                    <v-card outlined>
                      <v-card-text class="pa-2 pb-3">
                        <v-row class="pa-0 ma-0">
                          <v-col style="display:inline-block;" cols="3" lg="2" xl="1">
                            <div class="upload" @click="uploadA(index)">
                              <img src="./add.png" alt />
                            </div>
                            <input
                              type="file"
                              id="upload"
                              ref="upload"
                              @change="changeimg"
                              accept="image/*"
                              capture="user"
                            />
                          </v-col>
                          <v-col style="display:inline-block;" cols="3" lg="2" xl="1" v-for="(item1, index1) in up.uploadList" :key="index1">
                              <v-img
                                :src="item1.zjlj"
                                @click="previewImg(up.uploadList,index1)"
                                v-if="item1.zjlj"
                                width="120"
                                height="120"
                                class=""
                              >
                              </v-img>
                              <v-row justify="center">
                                <v-col>
                                  <v-img
                                    style="cursor: pointer;"
                                    src="./deleteerr.png"
                                    width="25"
                                    height="25"
                                    @click="deleteImg($event, item1,index)"
                                  ></v-img>
                                </v-col>
                              </v-row>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>
                </div>
              </div>
            </template>
        </v-alert>
    </v-card>
		<!-- 按钮 -->
		<div v-if="canUpload" class="mt-10 mb-4" style="display: flex;justify-content: center;align-items: center; width: 100%;">
			<v-btn  class="px-5 mx-2" x-large width="200" height="60" color="primary" @click="refreshFn">
				<span style="font-size: 20px; letter-spacing: 20px;padding-left: 20px;">提交</span>
			</v-btn>
		</div>
  </v-container>
</template>

<script>
/*eslint-disable*/
import Vue from 'vue';
  export default {
    data () {
      return {
          grqch:'',
          zjhm:'',
          zjlistData:[],
          ywbh:'',
          ywxh:'15991',
          index:0,
          canUpload:false,
          captureDeviceTlShow:false,
          imgBase64:'',
          ywxls:[],
          ywxlxh:null,
      }
    },
  async created() {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
        this.ywxls = res.ywxl;
        console.log("ywxls==");
        console.log(this.ywxls);
        if(this.ywxls.length > 0){
          this.ywxlxh = this.ywxls[0].ywdyxh;
        }
      });
      await this.getUploadListByYwxh2();
  },
	components: {
      // upLoad: () => import("./index"),
      idCardReadTl: () => import('@/components/idCardReadTl/idCardReadTl'),
      captureDeviceTl: () => import('@/components/captureDeviceTl/captureDeviceTl2')
  },
  watch: {
    zjhm(nVal, oVal) {
      if(nVal.length == 18){
        if(this.grqch){
          this.canUpload = true;
          this.ywbh = this.getYwbh();
          this.getUploadListByYwxh();
        }
      }
    },
    grqch(nVal, oVal) {
      if(this.zjhm.length == 18){
        if(this.grqch){
          this.canUpload = true;
          this.ywbh = this.getYwbh();
          this.getUploadListByYwxh();
        }
      }
    },
    ywxlxh(nVal, oVal){
      this.getUploadListByYwxh2();
    },
    ywxh(nVal, oVal) {
      if(this.zjhm.length == 18){
        if(this.grqch){
          this.ywbh = this.getYwbh();
          this.getUploadListByYwxh();
        }
      }
    },
  },
  methods: {
    test(){
      console.log("ywxlxh");
      console.log(this.ywxlxh);
      console.log("ywxls");
      console.log(this.ywxls);
    },
    async getUploadListByYwxh2(){
      await this.$http.get('/preHandleMaterial/getUploadList?ywxh='+this.ywxlxh).then(async res => {
        this.zjlistData = res;
      });
    },
    //预览图片
    previewImg(uploadList,index) {
      let newarray = [];
      newarray = uploadList.map((v) => {
        return this.$bit.returnImgUrl(v);
      });
      this.$imagePreview({
        images: newarray,
        index: index,
      });
    },
    deleteImg(e, item,index) {
      //阻止冒泡
      e.stopPropagation();
      this.$http.get(`/file/delete?id=${item.wjxh}`).then((res) => {
        // this.getUploadListByYwxh();
        this.zjlistData[index].uploadList.splice(
          this.zjlistData[index].uploadList.findIndex((val) => val.wjxh && val.wjxh === item.wjxh),
          1
        );
      });
    },
    async getUploadListByYwxh(){
      await this.$http.get('/preHandleMaterial/getUploadList?ywxh='+this.ywxlxh).then(async res => {
        console.log("getUploadListByYwxh");
        console.log(res);
        this.zjlistData = res;
        for(let i = 0; this.zjlistData.length > i; i++){
          await this.$http.post("/preHandleMaterial/material/list", {
            grqch: this.grqch,
            zjhm: this.zjhm,
            ywxh: this.ywxh,
            ywxlxh: this.ywxlxh,
            zjxh: this.zjlistData[i].wjxh
          }).then((res2) => {
            console.log("material/list");
            console.log(res2);
            // this.zjlistData[index].uploadList = res;
            Vue.set(this.zjlistData[i],'uploadList',res2);
          });
        }
      });
    },
    getYwbh(){
      let date=new Date();
      //年
      let year=String(date.getFullYear());
      //月
      let month=String(date.getMonth()+1);
      if(month.length == 1){
      month = 0 + '' + month;
      }
      //日
      let day=String(date.getDate());
      if(day.length == 1){
      day = 0 + '' + day;
      }
      //时
      let hh=String(date.getHours());
      if(hh.length == 1){
      hh = 0 + '' + hh;
      }
      //分
      let mm=String(date.getMinutes());
      if(mm.length == 1){
      mm = 0 + '' + mm;
      }
      //秒
      let ss=String(date.getSeconds());
      if(ss.length == 1){
      ss = 0 + '' + ss;
      }
      let newDate = year + '' + month + '' + day + '' + hh + '' + mm + '' + ss;//时间：202009021114
      let rand = Math.floor(Math.random () * 900) + 100;//三位随机数
      let ywbh = newDate + '' +  rand;
      return ywbh;
    },
    //设备上传
    captureUploadFn(e){
      console.log('设备上传图片成功')
      console.log(e)
      // this.getUploadListByYwxh();
      this.zjlistData.forEach(val=>{
        if(val.wjxh==e.wjxh){
          console.log(123)
          val.uploadList.push(e.res)
        }
      })
    },
    hideFn(){
      this.captureDeviceTlShow = false;
    },
    async showFn(){
      if(!this.canUpload){
        this.$message.warning('请先输入18位身份证号或扫描身份证。015HZJ');
        return false;
      }
      this.captureDeviceTlShow = true;
			return true;
    },
    //读取身份证
    idCardReadTlFn(res){
      console.log("idCardReadTlFn===");
      console.log(res);
      this.grqch = res.partyName;
      this.zjhm = res.certNumber;
    },
    uploadA(index) {
      if(!this.canUpload){
        this.$message.warning('请先输入18位身份证号或扫描身份证。015HZJ');
        return;
      }
      this.index = index;
      let uploadbtn = this.$refs.upload;
      uploadbtn[index].click();
    },
    async changeimg(e) {
        let file = Array.from(e.target.files)[0];
        this.imgBase64 = "aaaa";
        //声明js的文件流
        var reader = new FileReader();
        if(file){
            //通过文件流将文件转换成Base64字符串
            reader.readAsDataURL(file);
            //转换成功后
            reader.onloadend  = () =>  
            {
                //输出结果    
                let imgBase64 = reader.result.split(",")[1];
                this.$http.post("/file/upload", {
                  ywxh: this.ywxh,
                  ywxlxh: this.ywxlxh,
                  zjxh: this.zjlistData[this.index].wjxh,
                  ywbh: this.ywbh,
                  zjmc: this.zjlistData[this.index].wjmc,
                  suffix:"jpg",
                  czzt: this.grqch,
                  czztdm: this.zjhm,
                  sm:"预收材料",
                  imgdata: imgBase64
                }).then(res => {
                  console.log("======");
                  console.log(res);
                  this.captureUploadFn({wjxh:this.zjlistData[this.index].wjxh,res:res})
                });
            }
        }
                console.log("zjlistData");
                console.log(this.zjlistData[this.index]);
				// this.$http.post("/file/upload", {
				// 	ywxh: this.ywxh,
				// 	zjxh: this.zjlistData[this.index].wjxh,
				// 	ywbh: this.ywbh,
				// 	zjmc: this.zjlistData[this.index].wjmc,
				// 	suffix:"jpg",
				// 	czzt: this.grqch,
				// 	czztdm: this.zjhm,
				// 	sm:"预收材料",
				// 	imgdata: imgBase64
				// }).then(res => {
        //   console.log("======");
        //   console.log(res);
        // });
        
    },
		//刷新
		refreshFn(){
			window.location.reload()
		}
  },
  }
</script>
<style scoped>
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
.upload {
  width: 90px;
  height: 100px;
  border: 1px dashed #8a8a8a;
  border-radius: 10px;
  position: relative;
  display: flex;
  flex-wrap: wrap;
  cursor: pointer;
}
.upload img {
  width: 30px;
  height: 30px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 20px;
}
#upload {
  height: 0;
  width: 0;
  visibility: hidden;
}
</style>