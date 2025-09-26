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
				
				<v-col v-if="isBeiHai && !isHepu"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				  <bit-select required :rules="formRules.NOEmpty" :disabled="ywdy.hddy.hdwzh != '首活动'" 
				   label="业务细类名称" v-model="saveInfo.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh">
				  </bit-select>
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
				<v-col v-if="ywdy.hddy.sjywmc.indexOf('注销') >= 0" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
				  <bit-input
				    required
				    :disabled="ywdy.hddy.hdwzh != '首活动'"
				    auto-grow
				    label="注销原因"
				    v-model="saveInfo.hd.zxyy"
				    :rules="formRules.NOEmpty"
				  >
				  </bit-input>
				</v-col>
              </v-row>
            </v-card-text>
          </v-card>
		  <!-- <div v-if="ywxh == 820445 && ywdy.hddy.sjywmc.indexOf('新建') < 0" class='info-box-item'>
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
		   </div> -->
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
		  <!-- <ysxklpb :ywbh="ywbht" :ywdy="ywdy" :data="saveInfo" :zhlist="zhlist" ></ysxklpb> -->
        <div class="bit-title"><bit-title :title="'商品房楼盘'+'(总套数:'+bcysts+'；总面积(㎡):'+bcysmj+')'"></bit-title></div>
        <div class="modules-div" v-for="(item,i) in spfzhlist" :key="i">
        	<v-card flat>
        		<v-card outlined>
        			<v-card-text class="pa-2 pb-3 pt-1">
        				<v-row class="pa-0 ma-0">
        					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="item.lh" auto-grow clearable></bit-input></v-col>
        					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="item.zl" auto-grow clearable></bit-input></v-col>
        				</v-row>
        			</v-card-text>
        			<div class="modules-content" style="margin-top: 1px;">
        				<v-row class="pa-0 ma-0">
        					<v-expansion-panels popout >
        						<v-expansion-panel  style="max-width: calc(100% - 5px);margin-top: 10px;">
        						<v-expansion-panel-header style="margin-left: -24px;" >
        							<template v-slot:default="{ open }">
        							    <v-row no-gutters>
        									<div class="bit-title"><bit-title :title="'楼盘表(一房一价):'+item.zl"></bit-title></div>
        									<v-col v-if="open" dense float class="float-right">
        									</v-col>
        							    </v-row>
        							</template>
        						</v-expansion-panel-header>
        						<v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
        							<div class="color-div" ref="colorDiv" >
        							    <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
        							      <v-row align="center" justify="center" cols="4">
        							        <div class='a-upload'>
        							          <v-btn style="height:0px;color:#888;" @click.stop="exportExcel(item.zxh)"><span style="font-size: medium;margin-left: -15px;">
        							              导出拟售单价表</span></v-btn>
        							        </div>
        							      </v-row>
        							      <v-row align="center" justify="center" cols="4" v-if="canAppearImportBtn(1)">
        							        <div class='a-upload'>
        							          <label for='shuju'></label>
        							          <input type="file" id="shuju" @change="uploadFile1($event,item.zxh,item.zhdjdydm)" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />拟售单价表单上传
        							        </div>
        							      </v-row>
        							    </v-row>
        							</div>
        							<v-card outlined style="margin-top: 10px;">
        								<v-card-text class="pa-1 pb-3 pt-1">
        									<v-row class="pa-0 ma-0">
        										<lpb :multipleChoice="false" :zl="item.zl" :data="$bit.housesGroupFn(item.hList)" :hddy="ywdy.hddy" ref="lpb" ></lpb>
        									</v-row>
        								</v-card-text>
        							</v-card>
        						</v-expansion-panel-content>
        						</v-expansion-panel>
        					</v-expansion-panels>
        				</v-row>
        			</div>
        		</v-card>
        	</v-card>
        </div>
      </div>
      
      <div class="content" v-if="tab == 3">
		  <div v-if="ywdy.hddy.sjywmc.indexOf('新建') < 0">
			  <div class="info-box-item"  v-for="(scwj, index) in wjxh" :key="index + 'scwj'" >
					<div class="info-title"><span></span>一房一价数据({{ scwj.sfbz }})</div>
					<div class="info-file">
					  <div class="upload-file">
						<img src="../../assets/excel.jpg" alt @click="exportExclefILE(scwj.wjxh)" />
						<div class="file-title">{{ scwj.wjmc }}</div>
					  </div>
					</div>
			  </div>
		  </div>
          <up-load :ywbh="ywbht" :zjlbData="zjlbData" :uploadAble="ywdy.hddy.hdwzh == '首活动' || ywdy.hddy.hdmc == '受理（初审）'"></up-load>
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
import lpb from "@/components/modules/lpb.vue";
import upLoad from "@/components/uploads/zjdata";
import {http_no_response} from '@/common/http';
export default {
  name: "detail_ysjgba",
  components: {
    lpb,
    upLoad,
	//ysxklpb
  },
  data() {
    return {
      formRules,
      tab: "开发企业",
      ywbh: "",
	  grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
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
      //保存信息
      saveInfo: {},
      isBeiHai: window.baseConfig.versionType.indexOf("北海") != -1,
	  isHepu: window.baseConfig.versionType.indexOf("合浦") != -1,
      ywxh: "",
      zjlbData: [],
      zxqh: [],
      isLoad:true,
      fileFirstName:'',
      fileid:'',
      //楼盘表
	  bcysts:0,
	  bcysmj:0,
	  spfzhlist: [],
	  allspfzhlist: [],
	  allzhlistData:[],
    };
  },
  async mounted() {
	this.$loading.show()
    this.ywbht = this.$route.query.ywbh;
    this.ywxh = this.$route.query.ywxh;
    //获取业务定义
    this.ywdy = await this.$api.getYwdy({ ywmcxh: this.ywxh });
    await this.getDetailDataFn();
	await this.initExcel(this.ywbht);
	await this.getfujian();
  },
  methods: {
	  //是否显示导入导出按钮
	  canAppearImportBtn(value) {
	  	///拟售单价
	  	if(value==1){
	  		if ( (this.isHepu || this.isBeiHai) && this.ywdy.hddy.llywmc.indexOf("价格备案") != -1  && this.ywdy.hddy.hdwzh === '首活动' && this.ywdy.hddy.xtmc == '一体化' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
	  		  return true;
	  		} else if ( (this.isHepu || this.isBeiHai) && this.ywdy.hddy.llywmc.indexOf("价格备案") != -1  && this.ywdy.hddy.hdwzh != '首活动' && this.saveInfo.hd.zt==0 && this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '住建/房管' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
	  		  return true;
	  		} else {
	  		  return false;
	  		}
	  	}
	  },
    //新增一个excel文件上传功能
	async uploadFile1(e,zxh,zhdjdydm) {
	  let file = Array.from(e.target.files);
	  file.forEach((v) => {
	    if (v.type.split("/")[1].indexOf('sheet') != -1 || v.type.split("/")[1].indexOf('excel') != -1) {
		  this.$loading.show()
		  let fileType =''
		  if(file.type=='application/vnd.ms-excel'){
		      fileType='xls'
		  }else{
		      fileType='xlsx'
		  }
		  let mbid='1203'
		  if((this.isHepu || this.isBeiHai) && window.baseConfig.lb.indexOf('测试')!=-1 && this.ywdy.hddy.llywmc.indexOf("价格备案变更") != -1){//走变更导出模板
		  		  mbid='1204';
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
	            fileData: that.valueUrl.split(",")[1],
				zxh:zxh,
				zhdjdydm:zhdjdydm,
				istemplate:"template",
				mbid:mbid
	          }).then((res) => {
				  console.log("res", res);
				  that.uploadFile2(that.valueUrl.split(",")[1],v.name,that.ywbht,fileType,res.zxh,res.lh);
				  that.$message.success('导入成功!');
				  e.target.value = "";
				  //that.$loading.hide();
				  that.getDetailDataFn();
				  that.tab = 2;
	          });
	      };
	    } else {
	      this.$message.error("上传格式不正确.014MDX");
	    }
	  });
	},
	uploadFile2(excelDate,fileName,ywbh,fileType,z_xh,z_lh) {
		 this.$http.post('/file/excelUpload',{
			 excelDate:excelDate,
			 fileName:fileName,
			 suffix:fileType,
			 ywbh:ywbh,
			 wjlb:z_xh,
			 sfbz:z_lh 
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
	exportExcel(zxh) {
	  console.log('zxh', zxh)
	  let mbid='1203';
	  if((this.isHepu || this.isBeiHai) && window.baseConfig.lb.indexOf('测试')!=-1){
		  if(this.ywdy.hddy.llywmc.indexOf("价格备案变更") != -1){
			 if(this.ywdy.hddy.hdwzh != '首活动' && this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '住建/房管'){
			 	mbid='1206';	  
			 }else{
			 	mbid='1204';		  
			 } 
		  }else{
			  if(this.ywdy.hddy.hdwzh != '首活动' && this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '住建/房管'){
			  	mbid='1205';	  
			  }else{
			  	mbid='1203';		  
			  } 
		  }
	  }
	  this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=${mbid}_ywbh:${this.ywbht}_zxh:${zxh}`;
	  console.log('allurl', this.allurl)
	  this.systemJudge();
	},
    getfujian() {
      return new Promise((reslove, rej) => {
        this.$api
          .getZjList({ ywbh: this.ywbht })
          .then(async (res) => {
            this.zjlbData = res.total;
            reslove();
          });
      });
    },
	roundFun(value, n){
		return Math.round(value*Math.pow(10,n))/Math.pow(10,n)
	},
	//获取列表数据
	async initLpbDataFn(){
		this.spfzhlist = [];
		this.allspfzhlist = [];
		this.allzhlistData = [];
		this.bcysts = 0;
		this.bcysmj = 0;
		await this.$http.post('/resource/house/query', {ywbh:this.ywbht}).then(async res=>{
			console.log('获取楼盘详细数据:',res)
			if(res.zhList){
				this.allzhlistData = res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				if(this.allzhlistData.length >0){
					for(let l = 0; this.allzhlistData.length > l; l++){
						for(let i = 0; this.saveInfo.jd_f.zhlist.length > i; i++){
							if(this.saveInfo.jd_f.zhlist[i].zxh==this.allzhlistData[l].zxh){
								this.allspfzhlist.push(this.allzhlistData[l]);
							}
						}
					}
				}
				console.log('全楼盘表房屋',this.allspfzhlist)
				this.spfzhlist = this.allspfzhlist;
				console.log('全楼盘表房屋3333',this.spfzhlist)
				var a;
				for(let i = 0; this.spfzhlist.length > i; i++){
					console.log('aaa222',a)
					this.zxhItems=this.spfzhlist;
					console.log('this.allspfzhlist[i].hList',this.spfzhlist[i].hList)
					for(let l = 0; this.spfzhlist[i].hList.length > l; l++){
						for(let c = 0; this.saveInfo.jd_f.zhlist.length > c; c++){
							if(this.spfzhlist[i].zxh==this.saveInfo.jd_f.zhlist[c].zxh){
								for(let e = 0; this.saveInfo.jd_f.zhlist[c].hlist.length > e; e++){
									if(this.spfzhlist[i].hList[l].hxh==this.saveInfo.jd_f.zhlist[c].hlist[e].hxh){
										this.spfzhlist[i].hList[l].sfyx = '1';
										this.bcysts++;
										this.bcysmj += this.spfzhlist[i].hList[l].jzmj;
										//拟售单价以及总价等显示处理
										if(this.ywdy.hddy.llywmc.indexOf("现售") == -1 && (this.saveInfo.hd.hdmc=='申请' || this.saveInfo.hd.hdmc=='受理（初审）' || this.saveInfo.hd.hdmc=='审核' || (this.saveInfo.hd.hdmc=='办结' && this.saveInfo.hd.zt==0 ))){
											console.log('未办结状态00000')
											this.saveInfo.jd_ql.syq.forEach((syq) => {
												if(syq.fwdm == this.saveInfo.jd_f.zhlist[c].hlist[e].hxh){
													this.spfzhlist[i].hList[l].nsdj=syq.cjjg;
													this.spfzhlist[i].hList[l].zxsp=syq.sm;
													this.spfzhlist[i].hList[l].nszj=this.roundFun(syq.cjjg*this.saveInfo.jd_f.zhlist[c].hlist[e].jzmj,2);
												}
											});
										}else if(this.ywdy.hddy.llywmc.indexOf("现售") != -1 && (this.saveInfo.hd.hdmc=='申请' || this.saveInfo.hd.hdmc=='受理（初审）' || this.saveInfo.hd.hdmc=='审核' || (this.saveInfo.hd.hdmc=='办结' && this.saveInfo.hd.zt==0 )) ){
											if(this.saveInfo.jd_f.zhlist[c].hlist[e].nsdj == null){
												console.log('现售未办结拟售单价为空')
												this.saveInfo.jd_ql.syq.forEach((syq) => {
													if(syq.fwdm == this.saveInfo.jd_f.zhlist[c].hlist[e].hxh){
														this.spfzhlist[i].hList[l].nsdj=syq.cjjg;
														this.spfzhlist[i].hList[l].zxsp=syq.sm;
														this.spfzhlist[i].hList[l].nszj=this.roundFun(syq.cjjg*this.saveInfo.jd_f.zhlist[c].hlist[e].jzmj,2);
													}
												});
											}else{
												this.saveInfo.jd_ql.syq.forEach((syq) => {
													if(syq.fwdm == this.saveInfo.jd_f.zhlist[c].hlist[e].hxh){
														//现售备案如果当前业务价格为空取原价格，如果不为空取当前业务价格显示
														if(syq.cjjg==null){
															console.log('现售未办结，如果当前业务价格为空取原价格')
															this.spfzhlist[i].hList[l].nsdj = this.saveInfo.jd_f.zhlist[c].hlist[e].nsdj;
															this.spfzhlist[i].hList[l].nszj = this.saveInfo.jd_f.zhlist[c].hlist[e].nszj;
															this.spfzhlist[i].hList[l].zxsp = this.saveInfo.jd_f.zhlist[c].hlist[e].zxsp;
														}else{
															console.log('现售未办结，如果不为空取当前业务价格显示')
															this.spfzhlist[i].hList[l].nsdj=syq.cjjg;
															this.spfzhlist[i].hList[l].zxsp=syq.sm;
															this.spfzhlist[i].hList[l].nszj=this.roundFun(syq.cjjg*this.saveInfo.jd_f.zhlist[c].hlist[e].jzmj,2);	
														}
														
													}
												});
											}
										}else{
											console.log('已办结状态0000')
											this.spfzhlist[i].hList[l].nsdj = this.saveInfo.jd_f.zhlist[c].hlist[e].nsdj;
											this.spfzhlist[i].hList[l].nszj = this.saveInfo.jd_f.zhlist[c].hlist[e].nszj;
											this.spfzhlist[i].hList[l].zxsp = this.saveInfo.jd_f.zhlist[c].hlist[e].zxsp;
										}
									}	
								}
							}	
						}
					}
				}
				this.bcysmj = this.roundFun(this.bcysmj, 2);
				console.log('this.spfzhlist=============',this.spfzhlist)
				await this.$loading.hide();
			}
		})
	},
    //将数据提交
    async submitNem() {
	  let zlbzBoolean = await this.validateZlxx();
	  if(zlbzBoolean){
		  if (this.$refs.submitform.validate()) {
				 this.$loading.show();
				 await this.$http.post('/v2/business/saveHdInfo',{ywbh:this.ywbht,hd:{...this.saveInfo.hd}});
				 this.$loading.show();
				 this.$api.submitData({
					 ywbh: this.$route.query.ywbh,
					 yijian: "同意",
					 ywxh: this.ywxh,
				   }).then((res) => {
					 this.$message.success("提交成功");
					 this.$router.push({ path: "/index" });
				   });
		  } else {
		    this.tab = 0;
		    this.$message.error("必填信息未填写，或格式错误");
		  }
	  }else{
		 for(let c = 0; this.saveInfo.jd_f.zhlist.length > c; c++){
			  for(let e = 0; this.saveInfo.jd_f.zhlist[c].hlist.length > e; e++){
				  this.saveInfo.jd_ql.syq.forEach((syq) => {
					if(syq.fwdm == this.saveInfo.jd_f.zhlist[c].hlist[e].hxh){
						if(syq.cjjg == null || syq.cjjg==''){
							this.$message.error(this.saveInfo.jd_f.zhlist[c].hlist[e].zl+"拟售价格未维护，请先维护再提交！");
						}
					}
				  });
			  }
		 } 
	  }
    },
	//提交校验价格
	async validateZlxx() {
		let  Zlvalidate = true;
		if(this.ywdy.ywdy.llywmc.indexOf("注销") == -1){
			for(let c = 0; this.saveInfo.jd_f.zhlist.length > c; c++){
				  for(let e = 0; this.saveInfo.jd_f.zhlist[c].hlist.length > e; e++){
					  this.saveInfo.jd_ql.syq.forEach((syq) => {
						if(syq.fwdm == this.saveInfo.jd_f.zhlist[c].hlist[e].hxh){
							if(syq.cjjg == null || syq.cjjg==''){
								Zlvalidate = false;
							}
						}
					  });
				  }
			}
		}
		return  Zlvalidate;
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
        this.hdxh = res.ywxh;
		this.initLpbDataFn();
        this.isLoad = false
        this.$loading.hide();
      });
    },
	systemJudge() {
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
	    if (isAndroid) {
	      //这个是安卓操作系统
	      window.location.href = this.allurl;
	    }
	    if (isIOS) {
	      //这个是ios操作系统
	      this.dialog_xiazai = true;//使用复制链接的方法
	    }
	  } else {
	    //pc端------------
	    window.open(this.allurl);
	  }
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
//楼盘表的-----
.a-upload {
    width: 150px;
    padding: 4px 10px;
    height: 30px;
    line-height: 20px;
    position: relative;
    cursor: pointer;
    color: #888;
    background: rgb(241, 242, 243);
    border: 1px solid #ddd;
    border-radius: 4px;
    overflow: hidden;
    display: inline-block;
    text-align: center;
    *display: inline;
    *zoom: 1;
  }

  .a-upload input {
    position: absolute;
    font-size: 100px;
    right: 0;
    top: 0;
    opacity: 0;
    filter: alpha(opacity=0);
    cursor: pointer;
  }

  .a-upload:hover {
    color: #444;
    background: #eee;
    border-color: #ccc;
    text-decoration: none;
  }
		.stepper1{
			.error--text{
				color: rgb(85, 85, 85)!important;
			}
		}
		.stepperA{
			.v-carousel__item{
				height: auto!important;
				min-height:80px;
				// max-height:calc(100% - 100px); 
				max-height: calc(100vh - 100px); 
				// max-height: 400x;
			}
		}
		
		.ps__rail-x {
		  display: block;
		  z-index: 99; /*大于fixed table 的z-index*/
		}
		.aaa{
		  color:#3b8347;
		  border: solid 1px #d1d4d6;
		  text-align: center;
		  background-color: #f56839;
		  overflow-x: hidden;
		}
		.chaoChu{
		  white-space: nowrap;
		  overflow-x: scroll;
		}
		.chaoChu_col{
		  display:inline-block;
		  width: 100px;
		  margin-right: 10px;
		  margin-top: 12px;
		}
		
		.neibu_col{
		  position: relative;
		  top: 0;
		  height:100%;
		  overflow-x: scroll;
		  white-space: nowrap;
		  padding: 0;
		}
		.classCard{
		  /* background-color: #007ae1!important;
		  color: #000; */
		  width: 100px;
		  height: 30px;
		}
		.classCardWu{
		  width: 100px;
		  height: 26px;
		  background-color: #EAE9E8!important;
		  border: dashed 1px #ABF1CA;
		}
		.classCardWu2{
		  width: 100px;
		  height: 26px;
		}
		.spanZi{
		  position: absolute;
		  top:10%;
		  bottom: 0%;
		  left: 0;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		.col {
		    padding: 13.5px;
		}
		.spanZi_jg{
		  position: absolute;
		  bottom: 10%;
		  left: 5%;
		  right: 0%;
		  z-index: 4;
		  font-weight: bold;
		  color: #313131;
		}
		
		.spanIcon{
		  position: absolute;
		  left: 0%;
		  z-index: 5
		}
		#bbb{
		  padding: 0;
		//   margin-top: 15.9px;
		  margin-left: 10px;
		  /*  */
		  height: 50px;
		}
		.checkBox{
		  display: inline;
		}
		//楼盘表的-----
</style>