<template>
  <!-- 人 -->
  <div class="modules-div">
    <div class="bit-title">
      <bit-title :title="title">
        <template slot="btn">
          <v-btn class="add-btn" depressed text color="primary" @click="addGrFn">
            <v-icon size="36">mdi-plus-circle</v-icon>
          </v-btn>
        </template>
      </bit-title>
    </div>
    <template v-if="grData.length==0">
      <div class="modules-content"></div>
    </template>
    <template v-if="grData.length>0">
      <div class="modules-content" v-for="(gr, index) in grData" :key="'index2_' + index">
        <v-card class="pt-6" outlined v-if="gr.qllb==config.qllb">
          <v-btn class="del-btn" v-if="gr.grlb!='出让方'&&gr.grlb!='抵押人'&&gr.grlb!='出租方'&&gr.grlb!='被限制方'" depressed text color="error" @click="delGrFn(gr)">
            <v-icon size="36">mdi-minus-circle</v-icon>
          </v-btn>
          <v-card-text class="pa-2 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled v-if="gr.grlb=='出让方'||gr.grlb=='抵押人'||gr.grlb=='出租方'||gr.grlb=='被限制方'" auto-grow label="角色" v-model="gr.grlb"></bit-input>
                <bit-select v-else auto-grow label="角色" v-model="gr.grlb" :items="grlbOpts" @change="grlbChangeFn($event,gr)" itemValue="dicKey" itemText="dicValue"></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="全称" v-model="gr.grqch"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select auto-grow label="证件名称" v-model="gr.zjlb" :items="tempSelectList.zjzl_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input required auto-grow label="联系电话" v-model="gr.lxdh"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="地址" v-model="gr.dz"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="微信号" v-model="gr.wxno"></bit-input>
              </v-col>
              <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="户籍" v-model="gr.hj"></bit-input>
              </v-col> -->
              <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select auto-grow label="民族" v-model="gr.mz" :items="tempSelectList.mz" itemValue="dickey" itemText="dicvalue"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select auto-grow label="国籍" v-model="gr.gj" :items="tempSelectList.gj_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
              </v-col>-->
              <!-- 家庭信息 -->
              <my-home :data="gr" v-if="(gr.grlb==='出让方'||gr.grlb==='受让方')&&jtinfo!==0&&isshow&&(config.llywmc?config.llywmc.indexOf('转移')!==-1:config.hdbgdnr.indexOf('转移')!==-1)"></my-home>
			  	    <!-- 承诺书 -->
      		    <my-cn :data="gr" v-if="(gr.grlb==='出让方'||gr.grlb==='受让方')&&jtinfo!==0&&isshow&&(config.llywmc?config.llywmc.indexOf('转移')!==-1:config.hdbgdnr.indexOf('转移')!==-1)"></my-cn>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
      <!-- 水电气有线电视过户 -->
      <!-- <my-gh v-if="config.type==='已登'&&config.llywmc.indexOf('存量房转移')!==-1"></my-gh> -->
      <!-- <my-gh v-if="config.type==='已登'"></my-gh> -->
      <!-- 已登合同信息 -->
      <!-- <yd-ht v-if="config.type==='已登'" :item="grData"></yd-ht> -->
      <!-- 将登合同信息 -->
      <!-- <jd-ht v-if="config.type==='将登'"></jd-ht> -->
      <!-- 收件信息 -->
      <!-- <my-express v-if="config.type==='将登'"></my-express> -->
    </template>
  </div>
</template>
<script>
import { formRules } from "@/common/validate-rules.js";
export default {
  name: "gr",
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      },
    },
    data: {
      type: Array,
      default: () => {
        return [];
      },
    },
    title: {
      type: String,
      default: "",
    },
    jtinfo:{
      type:Number,
      default:1
    },
  },
  components: {
    myHome: () => import("../../components/myhome/index"),
    myCn: () => import("../../components/modules/cn"),
    // myGh: () => import("../../components/modules/gh"),
    // ydHt: () => import("../../components/modules/ydht"),
    // jdHt: () => import("../../components/modules/jdht"),
    // myExpress: () => import("../../components/modules/express"),
  },
  data() {
    return {
      tempSelectList: JSON.parse(this.$bit.storage.getItem("tempSelectList")),
      formRules,
	  grData: [],
	  businessinfo:{},
      grlbOpts: [],
      grlbArr: [
        "出让方",
        "受让方",
        "抵押人",
        "抵押权人",
        "出租方",
        "承租方",
        "被限制方",
        "限制方",
      ],
      grConfig: {},
      isshow:true
    };
  },
  async created() {
    await this.grConfigFn();
    this.grData = this.data;
    console.log(this.config,this.grData)
    await this.getGrlbDicFn(this.config);
    //判断当前登录人
    let zjhm=JSON.parse(localStorage.getItem('_userinfo')).zjhm
    // this.grData.forEach(v=>{
    //   if(v.zjhm===zjhm){
    //     this.isshow=true
    //   }else{
    //     this.isshow=false
    //   }
    // })
  },
  watch: {
    data(nVal, oVal) {
      this.grData = nVal;
	},
  },
  methods: {
    //定义
    async grConfigFn() {
      if (this.config.hdbgdnr && this.config.type) {
        if (this.config.type == "将登") {
          if (this.config.hdbgdnr.indexOf("更物") > 0) {
          } else {
          }
        } else if (this.config.type == "已登") {
        }
      } else {
        console.error("配置出错!");
      }
    },
    //获取getGrlbDic
    async getGrlbDicFn(data) {
      data.sfyd = data.type;
      await this.$api.getGrlbDic(data).then((res) => {
				//已登权利人不可添加
				if(this.config.type=='已登'){
					this.grlbOpts = res.filter(item=>{
						if(item.dicKey!='出让方'&&item.dicKey!='抵押人'&&item.dicKey!='出租方'&&item.dicKey!='被限制方'){
							return item
						}
					});
				}else{
					this.grlbOpts = res;
				}
      });
    },
    //添加人
    async addGrFn() {
      await this.$loading.show();
      let rObj = {
        qllb: this.config.qllb,
        grlb: "",
        grqch: "",
        zjlb: "",
        zjhm: "",
        lxdh: "",
        hj: "",
        wxno: "",
        dz: "",
        mz: "",
        gj: "",
        sshy: "",
        fzjg: "",
        sfyx: "1",
      };
      this.grData.unshift(rObj);
      await this.$loading.hide();
    },
    //删除人
    async delGrFn(gr) {
      await this.$loading.show();
      gr.sfyx = "0";
      this.grData.splice(
        this.grData.findIndex((val) => val.sfyx && val.sfyx === "0"),
        1
      );
      await this.$loading.hide();
    },
    //权力改变
    async grlbChangeFn(e, gr) {
      gr.qllb = this.config.qllb;
      gr.grlb = e;
    },
  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
}
.zj-title {
  padding: 0 10px;
  color: #999;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
}
.del-btn {
  position: absolute;
  right: 5px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
</style>
