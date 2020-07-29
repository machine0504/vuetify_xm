<!-- 上传资料 -->
<template>
  <div>
    <div class="bit-title">
      <bit-title title="附件资料"></bit-title>
    </div>
    <span style="padding-left:10px;color:#1976d2" @click="getList" v-if="isgetList">拉取电子证件照</span>
    <div class="modules-content" v-for="(up, index) in zjlistData" :key="index">
      <div class="zj-title">
        <span>{{up.wjmc}}:</span>
      </div>
      <up-load
        :display="display"
        :ywbh="ywbh"
        :wjxh="up.wjxh"
        :wjmc="up.wjmc"
        :imgdata="up.uploadList"
      ></up-load>
    </div>
  </div>
</template>
<script>
import baseUrl from "@/common/baseurl.js";
import { getZjList } from "@/common/getZjList";
export default {
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isgetList: true,
      zjlistData:this.zjlbData
    };
  },
  props:{
      zjlbData:{
          type:Array
      },
      ywbh:{
          type:[String,Number]
      },
      display:{
          type:[Boolean,String],
					default:true
      }
  },
  components: {
    upLoad: () => import("./index"),
  },
  created() {
    //是否拉取电子证件照
    if (baseUrl.baseconf.client == "tls") {
      this.isgetList = true;
    } else {
      this.isgetList = false;
    }
  },
  methods: {
    //拉取电子证件照
    async getList() {
      await getZjList(this.grInfo,this.zjlistData,this.ywbh);
      await this.$http.get(`/file/getYwZjLb/upload?ywbh=${this.ywbh}`).then(res => {
        this.zjlistData=res.total
      })
    },
  },
};
</script>
<style scoped>
</style>