<template>
	<div  class="bit-page-container" v-if="!isLoad" :style="versionType.indexOf('汉中')!=-1?'position:relative;top:0':''">
		<!-- 横向滚动区域 -->
		<div class="scroll-area" ref="scrollRef">
			<template v-if="pageSetData.scrollArea.show">
				<notice relative :text="pageSetData.scrollArea.text"></notice>
			</template>
		</div>
		<!-- 内容区域 -->
		<div class="content-area pt-1 px-4 pb-3" ref="contentRef">
			<!-- 提示区域 -->
			<div class="tip-area" ref="tipRef">
				<div class="tip-div my-1" v-if="pageSetData.tipArea.show">
					<span>{{pageSetData.tipArea.text1}}</span>
					<span>{{pageSetData.tipArea.text2}}</span>
				</div>
			</div>
			<!-- 搜索区域 -->
			<div class="search-area" ref="searchRef">
				<div class="search-div">
					<div class="r" v-if="pageSetData.searchArea.show">
						<!-- <template>
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
						</template>
						<template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template> -->
					</div>
				</div>
			</div>
			<!-- 切换区域 -->
			<div class="switch-area" ref="switchRef">
				<div class="switch-div" v-if="pageSetData.switchArea.show">
					<!-- <v-switch :disabled="listData.length<2" class="bit-list-switch" label="住宅+车库(车位)" v-model="multipleMode"></v-switch> -->
				</div>
			</div>
			<!-- 结果区域 -->
			<div class="result-area" ref="resultRef">
				<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				:height="resultRefH-1"
				:mobile-breakpoint="959"
				item-key="uuid"
				hide-default-footer
				fixed-header
				single-expand
				:expanded.sync="expanded"
				disable-pagination
				disable-filtering
				disable-sort
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				<!-- 多选 -->
				<template v-slot:item.multipleSelect="{item}">
					<template v-if="multipleMode">
						<bit-checkbox v-model="listSelectArr" :items="[{text:'',value:item}]"></bit-checkbox>
					</template>
				</template>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
						楼盘表
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>
				<!-- 楼盘表 -->
				<template v-slot:expanded-item="{ headers, item }">
					<td :colspan="headers.length" class="py-3 px-3 pt-2">
						<lpb :hddy="ywdy.hddy" :data="item.lpb" :zl="item.zl" :height="+resultRefH - 150" :width="resultRefW - 24" ref="lpb"></lpb>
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
			<!-- 按钮区域 -->
			<div class="btn-area" ref="btnRef">
				<div class="btn-tip" v-if="pageSetData.btnArea.show">
					<span>{{pageSetData.btnArea.tip}}</span>
				</div>
				<div class="btn-div" v-if="pageSetData.btnArea.show">
					<v-btn class="mb-1 mx-1 mt-1 font-size-16" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
						<v-icon v-if="btn.icon" size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">{{btn.icon}}</v-icon>
						{{btn.text}}
					</v-btn>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_zjjg_lpb',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice,lpb},
	data() {
		return {
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			paramId:null,
			paramData:null,
			searchData:{},
			pageSetData:{},
			tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			resultRefH:0,
			resultRefW:0,
			multipleMode:false,
			listLoad:false,
			headers:[],
			listData:[],
			listSelectArr:[],
			ywdy:{},
			ywxh:'',
			expanded:[],
			singleExpand:true
		};
	},
	async mounted() {
		if(this.$route.query.ywxh){
			this.ywxh = this.$route.query.ywxh;
		}else if (this.$route.query.paramId){
			this.paramId = this.$route.query.paramId;
			this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
			this.ywxh = this.paramData.ywxh;
		}
		if (this.ywxh) {
			await this.init();
		}else{
			await this.$confirm('参数错误!', [
				{
					text: '知道了'
				}
			]);
		}
	},
	methods: {
		//上拉加载
		async pullLoadingFn(){
			if(!this.listLoad){
				await document.activeElement.blur();
				await this.$loading.show()
				this.listLoad = true;
				this.tablePageData.currPageNo++;
				await this.getListDataFn();
			}	
		},
		//初始化
		async init(){
			await this.$loading.show();
			this.isLoad = true;
			this.listLoad = true;
			if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
				this.searchData.grqch = this.grInfo.grqch;
				this.searchData.zjhm = this.grInfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}else{
				this.searchData.grqch = this.grInfo.dwinfo.dwqch;
				this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}
			let size = Math.ceil(window.innerHeight / 50) + 2;
			console.log('pagesize', size);
			this.tablePageData.pageSize = size > 5 ? size : 5;
			await this.headersFn();
			await this.pageSetAreaShowFn();
			await this.getYwdyFn(async ()=>{
				await this.getListDataFn();
				let timer = setTimeout(()=>{
					clearTimeout(timer);
					this.pageSetAreaHeightFn();
					this.$loading.hide();
				},0)
			})	
		},
		//页面区域显示设置
		pageSetAreaShowFn(){
			this.pageSetData = {
				scrollArea:{
					show:false,
					text:''
				},
				tipArea:{
					show:false,
					text1:'',
					text2:'',
				},
				searchArea:{
					show:false,
					keywordArr:[]
				},
				switchArea:{
					show:false
				},
				btnArea:{
					show:true,
					tip:'请先选择需要做资金监管协议的房屋',
					btns:[
						{
							text:'申请',
							fn:async ()=>{
								if(this.ywdy.hddy.llywmc.indexOf('注销')!=-1){
									await this.applyZXFn();
								}else{
									await this.applyFn();
								}	
							}
						}
					]
				}
			}
		},
		//页面区域高度设置
		pageSetAreaHeightFn(){
			let scrollRefH = this.$refs.scrollRef?this.$refs.scrollRef.offsetHeight:0,
					tipRefH = this.$refs.tipRef?this.$refs.tipRef.offsetHeight:0,
					searchRefH = this.$refs.searchRef?this.$refs.searchRef.offsetHeight:0,
					switchRefH = this.$refs.switchRef?this.$refs.switchRef.offsetHeight:0,
					btnRef = this.$refs.btnRef?this.$refs.btnRef.offsetHeight:0;
			this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
			this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH+tipRefH+searchRefH+switchRefH+btnRef}px)`;
			this.resultRefH = this.$refs.resultRef.offsetHeight;
			this.resultRefW = this.$refs.resultRef.offsetWidth;
			if(this.$bit.deviceType==='PC'){
				try{
					this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `calc(100% + 17px)`;
				}catch(e){
					//TODO handle the exception
				}
			}else{
				try{
					this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
				}catch(e){
					//TODO handle the exception
				}
			}
			
		},
		//列表头部
		headersFn(){
			this.headers = [
				{ text: '幢坐落', align: 'center', value: 'zl' },
				{ text: '操作', align: 'center nowrap', value: 'btns' }
			];
		},
		//switchExpandFn
		async switchExpandFn(item){
			let index = this.expanded.findIndex(val=>val.uuid===item.uuid);
			if(item.hList&&item.hList.length>0){
				if(!item.lpb){
					item.lpb = this.$bit.housesGroupFn(item.hList);
				}
				if(index!=-1){
					this.expanded.splice(index,index>-1?1:0);
				}else{
					if(this.singleExpand){
						this.expanded = [];
						setTimeout(()=>{
							this.expanded.push(item)
						},0)
					}else{
						setTimeout(()=>{
							this.expanded.push(item)
						},0)
					}	
				}
				await this.$loading.hide();
			}else{
				await this.$confirm('该幢下还未建户信息,请先建户!',[{text:'知道了'}])
			}
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			console.log(this.searchData)
			await this.$loading.show()
			this.tablePageData.currPageNo = 1;
			await this.getListDataFn();
		},
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if (callback) {
					callback();
				}
			});
		}, 
		//获取列表数据
		async getListDataFn(btnFn){
			let url = '';
			let getListData = {};
			if(this.$route.query.ywxh){
				url = '/getZhListByLoginUser';
				getListData={grqch:this.grInfo.dwinfo.dwqch ,ywxh: this.ywxh,...this.tablePageData,...{dqdwlb:this.grInfo.dwinfo.dwlb,llywmc:this.ywdy.hddy.llywmc}}
			}else if(this.paramData){
				url = '/getZhListByJsxmxh';
				getListData={...this.paramData,jsxmxh:this.paramData.xmData.xh ,ywxh: this.ywxh,...this.tablePageData,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}}
			}
			await this.$http.post(url, getListData,{bitload:false}).then(async res=>{
				if(this.tablePageData.currPageNo==1){
					this.listData = res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				}else{
					this.listData = [...this.listData,...res.zhList.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
				}
				this.listLoad = false;
				this.isLoad = false;
				console.log(51,this.listData)
				await this.$loading.hide();
			})	
		},
		//申请
		async applyFn(){
			await document.activeElement.blur( );
			await this.$loading.show();
			//组装数据 目前开发企业发起
			let applyData = {};
			let zhlist =  this.dealHDataFn();			
			if(zhlist.length>0&&zhlist[0].hlist.length>0){
				//20220924 取第一个房子校验validateCanDone
				await this.$http.post('/v2/business/validateCanDone', {ywxh:this.$route.query.ywxh,fwxx:[{...zhlist[0].hlist[0]}]}).then(async r=>{
					applyData = {
						businessinfo:{},
						hd:{
							ywxlxh:`${this.ywdy.ywxl[0].ywdyxh}`,
						},
						yd_f:{
							zhlist:zhlist
						},
						jd_gr:[],
						ywxh:this.ywxh
					}
					if(this.paramData){
						applyData.yd_f = {...this.paramData.xmData,...applyData.yd_f};
					}
					//添加开发企业
					if(this.$route.query.ywxh||(this.paramData&&this.paramData.xmData.dwqch)){
						let resData = null;
						let getDwInfoData = {};
						if(this.$route.query.ywxh){
							getDwInfoData = {dwqch:this.grInfo.dwinfo.dwqch,zjhm:this.grInfo.dwinfo.zjhm?this.grInfo.dwinfo.zjhm:''};
						}else if(this.paramData&&this.paramData.xmData.dwqch){
							getDwInfoData = {dwqch:this.paramData.xmData.dwqch,zjhm:this.paramData.xmData.zjhm?this.paramData.xmData.zjhm:''};
						}
						await this.$api.getDwInfo(getDwInfoData,{errorHandle:false}).then(res=>{
							resData = res?res:null;
						})
						let obj = {
							js:'开发企业',
							dwlb:'开发企业',
							dwqch: resData.dwqch,
							zjlb: resData.zjlb?resData.zjlb:'',
							zjhm: resData.zjhm?resData.zjhm:'',
							dz: resData.dz?resData.dz:'',
							lxdh: resData.lxdh?resData.lxdh:'',
							grxx:[]
						}
						if(resData&&resData.fddbr&&resData.fddbr.grqch){
							obj.grxx.push({
								grlb:'法定代表人',
								js:'法定代表人',
								grqch:resData.fddbr.grqch,
								zjhm:resData.fddbr.zjhm?resData.fddbr.zjhm:'',
								zjlb:resData.fddbr.zjlb?resData.fddbr.zjlb:'',
								lxdh:resData.fddbr.lxdh?resData.fddbr.lxdh:'',
								wxno:resData.fddbr.wxno?resData.fddbr.wxno:'',
							})
						}
						obj.grxx.push({
									grlb:'代理人',
									js:'代理人',
									dwlb:this.grInfo.dwinfo.dwlb,
									dwqch:this.grInfo.dwinfo.dwqch,
									grqch:this.grInfo.grqch,
									zjhm:this.grInfo.zjhm,
									zjlb:this.grInfo.zjlb,
									lxdh:this.grInfo.lxdh?this.grInfo.lxdh:'',
									wxno:this.grInfo.wxno?this.grInfo.wxno:'',
								})
						applyData.jd_gr.push(obj);
					}
					//添加监管银行
					if(this.paramData&&this.paramData.xmData.jgyh){
						let resData = null;
						await this.$api.getDwInfo({dwqch:this.paramData.xmData.jgyh,zjhm:''},{errorHandle:false}).then(res=>{
							resData = res?res:null;
						})
						let obj = {
							js:'监管银行',
							dwlb:'监管银行',
							dwqch: resData.dwqch,
							zjlb: resData.zjlb?resData.zjlb:'',
							zjhm: resData.zjhm?resData.zjhm:'',
							dz: resData.dz?resData.dz:'',
							lxdh: resData.lxdh?resData.lxdh:'',
							grxx:[]
						}
						if(resData&&resData.fddbr&&resData.fddbr.grqch){
							obj.grxx.push({
								grlb:'法定代表人',
								js:'法定代表人',
								grqch:resData.fddbr.grqch,
								zjhm:resData.fddbr.zjhm?resData.fddbr.zjhm:'',
								zjlb:resData.fddbr.zjlb?resData.fddbr.zjlb:'',
								lxdh:resData.fddbr.lxdh?resData.fddbr.lxdh:'',
								wxno:resData.fddbr.wxno?resData.fddbr.wxno:'',
							})
						}
						applyData.jd_gr.push(obj);
					}
					//添加监理企业
					if(this.paramData&&this.paramData.xmData.jldw){
						let resData = null;
						await this.$api.getDwInfo({dwqch:this.paramData.xmData.jldw,zjhm:''},{errorHandle:false}).then(res=>{
							resData = res?res:null;
						})
						let obj = {
							js:'监理企业',
							dwlb:'监理企业',
							dwqch: resData.dwqch,
							zjlb: resData.zjlb?resData.zjlb:'',
							zjhm: resData.zjhm?resData.zjhm:'',
							dz: resData.dz?resData.dz:'',
							lxdh: resData.lxdh?resData.lxdh:'',
							grxx:[]
						}
						if(resData&&resData.fddbr&&resData.fddbr.grqch){
							obj.grxx.push({
								grlb:'法定代表人',
								js:'法定代表人',
								grqch:resData.fddbr.grqch,
								zjhm:resData.fddbr.zjhm?resData.fddbr.zjhm:'',
								zjlb:resData.fddbr.zjlb?resData.fddbr.zjlb:'',
								lxdh:resData.fddbr.lxdh?resData.fddbr.lxdh:'',
								wxno:resData.fddbr.wxno?resData.fddbr.wxno:'',
							})
						}
						applyData.jd_gr.push(obj);
					}
					//添加施工企业
					if(this.paramData&&this.paramData.xmData.sgdw){
						let resData = null;
						await this.$api.getDwInfo({dwqch:this.paramData.xmData.sgdw,zjhm:''},{errorHandle:false}).then(res=>{
							resData = res?res:null;
						})
						let obj = {
							js:'施工企业',
							dwlb:'施工企业',
							dwqch: resData.dwqch,
							zjlb: resData.zjlb?resData.zjlb:'',
							zjhm: resData.zjhm?resData.zjhm:'',
							dz: resData.dz?resData.dz:'',
							lxdh: resData.lxdh?resData.lxdh:'',
							grxx:[]
						}
						if(resData&&resData.fddbr&&resData.fddbr.grqch){
							obj.grxx.push({
								grlb:'法定代表人',
								js:'法定代表人',
								grqch:resData.fddbr.grqch,
								zjhm:resData.fddbr.zjhm?resData.fddbr.zjhm:'',
								zjlb:resData.fddbr.zjlb?resData.fddbr.zjlb:'',
								lxdh:resData.fddbr.lxdh?resData.fddbr.lxdh:'',
								wxno:resData.fddbr.wxno?resData.fddbr.wxno:'',
							})
						}
						applyData.jd_gr.push(obj);
					}
					//申请
					//await this.$loading.hide();
					console.log('申请的数据:',applyData)
					await this.$bit.tdhzjgcfFn(applyData,this.ywdy.hddy,async ()=>{
						await this.$api.saveData(applyData).then(async res=>{
							await this.$bit.router.replace('/zjjg_create', { ywbh: res,ywxh: this.ywxh });
						})
					})
				})
				
			}else{
				await this.$loading.hide();
				await this.$confirm('请选择需要资金监管协议的房屋!',[{text:'知道了'}]);
				return false;
			}
			
		},
		//注销申请
		async applyZXFn(){
			await document.activeElement.blur( );
			await this.$loading.show();
			let applyData = {};
			let zhlist =  this.dealHDataFn();
			if(zhlist.length>0&&zhlist[0].hlist.length>0){	
				await this.$http.post('/v1/business/cxzjjgyw',{hdjdydm:zhlist[0].hlist[0].hdjdydm},{ bitload: false }).then(async res=>{
					let jd_gr_arr = [];
					let yd_f_obj = {};
					let countNum = 0;
					res.jd_gr.forEach(async val=>{
						let resData = null;
						await this.$api.getDwInfo({dwqch:val.dwqch,zjhm:''},{errorHandle:false}).then(async res1=>{
							resData = res1?res1:null;
							let lsGrxx = [];
							//法定代表人
							if(resData&&resData.fddbr&&resData.fddbr.grqch){
								lsGrxx.push({
									grlb:'法定代表人',
									js:'法定代表人',
									grqch:resData.fddbr.grqch,
									zjhm:resData.fddbr.zjhm?resData.fddbr.zjhm:'',
									zjlb:resData.fddbr.zjlb?resData.fddbr.zjlb:'',
									lxdh:resData.fddbr.lxdh?resData.fddbr.lxdh:'',
									wxno:resData.fddbr.wxno?resData.fddbr.wxno:'',
								})
							}
							//开发企业
							if((val.js=='开发企业'||val.grlb=='开发企业')&&(this.grInfo.dwinfo.dwqch==val.dwqch)){
								lsGrxx.push({
									grlb:'代理人',
									js:'代理人',
									dwlb:this.grInfo.dwinfo.dwlb,
									dwqch:this.grInfo.dwinfo.dwqch,
									grqch:this.grInfo.grqch,
									zjhm:this.grInfo.zjhm,
									zjlb:this.grInfo.zjlb,
									lxdh:this.grInfo.lxdh?this.grInfo.lxdh:'',
									wxno:this.grInfo.wxno?this.grInfo.wxno:'',
								})
							}
							jd_gr_arr.push({
								js:val.js,
								dwlb:val.dwlb,
								dwqch: resData.dwqch,
								zjlb: resData.zjlb?resData.zjlb:'',
								zjhm: resData.zjhm?resData.zjhm:'',
								dz: resData.dz?resData.dz:'',
								lxdh: resData.lxdh?resData.lxdh:'',
								grxx:lsGrxx,
							})
							countNum++;
							if(countNum == res.jd_gr.length){
								//数据组装
								yd_f_obj = res.yd_f;
								yd_f_obj.zhlist = zhlist;
								applyData = {
									businessinfo:{},
									hd:{
										zxyy:'',
										ywxlxh:`${this.ywdy.ywxl[0].ywdyxh}`,
									},
									yd_f:yd_f_obj,
									jd_gr:jd_gr_arr,
									ywxh:this.ywxh
								}
								//申请
								//await this.$loading.hide();
								console.log('申请的数据:',applyData)
								await this.$api.saveData(applyData).then(async res=>{
									await this.$bit.router.replace('/zjjg_create', { ywbh: res,ywxh: this.ywxh });
								})
							}
						})
					})
					
					
				})
			}else{
				await this.$loading.hide();
				await this.$confirm('请选择需要注销资金监管协议的房屋!',[{text:'知道了'}]);
				return false;
			}
			
		},
		//处理选择的房屋信息
		dealHDataFn(){
			let returnData = [];
			this.listData.forEach(zh=>{
				if(zh.lpb){
					let ysZh = Object.assign({},zh);
					delete ysZh.hList;
					delete ysZh.lpb;
					zh.lpb.dy.forEach(dy=>{
						dy.c.forEach(c=>{
							c.h.forEach(h=>{
								let ysH = Object.assign({},h);
								let zhIndex = returnData.findIndex(val=>{return val.zxh==zh.zxh});
								let hObj = {
									...ysH
								}
								if(h.sfyx=='1'){
									if(zhIndex>-1){
										let hIndex = returnData[zhIndex].hlist.findIndex(val=>{return val.hdjdydm==zh.hdjdydm});
										if(hIndex>-1){
											returnData[zhIndex].hlist[hIndex] = hObj;
										}else{
											returnData[zhIndex].hlist.push(hObj);
										}	
									}else{
										returnData.push({
											hlist:[hObj],
											...ysZh
										})
									}
								}else{
									if(zhIndex>-1){
										let hIndex = returnData[zhIndex].hlist.findIndex(val=>{return val.hdjdydm==zh.hdjdydm});
										if(hIndex>-1){
											returnData[zhIndex].hlist[hIndex] = hObj;
										}else{
											returnData[zhIndex].hlist.push(hObj);
										}	
									}else{
										returnData.push({
											hlist:[hObj],
											...ysZh
										})
									}
								}
							})
						})
					})
				}
			})
			
			//20200907
			//幢地上监管资金=（幢的地上户建筑面积之和-禁销地上户建筑面积之和（楼盘表未选的地上户））*地上监管资金单价。
			//幢地下监管资金=（幢的地下户建筑面积之和-禁销地下户建筑面积之和（楼盘表未选的地下户））*地上监管资金单价。
			//地下户：是指自然起始层且自然终止层<1的户。
			//地上户：是指非地下户
			//计算幢的有效地上地下面积
			returnData.forEach(zh=>{
				zh.zhDSHJZMJ = 0;
				zh.zhDXHJZMJ = 0;
				zh.zhDSwxzHJZMJ = 0;
				zh.zhDXwxzHJZMJ = 0;
				zh.hlist.forEach(h=>{
					if(((h.qsc&&+h.qsc<1)||(+h.qsc==0))&&((h.zhzhc&&+h.zhzhc<1)||(+h.zhzhc==0))){
						//地下户：是指自然起始层且自然终止层<1的户。
						zh.zhDXHJZMJ = this.$bit.bitMath.addFn(zh.zhDXHJZMJ,h.jzmj?(+h.jzmj):0);
						if(h.sfyx != '1'){
							//未选择户
							zh.zhDXwxzHJZMJ = this.$bit.bitMath.addFn(zh.zhDXwxzHJZMJ,h.jzmj?(+h.jzmj):0);
						}
					}else{
						//地上户：是指非地下户。
						zh.zhDSHJZMJ = this.$bit.bitMath.addFn(zh.zhDSHJZMJ,h.jzmj?(+h.jzmj):0);
						if(h.sfyx != '1'){
							//未选择户
							zh.zhDSwxzHJZMJ = this.$bit.bitMath.addFn(zh.zhDSwxzHJZMJ,h.jzmj?(+h.jzmj):0);
						}
					}
				})
				zh.dsmj = this.$bit.bitMath.subFn(zh.zhDSHJZMJ,zh.zhDSwxzHJZMJ);
				zh.dxmj = this.$bit.bitMath.subFn(zh.zhDXHJZMJ,zh.zhDXwxzHJZMJ);
			})
			
			let yxReturnData = [];
			returnData.forEach(zh=>{
				if(zh.hlist&&zh.hlist.length>0){
					yxReturnData.push(zh);
				}
			})
			return yxReturnData;
		},
		
	}
};
</script>

<style lang="scss" scoped>

.bit-page-container {
	position: fixed;
	top: 60px;
	padding: 0 !important;
	height: calc(100% - 60px) !important;
	width: 100%;
	height: 100%;
	box-sizing: border-box;
	overflow: hidden;
	z-index: 1;
}
.content-area {
	width: 100%;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	overflow: hidden;
}
.tip-area {
	width: 100%;
	display: flex;
	justify-content: center;
	align-items: center;
	.tip-div {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		span{
			text-align: center;
		}
	}
}
.search-area {
	width: 100%;
}
.switch-area {
	width: 100%;
	.switch-div {
		display: flex;
		justify-content: flex-end;
	}
}
.result-area {
	width: 100%;
	flex: 1;
	box-sizing: border-box;
}
.btn-area {
	width: 100%;
	.btn-tip {
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 14px;
		color: #f0ad4e;
		span {
			margin-top: 3px;
		}
	}
	.btn-div {
		display: flex;
		justify-content: center;
		align-items: center;
		.font-size-16{
			font-size: 16px;
		}
	}
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		margin-top: 6px;
		.r {
			width: 80%;
			display: flex;
			justify-content: space-between;
			align-items: center;
			flex-wrap: nowrap;
			padding: 0 8px;
			margin-bottom: 10px;
			.search-input {
				flex: 2;
				margin-right: 20px;
			}
		}
	}
}
@media screen and (max-width: 959px) {
	.search-div {
		margin-top: 6px;
		.r {
			text-align: right;
		}
	}
}

</style>
