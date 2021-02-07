<!-- 上传资料 -->
<template>
  <div>
    <div v-if="!uploadState||!uploadAble">
      <div class="bit-title" v-if="!notitle">
        <bit-title title="附件资料">
          <template slot="btn" v-if="uploadAble">
            <v-btn
              class="add-btn"
              depressed
              text
              color="primary"
              @click="getList"
              v-if="isgetList && $bit.deviceType == 'Mobile'"
            >
              <span style="font-size: 16px">获取电子证照</span>
            </v-btn>
          </template>
          <template slot="btn" v-if="uploadAble">
            <v-btn
              class="add-btn"
              depressed
              color="primary"
              @click="showFn"
              v-if="isgetList && $bit.deviceType == 'PC'"
            >
              <span style="font-size: 16px"
                ><v-icon
                  size="18"
                  style="width: 10px; margin-top: 0px; margin-right: 4px"
                  >mdi-file-video-outline</v-icon
                >扫描</span
              >
            </v-btn>
          </template>
          <template slot="btn">
              <v-btn
                icon
                color="primary"
                @click="refresh"
              >
                <v-icon>mdi-cached</v-icon>
              </v-btn>
          </template>
        </bit-title>
      </div>
      <v-btn icon color="primary" @click="refresh" v-if="notitle" style="position:fixed;top:120px;right:30px">
          <v-icon>mdi-cached</v-icon>
      </v-btn>
      <div
        class="modules-content pt-3"
        v-for="(up, index) in zjlistData"
        :key="index"
      >
        <div class="zj-title" style="display:flex;align-items:center">
          <span>{{ up.wjmc }}:</span>
          <v-btn
            class="add-btn"
            color="primary"
            depressed
            text
            @click="getYCmarry(up.wjmc, up.wjxh, index)"
            v-if="
              versionType.indexOf('盐城') !== -1 &&
              (up.wjmc.indexOf('婚姻证明') !== -1||up.wjmc.indexOf('营业执照') !== -1)&&grInfo.dqdwlb.indexOf('资规')===-1&&uploadAble
            "
            ><span style="font-size: 16px">获取电子证照</span></v-btn>
        </div>
        <up-load
          :uploadAble="uploadAble"
          :ywbh="ywbh"
          :wjxh="up.wjxh"
          :wjmc="up.wjmc"
          :imgdata="up.uploadList"
        ></up-load>
      </div>
      <template v-if="captureDeviceTlShow">
        <capture-device-tl
          :data="zjlistData"
          :ywbh="ywbh"
          @upload="captureUploadFn"
          @hide="hideFn"
        ></capture-device-tl>
      </template>
    </div>
    <zjupload  :ywbh="ywbh" v-if="uploadState&&uploadAble" @ZJdetail="editZj"></zjupload>
  </div>
</template>
<script>
import { getZjList } from "@/common/getZjList";
export default {
  components: {
    upLoad: () => import("@/components/uploads/index"),
    captureDeviceTl: () =>
      import("@/components/captureDeviceTl/captureDeviceTl"),
    zjupload:()=>import('@/pages/staff/components/zjupload')
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isgetList: true,
      zjlistData: [],
      isDisplay: true,
      captureDeviceTlShow: false,
      versionType: window.baseConfig.versionType,
      uploadState:false
    };
  },
  props: {
    zjlbData: {
      type: Array,
    },
    ywbh: {
      type: [String, Number],
    },
    uploadAble: {
      type: [Boolean, String],
      default: true,
    },
    notitle: {
      type: Boolean,
      default: false,
    },
    ywxlxh: {
      type: [String, Number],
      default: "",
    },
    confirm:{
      type:Object,
      default: () => {
        return {};
      },  
    }
  },
  created() {
    console.log(1234,this.confirm)
    //是否拉取电子证件照
    this.zjlistData = this.zjlbData;
    if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
      this.isgetList = true;
    } else {
      this.isgetList = false;
    }
    this.isDisplay = this.display;
    if(this.$bit.deviceType=="PC"){
      this.uploadState=true
    }else{
      this.uploadState=false
    }
  },
  watch: {
    display(nVal, oVal) {
      this.isDisplay = nVal;
    },
    zjlbData(nVal, oVal) {
      this.zjlistData = nVal;
    },
    zjlistData(nVal, oVal) {
      if (this.isgetList) {
        if (this.ywxlxh == "18297") {
          nVal.forEach((v) => {
            if (v.wjmc == "不动产权证") {
              v.wjmc = "不动产权证+申请表";
            }
          });
          this.zjlistData = nVal;
        }
      }
    },
  },
  methods: {
    editZj(data){
      this.uploadState=data
    },
    //手动刷新
    async refresh(){
      await this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
        this.zjlistData = res.total;
        this.$forceUpdate()
      });
    },
    //拉取电子证件照
    async getList() {
      await getZjList(this.grInfo, this.zjlistData, this.ywbh);
      await this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
        this.zjlistData = res.total;
      });
    },
    //设备上传
    captureUploadFn(e) {
      console.log("设备上传图片成功");
      this.zjlistData.forEach((val) => {
        if (val.wjxh == e.wjxh) {
          console.log(123);
          val.uploadList.push(e.res);
        }
      });
    },
    hideFn() {
      this.captureDeviceTlShow = false;
    },
    showFn() {
      this.captureDeviceTlShow = true;
    },
    //盐城电子婚姻证明
    getYCmarry(wjmc, wjxh, index) {
      //申请人自己操作
      // if(this.confirm.isYD=='是'||this.confirm.isJD=='是'){
        this.$http
        .post("/adiAllPost/dsj-dzzz-zzxz", {
          CertificateHolderCode: this.grInfo.dwinfo.zjhm,
          CertificateType: wjmc=='婚姻证明'?"婚姻登记电子证照":wjmc,
        })
        .then((res) => {
          console.log(555,res)
          if (res.data.dataList) {
            this.$http
              .post("/file/upload", {
                zjxh: wjxh,
                ywbh: this.ywbh,
                zjmc: wjmc,
                imgdata: res.data.dataList[0].imgBase64,
              })
              .then((res) => {
                this.zjlistData[index].uploadList.push(res);
                this.$previewRefresh();
              });
          } else {
            this.$confirm("未找到,请手动上传.014MDX", [
              {
                text: "知道啦",
              },
            ]);
          }
        });
      // }
    },
  },
};
</script>
<style scoped>
.zj-title {
  padding: 0 10px;
  color: #999;
}
</style>