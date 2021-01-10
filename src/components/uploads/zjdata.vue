<!-- 上传资料 -->
<template>
  <div>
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
      </bit-title>
    </div>
    <div
      class="modules-content pt-3"
      v-for="(up, index) in zjlistData"
      :key="index"
    >
      <div class="zj-title">
        <span>{{ up.wjmc }}:</span>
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
</template>
<script>
import { getZjList } from "@/common/getZjList";
export default {
  components: {
    upLoad: () => import("./index"),
    captureDeviceTl: () =>
      import("@/components/captureDeviceTl/captureDeviceTl"),
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isgetList: true,
      //   zjlistData: this.zjlbData,
      zjlistData: [],
      isDisplay: true,
      captureDeviceTlShow: false,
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
  },
  created() {
    //是否拉取电子证件照
    console.log(123,this.notitle)
    this.zjlistData = this.zjlbData;
    if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
      this.isgetList = true;
    } else {
      this.isgetList = false;
    }
    this.isDisplay = this.display;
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
  },
};
</script>
<style scoped>
.zj-title {
  padding: 0 10px;
  color: #999;
}
</style>