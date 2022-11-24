<template>
	<div class="page-detail" ref="pageDetail" v-if="!isLoad" :style="{width:versionType.indexOf('汉中')!=-1?'calc(100% - 256px)':'100%',left:versionType.indexOf('汉中')!=-1?'256px':'100%'}">
		<v-tabs v-model="tab" class="bit-tabs" dark center-active :centered="false" :prev-icon="undefined" :next-icon="undefined" ref="bitTabsRef">
			<!-- 幢 -->
			<template >
				<v-tab href="#tab_zh_0">
					<span>楼栋</span>
					<span class="bit-hidden">{{ initTabFn(`tab_zh_0`) }}</span>
				</v-tab>
				<v-tab-item :eager="false" :value="`tab_zh_0`" :key="`tab_zh_0`" style="width: 100%;height: 100%;">
					<div class="list-div">
						<div class="list-div-l" :style="{width:ywdy.hddy.hdwzh=='首活动'?(listDivW+'px'):('100%'),height:listDivH+'px'}">
							<bit-title :title="ywdy.hddy.hdwzh=='首活动'?'已选择楼栋:':'楼栋:'"></bit-title>
							<div class="list-search-div">
								<bit-input class="search-input  bit-search-input" auto-grow label="" placeholder="请输入关键词筛选" v-model="searchL">
								</bit-input>
							</div>
							<div class="list-table-div">
								<v-data-table
								class="bit-table-2"
								ref="bitTable2Ref"
								:headers="headers"
								:items="zhlist"
								:height="listDivH-106"
								:search="searchL"
								:mobile-breakpoint="959"
								item-key="uuid"
								hide-default-footer
								fixed-header
								single-expand
								:expanded.sync="expanded1"
								disable-pagination
								disable-sort
								>
								<!-- 操作 -->
								<template v-slot:item.btns="{ item }">
									<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn1(item)">
										楼盘表
										<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
									</v-btn>
									<template v-if="item.isSelected&&ywdy.hddy.hdwzh=='首活动'">
										<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="warning" @click="delFn(item)">
											移除
											<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
										</v-btn>
									</template>
								</template>
								<!-- 楼盘表 -->
								<template v-slot:expanded-item="{ headers,item }">
									<td :colspan="headers.length" class="py-3 px-3 pt-2">
										<lpb :small="ywdy.hddy.hdwzh=='首活动'?true:false" :multipleChoice="false" :hddy="ywdy.hddy" :zl="item.zl" :data="item.lpb" :height="+listDivH-50" :width="ywdy.hddy.hdwzh=='首活动'?(listDivW-68):(listDivW*2-41)" ref="lpb"></lpb>
									</td>
								</template>
								<!-- 未获取到或匹配到数据 -->
								<template v-slot:no-data>
									<bit-empty tip=""></bit-empty>
								</template>
								<template v-slot:no-results>
									<bit-empty tip=""></bit-empty>
								</template>
								</v-data-table>
							</div>
						</div>
						<div class="list-div-r" :style="{width:listDivW+'px',height:listDivH+'px'}" v-if="ywdy.hddy.hdwzh=='首活动'">
							<bit-title title="楼栋列表:"></bit-title>
							<div class="list-search-div">
								<bit-input class="search-input  bit-search-input" auto-grow label=""  placeholder="请输入项目名称" v-model="tablePageData.keyWord">
									<template v-slot:bitappend>
										<template>
											<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
												<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
												搜索
											</v-btn>
										</template>
									</template>
								</bit-input>
							</div>
							<div class="list-table-div">
								<v-data-table
								class="bit-table-2"
								ref="bitTable2Ref"
								:headers="headers"
								:items="listData"
								:height="listDivH-106"
								:mobile-breakpoint="959"
								item-key="uuid"
								hide-default-footer
								fixed-header
								single-expand
								:expanded.sync="expanded2"
								disable-pagination
								disable-filtering
								disable-sort
								v-tablePullLoading:[listLoad]="pullLoadingFn"
								>
								<!-- 操作 -->
								<template v-slot:item.btns="{ item }">
									<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn2(item)">
										楼盘表
										<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
									</v-btn>
									<template v-if="!item.isSelected">
										<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="selectFn(item)">
											选择
											<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
										</v-btn>
									</template>
									<template v-else>
										<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="warning">
											已选择
										</v-btn>	
									</template>
								</template>
								<!-- 楼盘表 -->
								<template v-slot:expanded-item="{ headers,item }">
									<td :colspan="headers.length" class="py-3 px-3 pt-2">
										<lpb :small="ywdy.hddy.hdwzh=='首活动'?true:false" :multipleChoice="false" :hddy="ywdy.hddy" :zl="item.zl" :data="item.lpb" :height="+listDivH-50" :width="listDivW-68" ref="lpb"></lpb>
									</td>
								</template>
								<!-- 未获取到或匹配到数据 -->
								<template v-slot:no-data>
									<bit-empty tip=""></bit-empty>
								</template>
								<template v-slot:no-results>
									<bit-empty tip=""></bit-empty>
								</template>
								</v-data-table>
							</div>
						</div>
					</div>
				</v-tab-item>
			</template>
		</v-tabs>
		
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType" style="background-color: #fff;padding-left: 256px;"></btn>
		
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import lpb from '@/components/modules/lpb.vue';

