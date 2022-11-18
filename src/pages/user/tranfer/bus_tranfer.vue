<template>
	<div class="bit-page-container" v-if="!isLoad">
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
						<template>
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template>
					</div>
				</div>
			</div>
			<!-- 切换区域 -->
			<div class="switch-area" ref="switchRef">
				<div class="switch-div" v-if="pageSetData.switchArea.show">
					<!-- <v-switch :disabled="listData.length<2" class="bit-list-switch" label="多选模式" v-model="multipleMode" @change="headersFn"></v-switch> -->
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
				disable-pagination
				disable-filtering
				disable-sort
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
				<!-- 多选 -->
				<template v-slot:item.multipleSelect="{item}">
					<template v-if="multipleMode">
						<bit-checkbox v-model="listSelectArr" :items="[{text:'',value:item.ywbh}]"></bit-checkbox>
					</template>
				</template>
				<!-- 代理/经办人 -->
				<template v-slot:item.dljbr="{item}">
					<span>{{item.dljbr}}</span>
				</template>
				<!-- 未获取到或匹配到数据 -->
				<template v-slot:no-data>
					<bit-empty tip="未获取到或匹配到数据"></bit-empty>
				</template>
				<template v-slot:no-results>
					<bit-empty tip="未获取到或匹配到数据"></bit-empty>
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
			<!-- 人员弹框 -->
			<v-dialog v-model="dialogPersonShow" persistent scrollable max-width="80%" content-class="bit_info_dialog">
				<div class="bit_dialog_info_container" ref="containerRef" style="padding: 10px 10px 0;">
					<div class="bit_dialog_info_top" style="display: flex;justify-content: center;align-items: center;padding: 0 3%;">
						<bit-input style="flex: 1;" class="search-input" v-model="personPageData.keyword" auto-grow label="" placeholder="输入全称/证件号码"></bit-input>
						<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchPersonFn">
							<v-icon size="18" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</div>
					<div class="bit_dialog_info_tabs">
						<v-data-table
							:height="(containerRefOffsetHeight-120)+'px'"
							class="bit-table-2"
							:headers="personheader"
							:items="personData"
							:mobile-breakpoint="959"
							hide-default-footer
							fixed-header
							disable-pagination
							disable-filtering
							disable-sort
							v-tablePullLoading:[listLoad]="pullLoadingFn1"
						>
						<!-- 操作 -->
						<template v-slot:item.btns="{ item }">
							<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="yjFn(item)">
								移交
								<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
						<!-- 未获取到或匹配到数据 -->
						<template v-slot:no-data>
							<bit-empty tip="未获取到数据"></bit-empty>
						</template>
						<template v-slot:no-results>
							<bit-empty tip="未获取到数据"></bit-empty>
						</template>
						</v-data-table>
					</div>
					<div class="bit_dialog_info_btn">
						<v-btn class="mb-1 ml-2 mt-1 font-size-16" large color="error" @click="dialogPersonShow = false;personPageData.keyword = ''">关闭</v-btn>
					</div>
				</div>
			</v-dialog>
		</div>
	</div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'bus_tranfer',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice},
	data() {
		return {
			nameExit,
			paramId:null,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			urlObj:{},
			searchData:{},
			pageSetData:{},
			tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			personPageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 ,//总数
				keyword:''
			},
			resultRefH:0,
			resultRefW:0,
			multipleMode:true,
			listLoad:false,
			headers:[],
			listData:[],
			personData:[],
			listSelectArr:[],
			dialogPersonShow:false,
			containerRefOffsetHeight:0,
		};
	},
	async mounted() {
		await this.init();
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
		//上拉加载人员
		async pullLoadingFn1(){
			if(!this.listLoad){
				await document.activeElement.blur();
				await this.$loading.show()
				this.listLoad = true;
				this.personPageData.currPageNo++;
				await this.getAllPersonFn();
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
			}else if(this.grInfo.dwinfo.dwlb.indexOf('审批')==-1&&this.grInfo.dwinfo.dwlb.indexOf('住建')==-1&&this.grInfo.dwinfo.dwlb.indexOf('资规')==-1&&this.grInfo.dwinfo.dwlb.indexOf('法院')==-1){
				this.searchData.grqch = this.grInfo.dwinfo.dwqch;
				this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
			}else{
				this.searchData.grqch = '';
				this.searchData.zjhm = '';
			}
			let size = Math.ceil(window.innerHeight / 50) + 2;
			console.log('pagesize', size);
			this.tablePageData.pageSize = size > 5 ? size : 5;
			await this.pageSetAreaShowFn();
			await this.headersFn();
			
			await this.getListDataFn();
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				this.pageSetAreaHeightFn();
				this.$loading.hide();
			},0)	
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
					show:true,
					keywordArr:[
						{
							label:'关键词',
							value:'keyword',
							type:'input'
						},
					]
				},
				switchArea:{
					show:true
				},
				btnArea:{
					show:true,
					tip:'请先选择业务!',
					btns:[
						{
							text:'选择移交人员',
							fn:async ()=>{
								if(this.listSelectArr.length>0){
									await this.getAllPersonFn(async()=>{
										if(this.personData.length>0){
											this.dialogPersonShow = true;
										}else{
											await this.$message.error('未获取到人员信息!');
										}
									});
								}else{
									await this.$message.warning('请选择要移交的业务!');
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
			this.listSelectArr = [];
			this.headers = [
				{ text: '', align: 'center nowrap', value: 'multipleSelect' },
				{ text: '业务编号', align: 'center nowrap', value: 'ywbh' },
				{ text: '业务', align: 'center', value: 'sjywmc' },
				{ text: '坐落', align: 'center', value: this.ywxh==19211 || this.ywxh==15786?'zzl':'zl' },
				{ text: '代理/经办人', align: 'center', value: 'dljbr' },
			];
			this.personheader =[
				{ text: '角色', align: 'center nowrap', value: 'grdwj' },
				{ text: '全称', align: 'center nowrap', value: 'grqch' },
				{ text: '证件号码', align: 'center', value: 'zjhm' },
				{ text: '联系电话', align: 'center nowrap', value: 'lxdh' },
				{ text: '操作', align: 'center nowrap', value: 'btns' },
			]
		},

		//搜索
		async searchFn(){
			await document.activeElement.blur();
			console.log(this.searchData)
			await this.$loading.show()
			this.tablePageData.currPageNo = 1;
			await this.getListDataFn();
		},
		//searchPersonFn
		async searchPersonFn(){
			await document.activeElement.blur();
			console.log(this.personPageData)
			await this.$loading.show()
			this.personPageData.currPageNo = 1;
			await this.getAllPersonFn();
		},
		
		//获取列表数据
		async getListDataFn(btnFn){
			let url = '';
			let getListData = {};
			getListData = {cxqxlb:'dw',zt:0,...this.tablePageData,...this.searchData,query: this.searchData.keyword,dqdwlb:this.grInfo.dwinfo.dwlb}
			url = '/bms/search/pageSearch';
			await this.$http.post(url, getListData,{bitload:false}).then(async res=>{
				if(this.tablePageData.currPageNo==1){
					this.listData = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.dljbr = this.dljbrFn(val); return val});
				}else{
					this.listData = [...this.listData,...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.dljbr = this.dljbrFn(val); return val})];
				}
				this.listLoad = false;
				this.isLoad = false;
				await this.$loading.hide();
			})	
		},
		
		//获取单位下人员
		async getAllPersonFn(callback){
			let url = '/organization/management/findAllPersonInDw';
			let getPersonData = {};
			getPersonData = {...this.personPageData}
			await this.$loading.show();
			await this.$http.post(url, getPersonData,{bitload:false}).then(async res=>{
				if(this.personPageData.currPageNo==1){
					this.personData = res.rows;
				}else{
					this.personData = [...this.personData,...res.rows];
				}
				await this.$loading.hide();
				setTimeout(async()=>{
					this.containerRefOffsetHeight = this.$refs.containerRef.offsetHeight;
				},0)	
				if(callback){
					callback()
				}
			}).catch(async err=>{
				await this.$loading.hide();
			})
		},
		
		//移交业务
		async yjFn(item){
			if(item.grqch&&item.zjhm){
				await this.$confirm(`确定将业务移交给${item.grqch}(${item.zjhm})?`,[
					{
						text:'取消'
					},
					{
						text:'移交',
						onPress:async()=>{
							await this.$loading.show();
							let postData = {
								ywbh:this.listSelectArr.join(','),
								yjgrxh:item.grxh,
								yjgrqch:item.grqch,
								yjzjhm:item.zjhm
							}
							await this.$http.post('/v2/business/saveBusinessTransfer', postData,{bitload:false}).then(async res=>{
								this.dialogPersonShow = false;
								await this.$message.success('移交成功!');
								await this.init();
							}).catch(async err=>{
								await this.$loading.hide();
							})
						}
					}
				])
			}else{
				await this.$message.error('人员信息错误!');
			}
		},
		//
		dljbrFn(item){
			let returnStr = '';
			if(item.xgr){
				if(item.xgr.yd_xgr){
					returnStr = item.xgr.yd_xgr.dwqch===this.grInfo.dwinfo.dwqch?`${item.xgr.yd_xgr.grqch}/${item.xgr.yd_xgr.zjhm}`:'';
				}
				if(item.xgr.jd_xgr&&!returnStr){
					returnStr = item.xgr.jd_xgr.dwqch===this.grInfo.dwinfo.dwqch?`${item.xgr.jd_xgr.grqch}/${item.xgr.jd_xgr.zjhm}`:'';
				}
			}
			return returnStr;
		}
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
