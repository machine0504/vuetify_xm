<!-- 上传资料 -->
<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title title="已上传附件资料"></bit-title>
    </div>
    <span style="padding-left:10px;color:#F0AD4E" @click="getList" v-if="isgetList">拉取电子证件照</span>
    <div class="modules-content" v-for="(up, index) in zjlbData" :key="index">
      <div class="zj-title">
        <span>{{up.wjmc}}:</span>
      </div>
      <up-load
        :display="isEdit!='0'"
        :ywbh="ywbh"
        :wjxh="up.wjxh"
        :wjmc="up.wjmc"
        :imgdata="up.uploadList"
      ></up-load>
    </div>
  </div>
</template>
<script>
import baseUrl from '@/common/baseurl.js';
import {getZjList} from '@/common/getZjList';
export default {
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      formRules,
      isLoad: true,
      isErr: false,
      isEdit: "0",
      ywdy: null,
      hdjdydm: "",
      ywxh: "",
      ywbh: "",
      modulesData: {},
      showData: null,
      gyqkOpts: [],
      zjlbData: [],
      isJD: false,
      isCjr: false,
      isYD: false,
      jdExist: false,
      dyExist: false,
      htwh: null,
      htyl: null,
      confirmData: null,
      isgetList: true,
    };
  },
  components:{
      upload:()=>import('./index')
  },
  created(){
      
  },
  methods:{
      
  }
};
</script>
<style scoped>
</style>