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
								
								<v-expansion-panel-header style="margin-left: -24px;"  @click="removeChoosed">
									<template v-slot:default="{ open }">
									    <v-row no-gutters>
											<div class="bit-title"><bit-title :title="item.zl"></bit-title></div>
											<v-col v-if="open" dense float class="float-right">
											</v-col>
									    </v-row>
									</template>
								</v-expansion-panel-header>
								<v-expansion-panel-content class="panel-content" style="margin-left: -20px;margin-right: -20px;">
									<v-container fluid>
									<v-row cols="12"  align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
										<v-col class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
												楼层
										</v-col>
											<v-col>
												<v-icon v-if="item.hlist.length > 1" @click="reduce(i)" color="#77b5e9">mdi-chevron-double-left</v-icon>
												<v-icon @click="moveLeft(i)" color="#77b5e9">mdi-chevron-left</v-icon>
											</v-col>
											<v-col  class="pa-3" cols="4">
												{{item.hlist[danyuanIndex[i]].dy}}
												单元
											</v-col>
											<v-col>
												<v-icon @click="moveRight(i)" color="#77b5e9">mdi-chevron-right</v-icon>
												<v-icon v-if="item.hlist.length > 1" @click="add(i)" color="#77b5e9">mdi-chevron-double-right</v-icon>
											</v-col>
									</v-row>
									</v-container>
									
									<v-carousel style="height:auto!important;min-height:80px;max-height:100%;" v-model="spf_carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false">
									<v-carousel-item v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">
										<v-container  no-gutters style="height:100%;overflow-y: hidden;max-width:100%;">
															
										<v-row id="waibu_row" class="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
											<v-col cols="3" style="border: solid 1px #d1d4d6;">
											<v-col style="border: solid 1px #d1d4d6;" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1">{{items1.qsc}}层</v-col>
											</v-col>
											<v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" cols="9" style="">
											<v-col id="bbb" v-for="(items1,index1) in item.hlist[danyuanIndex[i]].c" :key="index1" style="border: solid 1px #fff;">
												<div  class="chaoChu_col" cols="3" v-for="(items2,index2) in items1.h" :key="index2">
													<v-card class="classCardWu2" v-if="!items2.choose" justify="center"  align="center">
													</v-card>
													<v-card class="classCardWu" v-if="items2.choose && (items2.syq == 'false')" justify="center"  align="center" @click="chooseWu()">
														<span class="spanZi">{{items2.fh}}</span>
													</v-card>
													<v-card :color="items2.hasChoose == true ? '#66CDAA' : 'rgb(226 224 222)'"  class="classCard" style="position: relative;" v-if="items2.choose && (items2.syq == 'true')" justify="center"  align="center" @click="chooseFangHao2(i,items2.hdjdydm,index1,index2)">
														<span v-if="items2.nsdj == null" class="spanZi">{{items2.fh}}</span>
														<span v-if="items2.nsdj != null"  class="spanZi" style="position: absolute;top: 3%;font-size: 14px;line-height: 14px;">{{items2.fh}}</span>
														<span v-if="items2.nsdj != null" class="spanZi_jg" style="position: absolute;bottom: 2%;color: #FE9501;font-size: 10px;line-height: 14px;">{{items2.nsdj}}元/㎡</span>
														<span v-if="items2.chooseFang == true && canEdit" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span>
														<span  @click.stop="clickFWXX(2,item.lh,items2)"  style="position: absolute;right: 0%;z-index: 5"><v-icon dark >mdi-gesture-tap-button</v-icon></span>
													</v-card>
												</div>
											</v-col>
											</v-col>
										</v-row>
										</v-container>
									</v-carousel-item>
									</v-carousel>
									<v-row justify="center">
									  <v-dialog v-model="spf_dialogFWXX" scrollable max-width="90%">
									    <v-card>
									      <v-card-title style="background-color: aliceblue;">房屋信息</v-card-title>
									      <v-divider></v-divider>
									      <v-card-text style="height: 300px;">
									        <v-radio-group  column>
									          <v-row cols="12" align="end" justify="end" no-gutters>
									              <v-col cols="5" class="text-left">
									              所在起始层：
									              </v-col>
									              <v-col cols="7" class="text-right">
									              {{spf_itemsFWXX.qsc}}
									              </v-col>
									          </v-row>
									          <v-row  cols="12" align="end" justify="end" no-gutters>
									              <v-col cols="5" class="text-left">
									              所在终止层：
									              </v-col>
									              <v-col cols="7" class="text-right">
									              {{spf_itemsFWXX.zhzhc}}
									              </v-col>
									          </v-row>
									          <v-row cols="12" align="end" justify="end" no-gutters>
									              <v-col cols="5" class="text-left">
									              房号：
									              </v-col>
									              <v-col cols="7" class="text-right">
									              {{spf_itemsFWXX.fh}}
									              </v-col>
									          </v-row>
									          <v-row cols="12" align="end" justify="end" no-gutters>
									              <v-col cols="5" class="text-left">
									              户型居室：
									              </v-col>
									              <v-col cols="7" class="text-right">
									              {{spf_itemsFWXX.hx}}
									              </v-col>
									          </v-row>
											  <v-row cols="12" align="end" justify="end" no-gutters>
											      <v-col cols="5" class="text-left">
											      房屋用途：
											      </v-col>
											      <v-col cols="7" class="text-right">
											      {{spf_itemsFWXX.ghyt}}
											      </v-col>
											  </v-row>
									          <v-row cols="12" align="end" justify="end" no-gutters>
									              <v-col cols="5" class="text-left">
									              建筑面积（㎡）：
									              </v-col>
									              <v-col cols="7" class="text-right">
									              {{spf_itemsFWXX.jzmj}}
									              </v-col>
									          </v-row>
									          <v-row  cols="12" align="end" justify="end" no-gutters>
									              <v-col cols="6" class="text-left">
									              套内建筑面积（㎡）：
									              </v-col>
									              <v-col cols="6" class="text-right">
									              {{spf_itemsFWXX.tnjzmj}}㎡
									              </v-col>
									          </v-row>
									          <v-row  cols="12" align="end" justify="end" no-gutters>
									              <v-col cols="6" class="text-left">
									              分摊建筑面积（㎡）：
									              </v-col>
									              <v-col cols="6" class="text-right">
									              {{spf_itemsFWXX.ftjzmj}}㎡
									              </v-col>
									          </v-row>
											  <v-row  cols="12" align="end" justify="end" no-gutters>
											      <v-col cols="6" class="text-left">
											      装修类型：
											      </v-col>
											      <v-col cols="6" class="text-right">
											      {{spf_itemsFWXX.zxsp}}
											      </v-col>
											  </v-row>
											  <v-row  cols="12" align="end" justify="end" no-gutters>
											      <v-col cols="6" class="text-left">
											      建面价格(一房一价)(元/㎡)：
											      </v-col>
											      <v-col cols="6" class="text-right">
											      {{spf_itemsFWXX.nsdj}}元/㎡
											      </v-col>
											  </v-row>
											  <v-row  cols="12" align="end" justify="end" no-gutters>
											      <v-col cols="6" class="text-left">
											      套面价格(元/㎡)：
											      </v-col>
											      <v-col cols="6" class="text-right">
											      {{spf_itemsFWXX.tmdj}}元/㎡
											      </v-col>
											  </v-row>
									        </v-radio-group>
									      </v-card-text>
									      <v-divider></v-divider>
									      <v-card-actions>
									        <v-btn color="blue darken-1" style="background-color: aliceblue;" text @click="spf_dialogFWXX = false">取消</v-btn>
									      </v-card-actions>
									    </v-card>
									  </v-dialog>
									</v-row>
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
import { nameExit } from '@/pages/apply/name';
export default {
  name:"yxsklpb",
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
						a = this.$bit.housesGroupFn(this.spfzhlist[i].hList).dy;
						console.log('aaa222',a)
						this.spfzhlist[i].hlist = a
						this.zxhItems=this.spfzhlist;
						console.log('this.allspfzhlist[i].hList',this.spfzhlist[i].hlist)
						for(let l = 0; this.spfzhlist[i].hlist.length > l; l++){
							for(let j = 0; this.spfzhlist[i].hlist[l].c.length > j; j++){
								for(let k = 0; this.spfzhlist[i].hlist[l].c[j].h.length > k; k++){
									Vue.set(this.spfzhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
									Vue.set(this.spfzhlist[i].hlist[l].c[j].h[k],"choose","true");
									Vue.set(this.spfzhlist[i].hlist[l].c[j].h[k],"syq","true");
									for(let c = 0; this.data.jd_f.zhlist.length > c; c++){
										if(this.spfzhlist[i].zxh==this.data.jd_f.zhlist[c].zxh){
											for(let e = 0; this.data.jd_f.zhlist[c].hlist.length > e; e++){
												for(let x = 0; this.data.jd_f.zhlist[c].hlist[e].c.length > x; x++){
													for(let w = 0; this.data.jd_f.zhlist[c].hlist[e].c[x].h.length > w; w++){
														if(this.spfzhlist[i].hlist[l].c[j].h[k].hxh==this.data.jd_f.zhlist[c].hlist[e].c[x].h[w].hxh){
															Vue.set(this.spfzhlist[i].hlist[l].c[j].h[k],"hasChoose",true);
															this.bcysts++;
															this.bcysmj += this.spfzhlist[i].hlist[l].c[j].h[k].jzmj;
														}
													}
												}
											}
										}
									}
								}
							}
							this.danyuanIndex[i]=0
							this.allChoose[i]=false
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
		removeChoosed(){
			for(let i = 0; this.spfzhlist.length > i; i++){
				for(let l = 0; this.spfzhlist[i].hlist.length > l; l++){
					for(let j = 0; this.spfzhlist[i].hlist[l].c.length > j; j++){
						for(let k = 0; this.spfzhlist[i].hlist[l].c[j].h.length > k; k++){
							Vue.set(this.spfzhlist[i].hlist[l].c[j].h[k],"chooseFang",false);
							// Vue.set(this.zhlist[i].hlist[l].c[j].h[k],"choose",false);
						}
					}
				}
			}
		},
		clickFWXX(value,lh,items2){
		    console.log('房屋信息',items2)
			this.spf_itemsFWXX = items2;
		    this.spf_itemsFWXX.lh=lh;
		    this.spf_itemsFWXX.tmdj =this.roundFun((items2.nsdj*items2.jzmj)/items2.tnjzmj,2);
		    this.spf_dialogFWXX = true;
		},
		//楼盘表
		chooseWu(){
			this.$message.error("该房屋不能选择！");
		},
		chooseFangHao2(zh1Index,Hdjdydm,index1,index2){//單選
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
			if(type == "all")
			{
				if(this.allChoose[zh1Index]){
					for(let i = 0; this.spfzhlist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.spfzhlist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.spfzhlist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.spfzhlist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
									if(this.spfzhlist[zh1Index].hlist[i].c[j].h[k].chooseFang){//是要取消，所以要从打勾的数组中去掉
										for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
											if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.spfzhlist[zh1Index].hlist[i].c[j].h[k].hdjdydm){
												this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
												break;
											}
										}
									}
									Vue.set(this.spfzhlist[zh1Index].hlist[i].c[j].h[k],"chooseFang",false);
								}
		
							}
						Vue.set(this.spfzhlist[zh1Index].hlist[i].c[j],"chooseLouCeng",false);
						}
					}
					this.allChoose[zh1Index] = false;
				}else{
					for(let i = 0; this.spfzhlist[zh1Index].hlist.length > i; i++){
						for(let j = 0; this.spfzhlist[zh1Index].hlist[i].c.length > j; j++){
							for(let k = 0; this.spfzhlist[zh1Index].hlist[i].c[j].h.length > k; k++){
								if( this.spfzhlist[zh1Index].hlist[i].c[j].h[k].syq == 'true' ){//未做过预售许可的才能被点击
									if(!this.spfzhlist[zh1Index].hlist[i].c[j].h[k].chooseFang){
										this.choosedArr[this.choosedArrIndex].hlist.push(this.spfzhlist[zh1Index].hlist[i].c[j].h[k]);
									}
									Vue.set(this.spfzhlist[zh1Index].hlist[i].c[j].h[k],"chooseFang",true);
								}
							}
							Vue.set(this.spfzhlist[zh1Index].hlist[i].c[j],"chooseLouCeng",true);
						}
					}
					this.allChoose[zh1Index] = true;
				}
			}
			if(type == "danyuan")
			{
				if(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].chooseDanYuan){
					for(let i = 0; this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
								if(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
										if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].hdjdydm){
											this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
											break;
										}
									}
								}
								Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",false);
							}
						}
						Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",false);
					}
					Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",false);
				}else{
					for(let i = 0; this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c.length > i; i++){
						for(let j = 0; this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h.length > j; j++){
							if( this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].syq == 'true' ){//未做过预售许可的才能被点击
								if(!this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j].chooseFang){
									this.choosedArr[this.choosedArrIndex].hlist.push(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j]);
								}
								Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i].h[j],"chooseFang",true);
							}
						}
						Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],"chooseLouCeng",true);
					}
					Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]],"chooseDanYuan",true);
				}
			}
			if(type == "ceng")
			{
				if(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].chooseLouCeng){
					for(let i = 0; this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
							if(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
									if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].hdjdydm){
										this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
										break;
									}
								}
							}
							Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",false);
						}
					}
					Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",false);
				}else{
					for(let i = 0; this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h.length > i; i++){
						if( this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].syq == 'true' ){//未做过预售许可的才能被点击
							if(!this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i].chooseFang){
								this.choosedArr[this.choosedArrIndex].hlist.push(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i]);
							}
							Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[i],"chooseFang",true);
						}
					}
					Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex],"chooseLouCeng",true);
				}
			}
			if(type == "fang"){
				if( this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].syq == 'true' ){//未做过预售许可的才能被点击
					if(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].chooseFang){
						for(let f = 0;this.choosedArr[this.choosedArrIndex].hlist.length > f; f++){
							if(this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm == this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex].hdjdydm){
								this.choosedArr[this.choosedArrIndex].hlist.splice(f,1);
								break;
							}
						}
						Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",false);
					}else{
						Vue.set(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex],"chooseFang",true);
						this.choosedArr[this.choosedArrIndex].hlist.push(this.spfzhlist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[louCengIndex].h[fangIndex]);
					}
				}
		
			}
		},
		moveLeft(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft - 88;
		},
		moveRight(zh1Index){
			this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft + 88;
		},
		add(i){
			if(this.spfzhlist[i].hlist.length < 2){//单元数量少于2时，不切换
				return;
			}
			this.spf_carouselModel++;
		
			if( (this.danyuanIndex[i] + 1) == this.spfzhlist[i].hlist.length){
				this.danyuanIndex[i] = 0;
			}else{
				this.danyuanIndex[i]++;
			}
			// this.danYuanHao = this.zhlist[i][this.danyuanIndex[i]].dy;
		
		},
		reduce(i){
			if(this.spfzhlist[i].hlist.length < 2){//单元数量少于2时，不切换
				return;
			}
			
			if(this.spf_carouselModel == 0){
				this.spf_carouselModel = this.spfzhlist[i].hlist.length - 1;
			}else{
				this.spf_carouselModel --;
			}
			if( this.danyuanIndex[i] == 0){
				this.danyuanIndex[i] = this.spfzhlist[i].hlist.length - 1;
			}else{
				this.danyuanIndex[i]--;
			}
			// this.danYuanHao = this.zhlist[i][this.danyuanIndex[i]].dy;
		},
		openQuick(i){
			if(this.choosedArr[0].hlist.length != 0){
				this.dialog = !this.dialog;
				this.zh1Ix = i;
			} else {
				this.$message.error("请选择房屋!");
			}
		},
	}
}
</script>

<style lang="scss" scoped>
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