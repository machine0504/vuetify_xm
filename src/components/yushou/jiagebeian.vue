<template>
<div>
<v-form ref="form" lazy-validation>
	<template v-if="data.jd_f.zhlist.length > 0">
						<div class="modules-div">
							<v-card flat>
							<div class="bit-title"><bit-title title="业务"></bit-title></div>
								<v-card outlined>
									<v-card-text class="pa-2 pb-3 pt-1">
										<v-row class="pa-0 ma-0">
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
											<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
												<bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
											</v-col>
										</v-row>
									</v-card-text>
								</v-card>
							</v-card>
						</div>
						
                        <!-- <div class='modules-div'>
                            <div class="bit-title"><bit-title title="价格"></bit-title></div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
									    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地成本" suffix="元/平米" disabled v-model="jiage.tdcb"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建安成本" suffix="元/平米" disabled v-model="jiage.jacb"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="运营成本" suffix="元/平米" disabled v-model="jiage.yycb"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="应缴税费" suffix="元/平米" disabled v-model="jiage.yjsf"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装修费用" suffix="元/平米" disabled v-model="jiage.zxfy"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他费用" suffix="元/平米" disabled v-model="jiage.qtfy"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开盘均价" suffix="元/平米" disabled v-model="kpjj"  auto-grow clearable></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div> -->

						<div class='modules-div'>
                            <div class="bit-title"><bit-title title="幢-价格"></bit-title></div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0" v-for="(item,i) in data.jd_f.zhlist" :key="'item'+i">
										<!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="申报建面单价(元/平米)"    auto-grow clearable></bit-input></v-col> -->
									    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号"  disabled v-model="item.lh"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅面积" suffix="㎡" disabled v-model="item.zzmj"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4">
											<bit-input v-if="isPassZxh[item.zxh]" label="可销售住宅建筑面积" suffix="㎡" disabled v-model="item.bcxszzmj"  auto-grow clearable></bit-input>
											<bit-input v-else label="可销售住宅建筑面积" suffix="㎡" disabled v-model="item.zh1bhjl.bcxszzmj"  auto-grow clearable></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4">
											<bit-input v-if="isPassZxh[item.zxh]" label="住宅建面均价" suffix="元" disabled v-model="item.pzzzjj	"  auto-grow clearable></bit-input>
											<bit-input v-else label="住宅建面均价" suffix="元" disabled v-model="item.zh1bhjl.pzzzjj	"  auto-grow clearable></bit-input>
										</v-col>
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')>=0" cols="12" sm="12" md="6" lg="4"><bit-select label="住宅价格最大折扣" v-model='item.zzjgzkyhqk' :items="youhui" item-text="text" item-value="value" :disabled="!canEdit"  clearable></bit-select></v-col>
										
										
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')<0" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅面积" suffix="㎡" disabled   auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')<0" cols="12" sm="12" md="6" lg="4"><bit-input label="可销售住宅建筑面积" suffix="㎡" disabled  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')<0" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅建面均价" suffix="元" disabled   auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" v-if="item.jzwjbyt.indexOf('住宅')<0" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅价格最大折扣" disabled :items="youhui" item-text="text" item-value="value"  clearable></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div>

					
						<!-- <div class='modules-div' >
                            <div class="bit-title"><bit-title title="同业态信息-政府填写"></bit-title></div>
							<v-card outlined>
								<v-card-text class="pa-2 pb-3 pt-1">
									<v-row class="pa-0 ma-0">
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否为首次申报价格会商" v-model='data.hd.sjly' :items="shifoujiage" item-text="text" item-value="value" disabled  clearable></bit-select></v-col>
										<v-col v-if="data.hd.sjly=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期备案建面单价" suffix="元/平米" disabled v-model="jiage.sqbajmdj"  auto-grow clearable></bit-input></v-col>
										<v-col v-if="data.hd.sjly=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期网签建面单价" suffix="元/平米" disabled v-model="jiage.sqwqjmdj"  auto-grow clearable></bit-input></v-col>
										<v-col v-if="data.hd.sjly=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="上期定价时间" disabled v-model="jiage.sqdjsj"  :today="false"  auto-grow clearable></bit-date></v-col>
										<v-col v-if="data.hd.sjly=='0'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="上期已批预售面积" suffix="㎡" disabled v-model="jiage.ypysmj"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="同物业形态片区最高价" suffix="元/平米" disabled v-model="jiage.twyxtpqzgj"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="同物业形态片区最高价的项目名称" disabled v-model="jiage.twyxtpqzgjxmmc"  auto-grow clearable></bit-input></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="同物业形态片区最高价的定价时间" disabled v-model="jiage.twyxtpqzgjdjsj" TWYXTPQZGJDJSJ :today="false"  ></bit-date></v-col>
										<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="开工、竣工是否违约情况" v-model='jiage.kgjgwyqk' disabled ></bit-input></v-col>
									</v-row>
								</v-card-text>
							</v-card>
						</div> -->
	</template>	
