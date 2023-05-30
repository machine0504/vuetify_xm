<template>
    <v-form ref="yxsklpb_form" lazy-validation>
		<div class="bit-title"><bit-title :title="'商品房楼盘'+'(预售总套数:'+bcysts+'；预售总面积(㎡):'+bcysmj+')'"></bit-title></div>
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
									<div class="color-div" ref="colorDiv" v-if="canAppearImportBtn(1)">
									    <v-row style="white-space: nowrap;color:#313131;margin-left:3px;margin-right:3px;margin-top:10px;" cols="12" align="center" justify="center">
									      <v-row align="center" justify="center" cols="4">
									        <div class='a-upload'>
									          <v-btn style="height:0px;color:#888;" @click.stop="exportExcel(item.zxh)"><span style="font-size: medium;margin-left: -15px;">
									              导出拟售单价表</span></v-btn>
									        </div>
									      </v-row>
									      <v-row align="center" justify="center" cols="4" v-if="beihaiIsappear">
									        <div class='a-upload'>
									          <label for='shuju'></label>
									          <input type="file" id="shuju" @change="uploadFile1($event,data)" accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" />拟售单价表单上传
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
	</v-form>
</template>

<script>
import Vue from 'vue';
import { formRules,NOEmpty } from '@/common/validate-rules.js';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
export default {
  name:"yxsklpb",
  components: { lpb },
  props: {
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		}
	},
    data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			//楼盘表
			spf_dialogFWXX: false,
			spf_itemsFWXX:{
			  ywxl:"",
			},
			kfqyqch:null,
			nsdj:null,//拟售单价
			spf_zxhItems: [],
			bcysts:0,
			bcysmj:0,
			spfzhlist: [],
			allspfzhlist: [],
			spf_carouselModel: 0,
			danyuanIndex:[],
			danYuanHao:0,
			allChoose:[],
			hasChoose:true, 
			beihaiIsappear:true,
			choosedArr:[
				{
					hlist:[]
				}
			],
			choosedArrIndex:0,
			tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 2, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			allzhlistData:[],
			isBeiHai: window.baseConfig.versionType.indexOf("北海") != -1
		};
	}, 
	async created() {
		this.kfqyqch = this.data.jd_gr[0].dwqch;
        this.initLpbDataFn();
		console.log('组件获取的数据:',this.data)
	},
	methods: {
		reset() {
			this.$refs.yxsklpb_form.reset();
		},
		validate() {
			return this.$refs.yxsklpb_form.validate();
		},
		roundFun(value, n){
			return Math.round(value*Math.pow(10,n))/Math.pow(10,n)
		},
		//获取列表数据
		async initLpbDataFn(){
			await this.$http.post('/resource/house/query', {ywbh:this.data.ywbh}).then(async res=>{
				console.log('获取楼盘详细数据:',res)
				if(res.zhList){
					this.allzhlistData = res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
					if(this.allzhlistData.length >0){
						for(let l = 0; this.allzhlistData.length > l; l++){
							for(let i = 0; this.data.jd_f.zhlist.length > i; i++){
								if(this.data.jd_f.zhlist[i].zxh==this.allzhlistData[l].zxh){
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
						//a = this.$bit.housesGroupFn(this.spfzhlist[i].hList).dy;
						console.log('aaa222',a)
						//this.spfzhlist[i].hlist = a
						this.zxhItems=this.spfzhlist;
						console.log('this.allspfzhlist[i].hList',this.spfzhlist[i].hList)
						for(let l = 0; this.spfzhlist[i].hList.length > l; l++){
							for(let c = 0; this.data.jd_f.zhlist.length > c; c++){
								if(this.spfzhlist[i].zxh==this.data.jd_f.zhlist[c].zxh){
									for(let e = 0; this.data.jd_f.zhlist[c].hlist.length > e; e++){
										if(this.spfzhlist[i].hList[l].hxh==this.data.jd_f.zhlist[c].hlist[e].hxh){
											this.spfzhlist[i].hList[l].sfyx = '1';
											this.spfzhlist[i].hList[l].nsdj = this.data.jd_f.zhlist[c].hlist[e].nsdj;
											this.spfzhlist[i].hList[l].nszj = this.data.jd_f.zhlist[c].hlist[e].nszj;
											this.bcysts++;
											this.bcysmj += this.spfzhlist[i].hList[l].jzmj;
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
		canEdit() {
			if(this.ywdy.hdmc=='申请'&&this.ywdy.hdwzh=='首活动'){
				return true;
			}else{
				return false;
			}
		},
		exportExcel(zxh) {
		  console.log('zxh', zxh)
		  this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1203_ywbh:${this.ywbh}_zxh:${zxh}`
		  console.log('allurl', this.allurl)
		  this.systemJudge();
		},
		uploadFile1(e, listData) {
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
				let uploadUrl="/saveHuNsdjByBatchImport";
				if(window.baseConfig.versionType.indexOf('北海') != -1){
					uploadUrl="/saveBHHuNsdjByBatchImport";
				}
		        await that.$http
		          .post(uploadUrl, {
		            ywbh: that.ywbh,
		            fileName: v.name,
		            fileData: that.valueUrl.split(",")[1]
		          }).then((res) => {
		            console.log("res", res);
		            console.log("this.listData", listData);
					let zlist = listData.jd_f.zhlist
					console.log('zlist',zlist);
					if(window.baseConfig.versionType.indexOf('北海') != -1){
						that.uploadFile2(that.valueUrl.split(",")[1],v.name,that.ywbh,fileType);
					}else{
						if (res.hList) {
						  for (let i = 0; zlist.length > i; i++) {
						    for (let j = 0; zlist[i].hlist.length > j; j++) {
						        for (let f = 0; res.hList.length > f; f++) {
									if (zlist[i].hlist[j].hdjdydm == res.hList[f].hdjdydm) {
										  console.log("===5=====", 5);
										  zlist[i].hlist[j].nsdj = res.hList[f].nsdj;
										  zlist[i].hlist[j].zxsp = res.hList[f].zxsp;
										  zlist[i].hlist[j].zxdj = res.hList[f].zxdj;
										  zlist[i].hlist[j].mpjj = res.hList[f].mpbfnsdj;
									} 
						        }
						    }
						  }
						}
					}
					that.$message.success('导入成功!');
					e.target.value = "";
					//location.reload();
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
			  this.$emit('wjxhList',res)
		    });
		},
		//是否显示导入导出按钮
		canAppearImportBtn(value) {
			///拟售单价
			if(value==1){
				if (window.baseConfig.versionType.indexOf("北海") != -1 && (this.ywdy.hddy.llywmc === '价格备案新建' || this.ywdy.hddy.llywmc === '价格备案变更') && this.ywdy.hddy.hdwzh === '首活动' && this.ywdy.hddy.xtmc == '一体化' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
				  return true;
				  this.beihaiIsappear = false;
				} else if (window.baseConfig.versionType.indexOf("北海") != -1 && (this.ywdy.hddy.llywmc === '价格备案新建' || this.ywdy.hddy.llywmc === '价格备案变更')  && this.ywdy.hddy.hdwzh != '首活动' && this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb == '住建/房管' && this.ywdy.ywdy.llywmc.indexOf("注销") == -1) {
				  return true;
				  this.beihaiIsappear = true;
				} else {
				  this.beihaiIsappear = false;
				  return false;
				}
			}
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
	}
}
</script>

<style lang="scss" scoped>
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