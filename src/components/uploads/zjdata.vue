<!-- 上传资料 -->
<template>
  <div>
    <div class="bit-title">
      <bit-title title="附件资料">
				<template slot="btn">
					<v-btn class="add-btn" depressed text color="primary" @click="getList" v-if="isgetList">
						<span style="font-size: 16px;">拉取电子证照</span>
					</v-btn>
				</template>
			</bit-title>
    </div>
    <div class="modules-content pt-3" v-for="(up, index) in zjlistData" :key="index">
      <div class="zj-title">
        <span>{{up.wjmc}}:</span>
      </div>
      <up-load
        :uploadUnable="uploadUnable"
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
      zjlistData:this.zjlbData,
			isDisplay:true
    };
  },
  props:{
      zjlbData:{
          type:Array
      },
      ywbh:{
          type:[String,Number]
      },
      uploadUnable:{
          type:[Boolean,String]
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
		this.isDisplay = this.display;
		console.log(1654321,this.display==false)
  },
	watch:{
		display(nVal,oVal){
			console.log(123456,nVal)
			this.isDisplay = nVal;
		}
	},
  methods: {
    //拉取电子证件照
    async getList() {
      await getZjList(this.grInfo,this.zjlistData,this.ywbh);
      await this.$api.getZjList({ywbh:this.ywbh}).then(res => {
        this.zjlistData=res.total
      })
    },
  },
};
</script>
<style scoped>
	.zj-title{
		padding: 0 10px;
		color: #999;
	}
</style>