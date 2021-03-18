<!-- 上传资料 -->
<template>
  <div>
    <div v-if="!uploadState || !uploadEdit">
      <div class="bit-title" v-if="!notitle">
        <bit-title title="附件资料">
          <template slot="btn" v-if="uploadEdit">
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
          <template slot="btn" v-if="uploadEdit">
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
            <v-btn icon color="primary" @click="refresh">
              <v-icon>mdi-cached</v-icon>
            </v-btn>
          </template>
        </bit-title>
      </div>
      <v-btn
        icon
        color="primary"
        @click="refresh"
        v-if="notitle"
        style="position: fixed; top: 120px; right: 30px"
      >
        <v-icon>mdi-cached</v-icon>
      </v-btn>
      <div
        class="modules-content pt-3"
        v-for="(up, index) in zjlistData"
        :key="index"
      >
      <span style="color:#F0AD4E;font-size:14px;display:block;margin-left:10px" v-if="confirm.isJJr=='是'&&zjSet(up.wjmc)&&versionType.indexOf('盐城') !== -1 &&grInfo.dqdwlb.indexOf('资规') === -1">请转出方、转入方都授权完毕以后再拉取</span>
        <div class="zj-title" style="display: flex; align-items: center">
          <span>{{ up.wjmc }}:</span>
          <v-btn
            class="add-btn"
            color="primary"
            depressed
            text
            @click="getYCmarry(up.wjmc, up.wjxh, index)"
            v-if="
              versionType.indexOf('盐城') !== -1 &&
              zjSet(up.wjmc) &&
              grInfo.dqdwlb.indexOf('资规') === -1 &&
              uploadEdit
            "
            ><span style="font-size: 16px;">获取电子证照</span>
            </v-btn
          >
        </div>
        <up-load
          :uploadAble="uploadEdit"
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
    <zjupload
      :ywbh="ywbh"
      v-if="uploadState && uploadEdit"
      @ZJdetail="editZj"
    ></zjupload>
  </div>
</template>
<script>
import { getZjList } from "@/common/getZjList";
export default {
  components: {
    upLoad: () => import("@/components/uploads/index"),
    captureDeviceTl: () =>
      import("@/components/captureDeviceTl/captureDeviceTl"),
    zjupload: () => import("@/pages/staff/components/zjupload"),
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isgetList: true,
      zjlistData: [],
      isDisplay: true,
      captureDeviceTlShow: false,
      versionType: window.baseConfig.versionType,
      uploadState: false,
      //能否上传证件
      uploadEdit:true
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
    confirm: {
      type: Object,
      default: () => {
        return {};
      },
    },
    hddy:{
      type: Object,
      default: () => {
        return {};
      },
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  created() {
    console.log(789, this.data);
    //是否拉取电子证件照
    this.zjlistData = this.zjlbData;
    if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
      this.isgetList = true;
    } else {
      this.isgetList = false;
    }
    this.isDisplay = this.display;
    if (this.$bit.deviceType == "PC") {
      this.uploadState = true;
    } else {
      this.uploadState = false;
    }
    if(JSON.stringify(this.hddy)!='{}'){
      if(this.hddy.llywmc.indexOf('期房')!=-1&&this.hddy.sjywmc.indexOf('注销')!=-1){
        this.uploadEdit=false
      }else{
        this.uploadEdit=this.uploadAble
      }
    }else{
      this.uploadEdit=this.uploadAble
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
    editZj(data) {
      this.uploadState = data;
    },
    //手动刷新
    async refresh() {
      await this.$api.getZjList({ ywbh: this.ywbh }).then((res) => {
        this.zjlistData = res.total;
        this.$forceUpdate();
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
    //盐城电子证照
    getYCmarry(wjmc, wjxh, index, CertificateNumber = "") {
      //中介操作
      if (this.confirm.isJJr == "是") {
        let sqr_zj = this.data.yd_ql.syq.concat(this.data.jd_ql.syq);
        sqr_zj.forEach((v) => {
          this.$http
            .post("/adiAllPost/dsj-dzzz-zzxz", {
              CertificateHolderCode: v.zjhm,
              CertificateNumber: CertificateNumber, //证照编号
              CertificateType: this.zjName(wjmc),
            })
            .then((res) => {
              if (res.dataList) {
                this.$http
                  .post("/file/upload", {
                    zjxh: wjxh,
                    ywbh: this.ywbh,
                    zjmc: wjmc,
                    imgdata: res.dataList[0].imgBase64,
                  })
                  .then((res) => {
                    this.zjlistData[index].uploadList.push(res);
                    this.$previewRefresh();
                  });
              } else {
                this.$confirm(`未找到尾号${v.zjhm.substr(-4)}的证件,请手动上传.014MDX`, [
                  {
                    text: "知道啦",
                  },
                ]);
              }
            });
        });
      } else {
        this.$http
          .post("/adiAllPost/dsj-dzzz-zzxz", {
            CertificateHolderCode: this.grInfo.dwinfo.zjhm,
            CertificateNumber: CertificateNumber, //证照编号
            CertificateType: this.zjName(wjmc),
          })
          .then((res) => {
            console.log(555, res);
            if (res.dataList) {
              this.$http
                .post("/file/upload", {
                  zjxh: wjxh,
                  ywbh: this.ywbh,
                  zjmc: wjmc,
                  imgdata: res.dataList[0].imgBase64,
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
      }
    },
    //拉取电子证照配置
    zjSet(wjmc) {
      //上传清单所需材料名称
      let wjmcList = [
        "婚姻证明",
        "营业执照",
        "建设工程规划许可证",
        "开发企业资质证书",
        "建设工程施工许可证",
        "土地使用权证书",
        "身份证"
      ];
      if (wjmcList.indexOf(wjmc) !== -1) {
        return true;
      } else {
        return false;
      }
    },
    //传递参数名称
    zjName(wjmc) {
      switch (wjmc) {
        case "婚姻证明":
          return "婚姻登记电子证照";
        case "营业执照":
          return "营业执照";
        case "建设工程规划许可证":
          return "建设工程规划许可证";
        case "开发企业资质证书":
          return "中华人民共和国房地产开发企业资质证书";
        case "建设工程施工许可证":
          return "中华人民共和国建筑工程施工许可证";
        case "土地使用权证书":
          return "不动产权证书";
        case "身份证":
          return "中华人民共和国居民身份证";
      }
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