</v-form>
   
</div>
</template>

<script>
import Vue from 'vue'
import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';

export default {
  
  name:"jiagebeian",
  props: {
        canEdit:{
            type:Boolean,
            default:()=>{
                return false
            }
        },
        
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
		},
		isPassZxh:{
			type:Object,
			default:()=>{
				return {}
			}
		},
      
	},
    mounted(){
     
		for(let i in this.jiage){
			this.jiage[i] = this.data.jd_f.zhlist[0][i]
		}
			this.kpjj = this.jiage.qtfy + this.jiage.zxfy + this.jiage.yjsf  + this.jiage.yycb   + this.jiage.jacb + this.jiage.tdcb 

    },
    data() {
		return {
		   formRules,
		   nameExit,
		   grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
           sfsxjgba:'是',
            qqwygl:'是',
            validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
            dialogm1: '',
            choosedArr:[
				{
					hlist:[]
				}
			],
			choosedArrIndex:0,
            allurl:"",

            carouselModel: 0,
		
			danYuanHao:0,
            hasChoose:true, 
            dialogFWXX: false,

            dialog: false,
            nsdj:null,
			mpjj:null,

            itemsFWXX:{
			  ywxl:"",
			},
         
            
            valid_piliang: true,

            zxsp:null,
            zhuanglist:[],
            danyuanIndex:[],
			allChoose:[],
            
			shifoujiage:[{text:'是',value:'0'},
			        {text:'否',value:'1'},
					{text:'无',value:'无'}],
					
			youhui:[{text:'无',value:'无'},
					{text:'九折',value:'0.90'},
			        {text:'九一折',value:'0.91'},
					{text:'九二折',value:'0.92'},
					{text:'九三折',value:'0.93'},
					{text:'九四折',value:'0.94'},
				    {text:'九五折',value:'0.95'},
			        {text:'九六折',value:'0.96'},
					{text:'九七折',value:'0.97'},
					{text:'九八折',value:'0.98'},
					{text:'九九折',value:'0.99'},
					],

			jiage:{
				//sqbajmdj tdcb jacb yycb yjsf zxfy qtfy sqbajmdj sqwqjmdj sqdjsj twyxtpqzgj twyxtpqzgjxmmc twyxtpqzgjdjsj ypysmj kgjgwyqk
                
				tdcb:'',
				jacb:'',
				yycb:'',
				yjsf:'',
				zxfy:'',
				qtfy:'',
				sqbajmdj:'',
				sqwqjmdj:'',
				sqdjsj:'',
				twyxtpqzgj:'',
				twyxtpqzgjxmmc:'',
				twyxtpqzgjdjsj:'',
				ypysmj:'',
				kgjgwyqk:'',
				
			},
			kpjj:'',
		};
	},  
    methods:{
        savezhuang(){
        
			//因为每一幢的数据相同 
			this.data.jd_f.zhlist.forEach(item=>{
				for(let key in this.jiage){
					console.log(key)
					item[key] = this.jiage[key]
				}
			})
        },
        openQuick(i){
			if(this.choosedArr[0].hlist.length != 0){
				this.dialog = !this.dialog;
				this.zh1Ix = i;
			} else {
				this.$message.error("请选择房屋!");
			}
		},
        removeChoosed(){
			for(let i = 0; this.zhuanglist.length > i; i++){
				for(let l = 0; this.zhuanglist[i].hlist.length > l; l++){
					for(let j = 0; this.zhuanglist[i].hlist[l].c.length > j; j++){
						for(let k = 0; this.zhuanglist[i].hlist[l].c[j].h.length > k; k++){
							Vue.set(this.zhuanglist[i].hlist[l].c[j].h[k],"chooseFang",false);
							// Vue.set(this.zhuanglist[i].hlist[l].c[j].h[k],"choose",false);
						}
					}
				}
			}
		},
        exportExcel(zxh){
			console.log('zxh',zxh)
			
			this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1203_ywbh:${this.ywbh}_zxh:${zxh}`
			console.log('allurl',this.allurl)
			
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
				if(isAndroid){
					//这个是安卓操作系统
					window.location.href = this.allurl;
				}
				if(isIOS){
				  //这个是ios操作系统
				  this.dialog_xiazai = true;//使用复制链接的方法
				}
			}else {
				//pc端------------
				window.open(this.allurl);
			}
		},

        async uploadFile1(e){
			
			let file = Array.from(e.target.files);
			file.forEach( (v) => {
				if (v.type.split("/")[1].indexOf('sheet')!=-1||v.type.split("/")[1].indexOf('excel')!=-1) {
			      let reader = new FileReader();
			      reader.readAsDataURL(v);
			      const that = this;
			      reader.onload = async function () {
			        that.valueUrl = this.result;
			        await that.$http
			          .post("/saveHuNsdjByBatchImport", {
			            ywbh: that.ywbh,
			            fileName: v.name,
			            fileData: that.valueUrl.split(",")[1]
			          }).then((res) => {
						 
						  let zlist = that.zhuanglist
						  if(res.hList){
							 for(let i = 0; zlist.length > i; i++){
								for(let j = 0; zlist[i].hlist.length > j; j++){
									for(let k = 0; zlist[i].hlist[j].c.length > k; k++){
										for(let l = 0; zlist[i].hlist[j].c[k].h.length > l; l++){
											for(let f = 0; res.hList.length > f; f++){
												if(zlist[i].hlist[j].c[k].h[l].hdjdydm==res.hList[f].hdjdydm){
													console.log("===4=====",4);
													zlist[i].hlist[j].c[k].h[l].nsdj = res.hList[f].nsdj;
													zlist[i].hlist[j].c[k].h[l].zxsp = res.hList[f].zxsp;
												}
											}
										}
									}
								}
							 }
							 that.$message.success('导入成功!');
						  }
			          });
			      };
			  } else {
			    this.$message.error("上传格式不正确.014MDX");
			  }
			});
		},
        chooseFangHao2(zh1Index,Hdjdydm,index1,index2){//單選
           console.log(this.hasChoose)
			if(this.hasChoose){
			this.chooseFangBt(zh1Index,"fang",index1,index2);
			}else{
			this.$router.push({
				path: "/apply",
				query:{ hdjdydm:Hdjdydm, ...this.$route.query}
			});
			}
		
		},
        chooseFangBt(zh1Index,type,louCengIndex,fangIndex){
            console.log('11111')
			if(type == "all")
			{
				if(this.allChoose[zh1Index]){
					for(let i = 0; this.zhuanglist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.zhuanglist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.zhuanglist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.zhuanglist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
									if(this.zhuanglist[zh1Index].hlist[i].c[j].h[k].chooseFang){//是要取消，所以要从打勾的数组中去掉
										for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
											if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhuanglist[zh1Index].hlist[i].c[j].h[k].hdjdydm){
												this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
												break;
											}
										}
									}
									Vue.set(this.zhuanglist[zh1Index].hlist[i].c[j].h[k],"chooseFang",false);
								}
		
							}
						Vue.set(this.zhuanglist[zh1Index].hlist[i].c[j],"chooseLouCeng",false);
						}
					}
					this.allChoose[zh1Index] = false;
				}else{
					for(let i = 0; this.zhuanglist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.zhuanglist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.zhuanglist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.zhuanglist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
									if(!this.zhuanglist[zh1Index].hlist[i].c[j].h[k].chooseFang){
										this.choosedArr[this.choosedArrIndex].hlist.push(this.zhuanglist[zh1Index].hlist[i].c[j].h[k]);
									}
									Vue.set(this.zhuanglist[zh1Index].hlist[i].c[j].h[k],"chooseFang",true);
								}
							}
							Vue.set(this.zhuanglist[zh1Index].hlist[i].c[j],"chooseLouCeng",true);
						}
					}
					this.allChoose[zh1Index] = true;
				}
			}
			if(type == "danyuan")
			{
				if(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].chooseDanYuan){
					for(let i = 0; this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
								if(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
										if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].hdjdydm){
											this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
											break;
										}
									}
								}
								Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",false);
							}
						}
						Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",false);
					}
					Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",false);
				}else{
					for(let i = 0; this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
								if(!this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									this.choosedArr[this.choosedArrIndex].hlist.push(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j]);
								}
								Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",true);
							}
						}
						Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",true);
					}
					Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",true);
				}
			}
			if(type == "ceng")
			{
				if(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].chooseLouCeng){
					for(let i = 0; this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
							if(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
									if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].hdjdydm){
										this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
										break;
									}
								}
							}
							Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",false);
						}
					}
					Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",false);
				}else{
					for(let i = 0; this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
							if(!this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								this.choosedArr[this.choosedArrIndex].hlist.push(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i]);
							}
							Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",true);
						}
					}
					Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",true);
				}
			}
			if(type == "fang"){
                console.log(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex])
				if( this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].syq == 'true' ){//未做过预售许可的才能被点击
					if(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].chooseFang){
						for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
							if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].hdjdydm){
								this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
								break;
							}
						}
						Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",false);
					}else{
						Vue.set(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",true);
						this.choosedArr[this.choosedArrIndex].hlist.push(this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex]);
					}
				}
		
			}
		},

        reduce(i){
			if(this.zhuanglistt[i].hlist.length < 2){//单元数量少于2时，不切换
				return;
			}
			
			if(this.carouselModel == 0){
				this.carouselModel = this.zhuanglistt[i].hlist.length - 1;
			}else{
				this.carouselModel --;
			}
			if( this.danyuanIndex[i] == 0){
				this.danyuanIndex[i] = this.zhuanglistt[i].hlist.length - 1;
			}else{
				this.danyuanIndex[i]--;
			}
			// this.danYuanHao = this.zhuanglistt[i][this.danyuanIndex[i]].dy;
		},
        moveRight(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft + 88;
		},
        moveLeft(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft - 88;
		},
        chooseWu(){
			this.$message.error("该房屋不能选择！");
		},
        quickCreate(value){
				let changeData = {
					hxh:[],
				}
				for(let i = 0; this.choosedArr.length > i; i++){
					for(let j = 0; this.choosedArr[i].hlist.length > j; j++){
						if(value==1){
							this.choosedArr[i].hlist[j].bkslb = this.bkslb;
						}else{
							this.choosedArr[i].hlist[j].nsdj = this.nsdj;
							this.choosedArr[i].hlist[j].zxsp = this.zxsp;
							this.choosedArr[i].hlist[j].nszj = this.roundFun(this.nsdj * this.choosedArr[i].hlist[j].jzmj,2);
							this.choosedArr[i].hlist[j].tmdj = this.roundFun((this.nsdj * this.choosedArr[i].hlist[j].jzmj)/this.choosedArr[i].hlist[j].tnjzmj,2);
						}
						changeData.hxh.push(this.choosedArr[i].hlist[j].hxh)
					}
					this.choosedArr[i].hlist=[];
				}
				if(value==1){
					changeData.bkslb = this.bkslb
					
					this.$http.post("/updateYsxkBkslb", changeData)
				}else{
					changeData.nsdj = this.nsdj
					changeData.zxsp = this.zxsp
					changeData.mpjj = this.mpjj
					
					this.$http.post("/updateYsxkNsdj", changeData)
				}
				this.zxsp =''
				this.nsdj = ''
				this.removeChoosed()
				this.dialog = !this.dialog;
		},
        clickFWXX(value,lh,items2){
		    console.log('房屋信息',items2)
			this.itemsFWXX = items2;
		    this.itemsFWXX.lh=lh;
		    this.itemsFWXX.tmdj =this.roundFun((items2.nsdj*items2.jzmj)/items2.tnjzmj,2);
		    this.dialogFWXX = true;
		},
        roundFun(value, n){
			return Math.round(value*Math.pow(10,n))/Math.pow(10,n)
		},
    }
}
</script>

<style lang="scss" scoped>

	
	
	.modules-content.pt-3{
		margin-bottom: 20px;
	}
	.modules-content {
		width: 100%;
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
	.add-btn {
		min-width: initial !important;
		padding: 0 !important;
		margin-right: 4px;
	}
	.del-btn-div {
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-bottom: -12px;
	}
	.del-btn {
		position: relative;
		right: 9px;
		top: 2px;
		z-index: 1;
		min-width: initial !important;
		padding: 0 !important;
	}
	.step-tools{
		position: fixed;
		right:10px;
		bottom: 150px;
		z-index: 4;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.tool{
			display: flex;
			justify-content: center;
			align-items: center;
			background-image: linear-gradient(to left, #FFC35E, #FFA15B, #FB8633);
			color: #fff;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool_none{
			display: flex;
			justify-content: center;
			align-items: center;
			width: 50px;
			height: 50px;
			border-radius: 50px;
			overflow: hidden;
			opacity: .8;
			position: relative;
			cursor: pointer;
			margin-top: 1px;
		}
		.tool:hover{
			background-image: linear-gradient(to left, #FB8633, #FB8633, #FB8633);
		}
		.tool>i{
			color: #fff;
			font-size: 22px;
		}
	}
	.info-box{
	   
	    width: 100%;
	    .info-box-item{
	        height: 172px;
	        width: 100%;
	        padding-left: 20px;
	        box-sizing: border-box;
	        .info-title{
	            width: 100%;
	            height: 24px;
	            span{
	                  display: inline-block;
	                  width: 6px;
	                  
	                  height: 13px;
	                  background-color: #FFB25A;
	                  margin-right: 8px;
	            }
	        }
	        .info-file{
	            padding: 12px;
	            margin:  0 40px;
	           
	            height: 126px;
	            box-sizing: border-box;
	            position: relative;
	            .input{
	                position: absolute;
	                z-index: 10;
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
	               img{
	                    width: 100px ;
	                    height: 100px ;
	               }
	               .file-title{
	                   position: absolute;
	                   bottom: -30px;
	                   left: 50%;
	                   height: 30px;
	                   text-align: center;
	                   font-size: 16px;
	                   line-height: 30px;
	                   width: 200px;
	                   overflow:hidden;
	                   text-overflow:ellipsis;
	                    white-space:nowrap;
	                   transform: translate(-50%,0);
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
	    }
	}
	.a-upload {
		width:150px;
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
	    *zoom: 1
	}
	
	.a-upload  input {
	    position: absolute;
	    font-size: 100px;
	    right: 0;
	    top: 0;
	    opacity: 0;
	    filter: alpha(opacity=0);
	    cursor: pointer
	}
	
	.a-upload:hover {
	    color: #444;
	    background: #eee;
	    border-color: #ccc;
	    text-decoration: none
	}


//楼盘表的-----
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
.paddingbox{
	padding-bottom: 100px !important;
}
</style>