export default {
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: { btn,lpb },
	data() {
		return {
			formRules,
			tab:'tab_zh_0',
			tabArr: [],
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad: true,
			ywbh: '',
			ywxh: '',
			searchL:'',
			ywdy: null,
			paramId:null,
			paramData:null,
			xmData:{},
			btnType:{},
			ywData:{},
			dwinfoData:{},
			zjlbData: [],
			listData:[],
			zhlist:[],
			tablePageData: {
				keyWord:'',//搜索关键词
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			listDivW:0,
			listDivH:0,
			expanded1:[],
			expanded2:[],
			listLoad:false,
			headers:[
				{ text: '楼栋', align: 'center', value: 'lh' },
				{ text: '坐落', align: 'center', value: 'zl' },
				{ text: '操作', align: 'center nowrap', value: 'btns' },
			],
			isFQR:'',
		};
	},
	async activated() {
		let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
		this.grInfo = grInfo;
		if (this.$route.query.ywbh && this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			this.ywbh = this.$route.query.ywbh;	
		}else if(this.$route.query.paramId){
			this.paramId = this.$route.query.paramId;
			this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
			this.xmData = this.paramData.xmData;
			this.ywxh = this.paramData.ywxh;
			this.ywbh = this.paramData.ywbh?this.paramData.ywbh:'';
			this.ywbh = this.$route.query.ywbh?this.$route.query.ywbh:'';
		}
		if (this.ywxh) {
			await this.init();
		} else {
			await this.$loading.hide();
			await this.$confirm('参数错误,缺少ywxh!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	async beforeRouteLeave(to, from, next) {
		this.hiddenLoadFn(false);
		next();
	},
	methods: {
		//初始化tab
		initTabFn(refTab) {
			if (this.tabArr.indexOf(refTab) == -1) {
				this.tabArr.push(refTab);
			}
			return '';
		},
		//上拉加载
		async pullLoadingFn(){
			if(!this.listLoad){
				await document.activeElement.blur();
				await this.$loading.show();
				this.listLoad = true;
				this.tablePageData.currPageNo++;
				await this.getLpbZh1Fn(async()=>{
					await this.$loading.hide();
				});
			}	
		},
		//初始化
		async init() {
			await this.$loading.show();
			this.hiddenLoadFn(true);
			this.isLoad = true;
			await this.getYwdyFn(async () => {
				if(this.ywbh){
					console.log(11111,this.ywbh)
					await this.getDetailDataFn(async()=>{
						await this.getDwInfo(async()=>{
							await this.getLpbZh1Fn(async()=>{
								await this.getZjlbFn(async () => {
									this.btnTypeFn();
								})
							})
						})		
					})
				}else{
					console.log(22222,this.ywbh)
					await this.getDwInfo(async()=>{
						this.ywData = await this.$bit.modulesDataFn({});
						this.ywData.ywxh = this.ywxh;
						this.ywData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
						this.ywData.jd_gr = [{
							dwlb: '开发企业',
							js: '开发企业',
							dwqch: this.dwinfoData.dwqch,
							zjlb: this.dwinfoData.zjlb,
							zjhm: this.dwinfoData.zjhm,
							lxdh:this.dwinfoData.lxdh,
							dz:this.dwinfoData.dz,
							grxx: [
								{
									grlb: '法定代表人',
									grqch:this.dwinfoData.fddbr?this.dwinfoData.fddbr.grqch:'',
									zjhm:this.dwinfoData.fddbr?this.dwinfoData.fddbr.zjhm:'',
									zjlb:this.dwinfoData.fddbr?this.dwinfoData.fddbr.zjlb:'',
									lxdh:this.dwinfoData.fddbr?this.dwinfoData.fddbr.lxdh:'',
									wxno:this.dwinfoData.fddbr?this.dwinfoData.fddbr.wxno:'',
								},
								{
									grlb: '代理人',
									dwlb:this.grInfo.dwinfo.dwlb,
									dwqch:this.grInfo.dwinfo.dwqch,
									grqch:this.grInfo.grqch,
									zjhm:this.grInfo.zjhm,
									zjlb:this.grInfo.zjlb,
									lxdh:this.grInfo.lxdh,
									wxno:this.grInfo.wxno,
								}
							]
						}]
						this.ywData.yd_f = this.xmData;
						this.ywData.yd_f.zhlist = [];	
						//默认参数建设项目名称
						this.tablePageData.keyWord = this.xmData.xmmc;
						
						await this.getLpbZh1Fn(async()=>{
							await this.getZjlbFn(async () => {
								this.btnTypeFn();
							})
						})
					})	
				}
			});
		},
		//获取单位详细信息
		async getDwInfo(callback) {
			if(this.ywdy.hddy.hdwzh=='首活动'){
				await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					this.dwinfoData = res ? res : {};
					if (callback) {
						callback();
					}		
				});
			}else{
				if (callback) {
					callback();
				}	
			}
		},
		//根据ywxh获取ywdy
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
		},
		//查询交易系统楼盘数据：businesslpb/getLpbZh1Leach
		//{"grqch":"汉中华方房地产开发有限公司","zjhm":"71973565-7","dqdwlb":"开发企业","ywxh":"7923","llywmc":"幢新建"}
		async getLpbZh1Fn(callback){
			if(this.ywdy.hddy.hdwzh=='首活动'){
				await this.$http.post('businesslpb/getLpbZh1Leach',{...this.tablePageData,zhdjdydm:this.tablePageData.keyWord,grqch:this.grInfo.dwinfo.dwqch,zjhm:this.grInfo.dwinfo.zjhm,dqdwlb:this.grInfo.dwinfo.dwlb,"ywxh":"8029","llywmc":"幢新建"},{ bitload: false }).then(async res=>{
					if(this.tablePageData.currPageNo==1){
						this.listData = [];
						this.listData = res.zhlist.filter(val=>{
							val.isSelected = this.isSelectedFn(val,this.zhlist);
							val.uuid = this.$bit.uuid();
							return val;
						});
						
					}else{
						this.listData = [...this.listData,...res.zhlist.filter(val=>{
							val.isSelected = this.isSelectedFn(val,this.zhlist);
							val.uuid = this.$bit.uuid(); 
							return val;
						})];
					}
					this.listLoad = false;
					if(callback){
						callback();
					}
				}).catch(async err=>{
					this.listLoad = false;
					await this.$loading.hide();
				})
			}else{
				if(callback){
					callback();
				}
			}	
		},
		//幢列表搜索
		async searchFn(){
			await this.$loading.show();
			this.tablePageData.currPageNo==1;
			this.listLoad = true;
			await this.getLpbZh1Fn(async()=>{
				await this.$loading.hide();
			})
		},
		//获取业务详情
		async getDetailDataFn(callback){
			await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res=>{
				this.ywData = await this.$bit.modulesDataFn(res);
				this.ywData.yd_f.zhlist.forEach(val=>{
					val.uuid = this.$bit.uuid();
					val.isSelected = true;
				})
				this.zhlist = this.ywData.yd_f.zhlist;
				
				//默认传入已选择的项目名称
				this.tablePageData.keyWord = this.ywData.yd_f.xmmc;
				console.log(956,this.ywData)
				this.isFQR = this.$bit.isFQRFn(this.ywData,this.ywdy.hddy);
			})
			if (callback) {
				callback();
			}
		},
		//按钮判断
		async btnTypeFn(){
			if(this.ywdy.hddy.hdwzh==='首活动'){
				this.btnType = {
				  tip: `请确认以上信息,如实无误!`,
				  btns: [
				    {
				      str: `保存`,
				      color: '#FF9652',
				      fn: async () => {
								// if(this.formValidateFn()){
									this.ywData.yd_f.zhlist = this.zhlist;
									if(this.ywData.yd_f.zhlist.length>0){
										//保存
										await this.$loading.show();
										await this.saveFn(this.ywData,async(res)=>{
											if(!this.ywbh){
													this.ywbh = res;
													//将业务编号存到session 刷新的判断有业务编号说明已生成了业务不再生成
													this.$bit.session.setItem(`${this.paramId}`,JSON.stringify({...this.paramData,...{ywbh:this.ywbh}}));
													await this.$loading.hide();
													await this.$message.success('业务生成成功!');
													await this.$bit.router.replace('/detail_zhxj',{ywbh:this.ywbh,ywxh:this.ywxh});
												}else{
													await this.$loading.hide();
													await this.$message.success('保存成功!');
												}
										})
									}else{
										await this.$message.warning('请先选择楼栋！')
										this.tab = 'tab_zh_0';
									}
								// }	
				      }
				    },
				    {
				      str: `提交管理部门审核`,
				      color: '#FF9652',
				      fn: async () => {
								// if(this.formValidateFn()){
									this.ywData.yd_f.zhlist = this.zhlist;
									if(this.ywData.yd_f.zhlist.length>0){
										//保存
										await this.$loading.show();
										await this.saveFn(this.ywData,async(res)=>{
											if(!this.ywbh){
												this.ywbh = res;
												//将业务编号存到session 刷新的判断有业务编号说明已生成了业务不再生成
												this.$bit.session.setItem(`${this.paramId}`,JSON.stringify({...this.paramData,...{ywbh:this.ywbh}}));
											}
											//提交流程
											await this.$api.submitData({hdxh: this.ywxh,ywbh: this.ywbh,yijian: '同意'}).then(async res => {
												await this.$loading.hide();
												await this.$confirm('提交成功!', [
													{
														text: '知道了',
														onPress: async () => {
															await this.$bit.router.replace('/list_history');
														}
													}
												]);
											});
										})
									}else{
										await this.$message.warning('请先选择楼栋！')
										this.tab = 'tab_zh_0';
									}
								// }
				      }
				    }
				  ]
				};
			}
			
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let btnHeight = this.$refs.btn.$el.offsetHeight?this.$refs.btn.$el.offsetHeight:0;
				this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight+60}px)`;
				this.listDivW = (this.$refs.bitTabsRef.$el.offsetWidth - 40)/2;
				this.listDivH = this.$refs.bitTabsRef.$el.offsetHeight -52;
				this.loadOnceFn();
			},0);
			this.hiddenLoadFn(false)
			await this.$loading.hide();
		},
		//保存saveData
		async saveFn(modulesData,callback){
			await this.$api.saveData(modulesData).then(async res=>{
				if(callback){
					callback(res);
				}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		//是否可编辑
		canEditFn(zd) {
			if(this.ywdy.hddy.hdwzh=='首活动'){
				return true;
			}else{
				return false;
			}
		},
		//区域联动
		areaChangeFn(data) {
			this.ywData.yd_f.sheng = data.sheng;
			this.ywData.yd_f.shi = data.shi;
			this.ywData.yd_f.qx = data.qx;
		},
		//获取资料上传列表
		async getZjlbFn(callback) {
			this.zjlbData = [];
			if(this.ywbh){
				await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
					this.zjlbData = res.total;
					if (callback) {
						callback();
					} else {
						await this.$loading.hide();
					}
				}).catch(async err => {
					await this.$loading.hide();
				});
			}else{
				if (callback) {
					callback();
				} else {
					await this.$loading.hide();
				}
			}	
		},
		//switchExpandFn1
		async switchExpandFn1(item){
			let index = this.expanded1.findIndex(val=>val.uuid===item.uuid);
			if(item.lpb){
				if(index!=-1){
					this.expanded1.splice(index,index>-1?1:0);
				}else{
					this.expanded1 = [];
					setTimeout(()=>{
						this.expanded1.push(item)
					},0)
				}
			}else{
				await this.$loading.show();
				if(item.hlist.length>0){
					item.lpb = this.$bit.housesGroupFn(item.hlist,this.ywdy.hddy);
					if(index!=-1){
						this.expanded1.splice(index,index>-1?1:0);
					}else{
						this.expanded1 = [];
						setTimeout(()=>{
							this.expanded1.push(item)
						},0)
					}
					await this.$loading.hide();
				}else{
					await this.$loading.hide();
					await this.$confirm('未查询到该楼栋下户信息!',[{text:'知道了'}])
				}	
			}
		},
		//switchExpandFn2
		async switchExpandFn2(item){
			let index = this.expanded2.findIndex(val=>val.uuid===item.uuid);
			if(item.lpb){
				if(index!=-1){
					this.expanded2.splice(index,index>-1?1:0);
				}else{
					this.expanded2 = [];
					setTimeout(()=>{
						this.expanded2.push(item)
					},0)
				}
			}else{
				await this.$loading.show();
				if(item.hlist.length>0){
					item.lpb = this.$bit.housesGroupFn(item.hlist,this.ywdy.hddy);
					if(index!=-1){
						this.expanded2.splice(index,index>-1?1:0);
					}else{
						this.expanded2 = [];
						setTimeout(()=>{
							this.expanded2.push(item)
						},0)
					}
					await this.$loading.hide();
				}else{
					await this.$loading.hide();
					await this.$confirm('未查询到该楼栋下户信息!',[{text:'知道了'}])
				}	
			}
		},
		//isSelectedFn(val,this.ywData.yd_f)
		isSelectedFn(obj,arr){
			if(arr&&arr.length>0){
				let isSelected = false;
				for(let i =0;i<arr.length;i++){
					if((arr[i].uuid&&obj.uuid&&arr[i].uuid==obj.uuid)||(arr[i].yzxh&&obj.yzxh&&arr[i].yzxh==obj.yzxh)){
						isSelected = true;
						break;
					}
				}
				return isSelected;
			}else{
				return false;
			}
		},
		//selectFn
		selectFn(item){
			item.isSelected = true;
			this.zhlist.push(item);
		},
		//zhlist
		delFn(item){
			item.isSelected = false;
			this.zhlist.splice(this.zhlist.findIndex(val => !val.isSelected), this.zhlist.findIndex(val => !val.isSelected)>-1?1:0);
			let index = this.listData.findIndex(val => (val.uuid&&item.uuid&&val.uuid==item.uuid)||(val.yzxh&&item.yzxh&&val.yzxh==item.yzxh));
			if(index>-1){
				this.listData[index].isSelected = false;
			}
		},
		//验证
		formValidateFn(validate){
			console.log(this.$refs)
			if(!this.$refs.tab_kfqy_0.validate()){
				this.tab = 'tab_kfqy_0';
			}
			return this.$refs.tab_kfqy_0.validate();
		},
		//初始化先加载一次
		async loadOnceFn() {
			if (this.tabArr.length > 0) {
				await this.$loading.show();
				let count = 1;
				this.hiddenLoadFn(true);
				this.hiddenLoadFn(true);
				let timer = setInterval(async () => {
					await this.$loading.show();
					count++;
					this.tab = `${this.tabArr[count - 1]}`;
					if (count == this.tabArr.length) {
						this.tab = `${this.tabArr[0]}`;
					}
					if (count > this.tabArr.length + 2) {
						clearInterval(timer);
						this.hiddenLoadFn(false);
						await this.$loading.hide();
					}
				}, 150);
			} else {
				this.hiddenLoadFn(false);
			}
		},
	}
};
</script>
<style lang="scss" scoped>
.page-detail{
	box-sizing: border-box;
	width: 100%;
	position: fixed;
	z-index: 4;
	top: 60px;
	left: 0;
}
.list-div{
	width: 100%;
	height: 100%;
	position: relative;
	box-sizing: border-box;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
	.list-div-l{
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline:thin solid rgba(0, 0, 0, 0.12);
		padding: 5px 10px;
		overflow: hidden;
		.list-table-div{
			width: 100%;
			height: 100%;
			overflow: hidden;
			position: relative;
		}
	}
	.list-div-r{
		position: relative;
		box-sizing: border-box;
		height: 100%;
		outline:thin solid rgba(0, 0, 0, 0.12);
		padding: 5px 10px;
		overflow: hidden;
		.list-table-div{
			width: 100%;
			height: 100%;
			overflow: hidden;
			position: relative;
		}
	}
}
</style>
