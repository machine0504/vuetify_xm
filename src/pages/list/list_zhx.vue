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
				<div class="search-div" :class="{'two-rows': ywxh == '15926' || ywxh == '16196'}">
					<div class="r" v-if="pageSetData.searchArea.show">
						<template>
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" req :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
							<div class="btn-right">
								<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
									<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
									搜索
								</v-btn>
								<v-btn v-if="ywxh == '15926'||ywxh == '16196'" class="mb-1 ml-2 mt-1" color="primary" @click="initsearchFn">
									
									重置
								</v-btn>
							</div>
						</template>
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
				:single-expand = "singleExpand"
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
				<!-- 权利人 -->
				<template v-slot:item.qlr="{item}">
					<template >
						<span>{{item.grqch?item.grqch:item.dwqch}}</span>
					</template>
				</template>
				<template v-slot:item.zl="{ item }">
					<template v-if="item.sjywmc.indexOf('期房限制')!=-1">
						<span >{{item.zl}}</span>
						<span v-if="item.hcount>1">共{{item.ts}}套</span>
					</template>
					<template v-else>
						<span >{{item.zl}}</span>
					</template>
				</template>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<template v-if="item.llywmc&&item.llywmc.indexOf('测绘成果备案')!=-1 &&versionType.indexOf('北海')>=0">
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="lpbFn(item)">
							楼盘表
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-else-if="item.llywmc&&item.llywmc.indexOf('经纪服务合同网签')>=0 ">
						<v-btn v-if="ywdy.sjywmc.indexOf('注销')>=0" class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="applyjjht(item)">
							注销
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
						<v-btn v-if="ywdy.sjywmc.indexOf('变更')>=0" class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="applyjjht(item)">
							变更
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-else-if="item.llywmc&&item.llywmc.indexOf('存量房房源核验')>=0 ">
						<v-btn  class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="applyFyhy(item)">
							注销
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-else-if="item.llywmc&&(item.llywmc.indexOf('测绘成果备案')!=-1 || item.llywmc.indexOf('资金名录关联')!=-1)">
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="chcgzxFn(item)">
							注销
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-else-if="versionType.indexOf('北海')>=0&&(item.sjywmc.indexOf('期房买卖')!=-1 ||item.sjywmc.indexOf('现房买卖')!=-1)">
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="beihaiapply(item)">
							注销
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<template v-else-if="versionType.indexOf('北海')>=0&&(item.sjywmc.indexOf('房屋租赁备案')!=-1)">
						<template v-if="ywdy.hddy.sjywmc.indexOf('房屋租赁备案变更')!=-1">
							<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="beihaiapply(item)">
								变更
								<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
						<template v-if="ywdy.hddy.sjywmc.indexOf('房屋租赁备案注销')!=-1">
							<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="beihaiapply(item)">
								注销
								<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
					</template>
					<template v-else-if="item.llywmc.indexOf('商品房资金监管协议')!=-1 ||item.llywmc.indexOf('期房限制备案')!=-1 ">
						<template v-if="ywdy.hddy.sjywmc.indexOf('商品房资金监管协议变更')!=-1">
							<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="beihaiapply(item)">
								变更
								<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
						<template v-else-if="ywdy.hddy.sjywmc.indexOf('期房限制备案变更')!=-1">
							<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="beihaiapply(item)">
								变更
								<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
						<template v-else>
							<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="lpbFn(item)">
							    楼盘表
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
						</template>
					</template>
					<template v-else>
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="lpbFn(item)">
							楼盘表
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					
				</template>
				<!-- 楼盘表 -->
				<template v-slot:expanded-item="{ headers, item }">
					<td :colspan="headers.length" class="py-3 px-3 pt-2">
						<template v-for="(zh,index) in item.lpbData">
							<div  :key="'lpb_index_'+index">
								<lpb :jzhwzht="item.jzhwzht" :showSelectMs="selectMs" :hddy="ywdy.hddy" :data="zh.lpb" :zl="zh.zl" :height="+resultRefH - 150" :width="resultRefW - 24" ref="lpb"></lpb>
							</div>
						</template>
					</td>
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
		</div>
	</div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_zhx',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice,lpb},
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
			singleExpand:true,
			xmmc:'',
			dialogShow:false,
			dialogData:{},
			tipzd:[],
			selectYWBH:'',
			selectMs:false,
		};
	},
	async mounted() {
		if (this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			await this.init();
		}else{
			this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
			return false;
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
			if(this.versionType.indexOf('盐城')<0){
				this.selectMs = true
			}
			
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
					show:true,
					keywordArr:[
						{
							label:'坐落',
							value:'zl',
							type:'input'
						},
					]
				},
				switchArea:{
					show:false
				},
				btnArea:{
					show:true,
					tip:'',
					btns:[
						{
							text:(this.ywxh==19211||this.ywxh==16921||this.ywxh==820445 ||this.ywxh==820485||this.ywxh==820680)?'变更':'注销',
							fn:async ()=>{
								await this.applyFn();
							}
						}
					]
				}
			}
			if(this.ywxh == '15926'||this.ywxh == '16196'){
				this.pageSetData.searchArea = {
					show:true,
					keywordArr:[
					    {
							label:'业务编号',
							value:'query',
							type:'input'
						},
						{
							label:'查封/延期来文字号',
							value:'jyywzmzshm',
							type:'input'
						},
						{
							label:'执行人/被执行人',
							value:'dwqch',
							type:'input'
						},
						{
							label:'坐落',
							value:'zl',
							type:'input'
						},
					]
				}
			}else if(this.ywxh == '18431'){
				this.pageSetData.searchArea = {
					show:true,
					keywordArr:[
					    {
							label:'业务编号',
							value:'query',
							type:'input'
						},
						{
							label:'查封/延期来文字号',
							value:'jyywzmzshm',
							type:'input'
						},
					
					]
				}
				this.pageSetData.btnArea.show = false;
			} else if(this.ywxh == '80420'){
                this.pageSetData.searchArea = {
					show:true,
					keywordArr:[
					    {
							label:'业务编号',
							value:'query',
							type:'input'
						},
						{
							label:'坐落',
							value:'zl',
							type:'input'
						},
					],
				}
				this.pageSetData.btnArea = {
					show:false,
				}
			} else if (this.ywxh == '820723'){
				this.pageSetData.searchArea = {
					show:true,
					keywordArr:[
						{
							label:'出租方/承租方',
							value:'grqch',
							type:'input'
						},
						{
							label:'坐落',
							value:'zl',
							type:'input'
						},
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
				{ text: '序号', align: 'center nowrap', value: 'xh' },
				{ text: '业务编号', align: 'center nowrap', value: 'ywbh' },
				{ text: '业务', align: 'center', value: 'sjywmc' },
				{ text: '坐落', align: 'center', value: this.ywxh==19211 || this.ywxh==15786?'zzl':'zl' },
				{ text: '操作人', align: 'center', value: 'cjrmc' },
				{ text: '操作', align: 'center nowrap', value: 'btns' },
			];
			if(this.ywxh == '15926'||this.ywxh == '16196'||this.ywxh == '18431'){
				this.headers = [
					{ text: '业务编号', align: 'center nowrap', value: 'ywbh' },
					{ text: '业务细类名称', align: 'center', value: 'ywxlmc' },
					{ text: '坐落', align: 'center', value: this.ywxh==19211 || this.ywxh==15786?'zzl':'zl' },
					{ text: '限制文号', align: 'center', value: 'jyywzmzshm' },
					{ text: '限制方', align: 'center', value: 'dwqch' },
					{ text: '被限制方', align: 'center', value: 'bzxrdwqch' },
					{ text: '操作人', align: 'center', value: 'cjrmc' },
					{ text: '操作', align: 'center nowrap', value: 'btns' },
				];
			}else if(this.ywxh == '820445' || this.ywxh == '820485'){
				this.headers = [
					{ text: '序号', align: 'center nowrap', value: 'xh' },
					{ text: '业务编号', align: 'center nowrap', value: 'ywbh' },
					{ text: '业务', align: 'center', value: 'sjywmc' },
					{ text: '业务细类', align: 'center', value: 'ywxlmc' },
					{ text: '坐落', align: 'center', value: this.ywxh==19211 || this.ywxh==15786?'zzl':'zl' },
					{ text: '操作人', align: 'center', value: 'cjrmc' },
					{ text: '操作', align: 'center nowrap', value: 'btns' },
				];
			}
		},
		//switchExpandFn
		async switchExpandFn(item,callback){
			let index = this.expanded.findIndex(val=>val.uuid===item.uuid);
			if(index!=-1){
				this.expanded.splice(index,index>-1?1:0);
				this.selectYWBH ='';
			}else{
				if(this.singleExpand){
					if(this.expanded&&this.expanded.length>0){
						this.expanded.forEach(val=>{
							val.lpbData.forEach(data=>{
								//初始化选中状态
								data.lpb.sfyx = false;
								data.lpb.dy.forEach(dy=>{
									dy.sfyx = '0'
									dy.c.forEach(c=>{
										c.sfyx = '0'
										c.h.forEach(h=>{
											try{
                                                h.sfyx = '0'
											}catch(e){
												
											}
										})
									})
								})
							})
						})
					}
					this.expanded = [];
					setTimeout(()=>{
						this.expanded.push(item)
					},0)
					this.selectYWBH = item.ywbh;
				}else{
					setTimeout(()=>{
						this.expanded.push(item)
					},0)
					this.selectYWBH = item.ywbh;
				}	
			}
			await this.$loading.hide();
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			console.log(this.searchData)
			await this.$loading.show()
			this.tablePageData.currPageNo = 1;
			await this.getListDataFn();
		},
		initsearchFn(){
			this.tablePageData.currPageNo = 1;
			this.listData = []
			this.searchData = {}
			this.searchFn()
		},
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
			  this.ywdy = res;
			  if (this.ywdy.ywxl.length == 0) {
			    this.ywdy.ywxl.push(this.ywdy.hddy);
			  }
				if(this.ywdy.hddy.llywmc.indexOf('存量房房源核验注销')!=-1 ||this.ywdy.hddy.llywmc.indexOf('测绘成果备案')!=-1 || this.ywdy.hddy.llywmc.indexOf('资金名录关联')!=-1 || this.ywdy.hddy.llywmc.indexOf('商品房资金监管协议变更')!=-1 || this.ywdy.hddy.llywmc.indexOf('房屋租赁备案变更')!=-1){
					this.pageSetData.btnArea.show = false;
				}
				if(this.ywdy.hddy.llywmc.indexOf('测绘成果备案')!=-1&&this.versionType.indexOf('北海')>=0){
					this.pageSetData.btnArea.show = true;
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
			getListData = {...this.tablePageData,ywdyxh:this.ywxh,...this.searchData,dqdwlb:this.grInfo.dwinfo.dwlb,llywmc:this.ywdy.hddy.llywmc}
			getListData.dwqch = this.grInfo.dwinfo.dwqch
			getListData.dwzjhm = this.grInfo.dwinfo.zjhm
			getListData.grqch = this.grInfo.grqch
			getListData.zjhm = this.grInfo.zjhm
			url = '/business/unite/handlerList';
			if(this.versionType.indexOf('北海')>=0&&this.ywdy.hddy.sjywmc=='期房限制备案注销'){
				delete getListData.grqch
				delete getListData.zjhm
                url ='/bms/search/handlerListWithAggs'
			}
			
			await this.$http.post(url, getListData,{bitload:false}).then(async res=>{
				if(this.versionType.indexOf('北海')>=0&&this.ywdy.hddy.sjywmc=='期房限制备案注销'){
					res = res.data
				}
				if(this.tablePageData.currPageNo==1){
					this.listData = res.rows.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				}else{
					this.listData = [...this.listData,...res.rows.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
				}
				this.listLoad = false;
				this.isLoad = false;
				console.log(50,this.listData)
				//去除有房家庭字样
				this.listData.forEach(v=>{
					if(v.dwqch){
						v.dwqch=v.dwqch.replace(/有房家庭/g,'')
					}
					if(v.bzxrdwqch){
						v.bzxrdwqch=v.bzxrdwqch.replace(/有房家庭/g,'')
					}
				})
				console.log(51,this.listData)
				await this.$loading.hide();
			})	
		},
		//楼盘表
		async lpbFn(item){
			console.log(item)
			//查询业务
			await this.$loading.show();
			if(item.lpbData){
				this.switchExpandFn(item);
			}else{
				await this.$http.post('/business/unite/ywfwList',{ywbh:item.ywbh},{bitload:false}).then(async res=>{
					item.lpbData = [];
					 res.zhlist.forEach(zh=>{
						 zh.lpb = this.$bit.housesGroupFn(zh.hlist);
						 item.lpbData.push(zh);
					 })
					this.switchExpandFn(item);
				})
			}
			
		},
		//处理选择的房屋信息
		dealHDataFn(data){
			let returnData = [];
			data.dy.forEach(dy=>{
				dy.c.forEach(c=>{
					c.h.forEach(h=>{
						let ysH = Object.assign({},h);
						let hObj = {
							...ysH
						}
						if(h.sfyx=='1'){
							returnData.push(hObj)
						}
					})
				})
			})
			return returnData;
		},
		//期房买卖注销直接申请
		beihaiapply(item){
			this.$loading.show()
			this.selectYWBH = item.ywbh
			this.$api.queryDetailData({ ywbh: this.selectYWBH}).then(async res=>{
				this.$loading.show()
				let postData = {
					hd:{
						zxyy:'',
						ywxlxh:this.ywdy.ywxl[0].ywdyxh,
						//租赁数据
						zlmj:res.hd.zlmj,
						zlbw:res.hd.zlbw,
						yzj:res.hd.yzj,
						nzj:res.hd.nzj,
						zhyt:res.hd.zhyt,
						ywxlxh:18445
					},
					jd_f:null,
					yd_f:null,
					jd_gr:[],
					jd_ql:res.jd_ql,
					yd_gr:[],
					yd_ql:res.yd_ql,
					ssywbh:this.selectYWBH
				}
				if(res.yd_f&&res.yd_f.zhlist&&res.yd_f.zhlist.length>0&&res.yd_f.zhlist[0].hlist&&res.yd_f.zhlist[0].hlist.length>0){
					postData.yd_f = {...res.yd_f};
				}
				if(res.jd_f&&res.jd_f.zhlist&&res.jd_f.zhlist.length>0&&res.jd_f.zhlist[0].hlist&&res.jd_f.zhlist[0].hlist.length>0){
					postData.jd_f = {...res.jd_f};
				}

				//删除代理人
				if(res.jd_gr&&res.jd_gr.length>0){
					postData.jd_gr = res.jd_gr.filter(gr=>{
						gr.grxx?gr.grxx = gr.grxx.filter(g=>{return ((g.grlb&&g.grlb.indexOf('代理')==-1)||(g.js&&g.js.indexOf('代理')==-1))}):'';
						return ((gr.grlb&&gr.grlb.indexOf('代理')==-1)||!gr.grlb);
					});
				}
				if(res.yd_gr&&res.yd_gr.length>0){
					postData.yd_gr = res.yd_gr.filter(gr=>{
						gr.grxx?gr.grxx = gr.grxx.filter(g=>{return ((g.grlb&&g.grlb.indexOf('代理')==-1)||(g.js&&g.js.indexOf('代理')==-1))}):'';
						return ((gr.grlb&&gr.grlb.indexOf('代理')==-1)||!gr.grlb);
					});
				}
				if(this.ywdy.hddy.sjywmc=='期房限制备案变更'){
                  try {
					postData.hd.scxzxjfwrq = res.hd.xzxjfwrq
					postData.hd.scxzwh = res.jd_ql.xzq[0].jyywzmzshm
					postData.yd_ql.xzq.forEach(ql=>{
						ql.sm = ''
						ql.jyywzmzshm = ''
					})
					postData.jd_ql.xzq.forEach(ql=>{
						ql.sm = ''
						ql.jyywzmzshm = ''
					})
					
				  } catch (error) {
					
				  }
				}
				
				if(this.$bit.isYDFn(postData,this.ywdy.hddy)=='是'&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
					postData = this.$bit.addDLRFn(postData, this.ywdy.hddy, 'yd');
				}
				if(this.$bit.isJDFn(postData,this.ywdy.hddy)=='是'&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
					postData = this.$bit.addDLRFn(postData, this.ywdy.hddy, 'jd');
				}
				if(this.versionType.indexOf('北海')>=0){
					postData.zjr = res.zjr.filter(item=>{
						return item.zjrlb == '将登代理人' || item.zjrlb == '已登代理人'
					})
				}
				this.$loading.show()
				this.$bit.saveFn(postData,this.ywdy.hddy,this.ywxh,'').then(res1=>{
					this.$loading.hide();
					this.$message.success('业务生成成功!');
					this.goDetailFn({...this.ywdy.hddy,...{ywbh:res1}})
				})
				await this.$loading.hide();
			})
			
		},
		//申请业务
		async applyFn(){
			await this.$loading.show();
			let selectHArr = [];
			let zhlist = [];
			this.expanded.forEach(data=>{
				if(data.lpbData&&data.lpbData.length>0){
					data.lpbData.forEach(lpbData=>{
						let lsObj = {...lpbData,hlist:[],lpb:{}};
						selectHArr.push(...this.dealHDataFn(lpbData.lpb));
						lsObj.hlist.push(...this.dealHDataFn(lpbData.lpb));
						zhlist.push(lsObj)
					})
				}
			})
			let postZhlist = [];
			zhlist.forEach(zh=>{
				if(zh&&zh.hlist&&zh.hlist.length>0){
					postZhlist.push(zh);
				}
			})
			if(this.ywdy.hddy.sjywmc == '期房限制备案注销'&&this.versionType.indexOf('北海')>=0){
                zhlist = zhlist.filter(zh=>{return zh.hlist.length>0})
			}
			//console.log(this.expanded,selectHArr,zhlist,this.selectYWBH)
			if(selectHArr.length>0){
				await this.$api.queryDetailData({ ywbh: this.selectYWBH}).then(async res=>{
					let postData = {
						hd:{
							zxyy:'',
							ywxlxh:this.ywdy.ywxl[0].ywdyxh
						},
						businessinfo:{
							sfhhmzrc:res.businessinfo&&res.businessinfo.sfhhmzrc?res.businessinfo.sfhhmzrc:'',
							gjjtqje:res.businessinfo&&res.businessinfo.gjjtqje?res.businessinfo.gjjtqje:'',
							btje:res.businessinfo&&res.businessinfo.btje?res.businessinfo.btje:'',
						},
						jd_f:null,
						yd_f:null,
						jd_gr:[],
						jd_ql:res.jd_ql,
						yd_gr:[],
						yd_ql:res.yd_ql,
						ssywbh:this.selectYWBH
					}
					if( this.versionType.indexOf('北海')>=0&&this.ywdy.hddy.sjywmc.indexOf('测绘成果备案注销')>=0){
                        postData.yd_f = res.yd_f
					}else if(res.yd_f&&res.yd_f.zhlist&&res.yd_f.zhlist.length>0&&res.yd_f.zhlist[0].hlist&&res.yd_f.zhlist[0].hlist.length>0){
						postData.yd_f = {...res.yd_f,zhlist:postZhlist};
					}

					if(res.jd_f&&res.jd_f.zhlist&&res.jd_f.zhlist.length>0&&res.jd_f.zhlist[0].hlist&&res.jd_f.zhlist[0].hlist.length>0){
						postData.jd_f = {...res.jd_f,zhlist:postZhlist};
					}
					//删除代理人
					if(this.versionType.indexOf('北海')>=0&&this.ywdy.hddy.sjywmc.indexOf('现售许可注销')>=0){
						postData.jd_gr = res.jd_gr
					}else if(res.jd_gr&&res.jd_gr.length>0){
						postData.jd_gr = res.jd_gr.filter(gr=>{
							gr.grxx?gr.grxx = gr.grxx.filter(g=>{return ((g.grlb&&g.grlb.indexOf('代理')==-1)||(g.js&&g.js.indexOf('代理')==-1))}):'';
							return ((gr.grlb&&gr.grlb.indexOf('代理')==-1)||!gr.grlb);
						});
					}
					if(res.yd_gr&&res.yd_gr.length>0){
						postData.yd_gr = res.yd_gr.filter(gr=>{
							gr.grxx?gr.grxx = gr.grxx.filter(g=>{return ((g.grlb&&g.grlb.indexOf('代理')==-1)||(g.js&&g.js.indexOf('代理')==-1))}):'';
							return ((gr.grlb&&gr.grlb.indexOf('代理')==-1)||!gr.grlb);
						});
					}
					//添加代理人
					if(this.ywdy.hddy.sjywmc=='商品房资金监管协议注销'){
						postData.jd_gr.forEach(val=>{
							if(val.dwqch===this.grInfo.dwinfo.dwqch){
								val.grxx.push({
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
						})
					}else{
						if(this.$bit.isYDFn(postData,this.ywdy.hddy)=='是'&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
							postData = this.$bit.addDLRFn(postData, this.ywdy.hddy, 'yd');
						}
						if(this.$bit.isJDFn(postData,this.ywdy.hddy)=='是'&&this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
							postData = this.$bit.addDLRFn(postData, this.ywdy.hddy, 'jd');
						}
					}
					//价格变更业务需要置空jd_ql带过来的上手价格(第一次导出的价格变更excel变更后价格需要为空)
					if(this.ywdy.hddy.sjywmc.indexOf('价格备案变更') != -1){
						postData.jd_ql.syq.forEach(item=>{
							item.cjjg=null;
							item.pgjg=null;
							item.sfkje=null;
							item.sm=null;
						})
					}
					
					//生成业务
					console.log('申请数据：',postData)	
					if(this.ywxh==820445 || this.ywxh==820485){//价格备案变更校验房屋是否有在办理
						this.$http.post("/v2/business/validateCanDone", postData).then(res => {
							this.$bit.saveFn(postData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
								await this.$loading.hide();
								await this.$message.success('业务生成成功!');
								await this.goDetailFn({...this.ywdy.hddy,...{ywbh:res1}})
							})
						});
					}else{
						await this.$bit.saveFn(postData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
							await this.$loading.hide();
							await this.$message.success('业务生成成功!');
							await this.goDetailFn({...this.ywdy.hddy,...{ywbh:res1}})
						})
					}
					await this.$loading.hide();
				})
			}else{
				await this.$loading.hide();
				await this.$message.warning('请先选择房屋!');
			}
			
		},
		applyFyhy(item){
			let obj = item
			if(this.grInfo.dqdwlb == '有房家庭'){
			this.$confirm('该业务完成后，房源核验码失效、房源信息从北海市房地产交易管理网下架',[{text:'取消',onPress:async()=>{this.$loading.hide()}},{text:'确定',onPress:async()=>{  this.applyjjht(obj)}}])
			}else{
			this.applyjjht(obj)
			}
		},
		applyjjht(item){
            this.$loading.show();
			this.$api.queryDetailData({ ywbh: item.ywbh }).then(res=>{
				let postData = {
					hd:{
						zxyy:'',
						ywxlxh:this.ywdy.ywxl[0].ywdyxh
					},
					jd_f:res.jd_f,
					yd_f:res.yd_f,
					jd_gr:res.jd_gr,
					jd_ql:res.jd_ql,
					yd_gr:res.yd_gr,
					yd_ql:res.yd_ql,
					ssywbh:item.ywbh,
					glywbh:item.ywbh,
				}
				
				if(this.ywdy.hddy.sjywmc == '存量房房源核验注销'){
					postData.businessinfo = {
						fyfbwtnr:res.businessinfo.fyfbwtnr,
						fyfbqlnr:res.businessinfo.fyfbqlnr,
						fyfbfyxq:res.businessinfo.fyfbfyxq,

					}
					//对应改成出租注销
					if(res.hd.ywxlxh!='80610'){
						postData.hd.ywxlxh = 80615
					}
					if(res.zjr&&res.zjr.length&&res.zjr.length>0){
						postData.zjr = res.zjr
						postData.zjr[0].grqch = this.grInfo.grqch
						postData.zjr[0].zjhm = this.grInfo.zjhm
						postData.zjr[0].lxdh = this.grInfo.lxdh
					}
					
				}
				this.$loading.show();
				this.$bit.saveFn(postData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
					await this.$loading.hide();
					await this.$message.success('业务生成成功!');
					await this.goDetailFn({...this.ywdy.hddy,...{ywbh:res1}})
				})
			})
			
			
		},
		//测绘成果备案注销 生成业务
		async chcgzxFn(item){
			await this.$loading.show();
			await this.$api.queryDetailData({ ywbh: item.ywbh }).then(async res=>{
				let postData = {
					hd:{
						zxyy:'',
						ywxlxh:this.ywdy.ywxl[0].ywdyxh
					},
					jd_f:res.jd_f,
					yd_f:res.yd_f,
					jd_gr:res.jd_gr,
					jd_ql:res.jd_ql,
					yd_gr:res.yd_gr,
					yd_ql:res.yd_ql,
					ssywbh:item.ywbh,
					glywbh:item.ywbh
				}
				//生成业务
				console.log('申请数据：',postData)	
				this.$loading.show();
				await this.$bit.saveFn(postData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
					await this.$loading.hide();
					await this.$message.success('业务生成成功!');
					await this.goDetailFn({...this.ywdy.hddy,...{ywbh:res1}})
				})
				await this.$loading.hide();
			})
			/* if(item.llywmc&&item.llywmc.indexOf('测绘成果备案')!=-1){ //测绘备案注销生成业务
				
			}else{//资金名录关联生成业务
				
			} */
			
		},
		//详情
		async goDetailFn(item) {
			if(item.llywmc.indexOf('测绘成果备案') != -1){
			  this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh,ywxh: this.ywxh });
			}else{
				if(item.llywmc.indexOf('资金监管节点核定')!=-1){
					this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if (item.llywmc.indexOf('存量房房源核验注销') != -1) {
					this.$bit.router.push('/detail_ydfyfb', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if (item.llywmc.indexOf('资金名录关联') != -1) {
					this.$bit.router.push('/zjjg_directory_relation', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if (item.llywmc.indexOf('存量房资金监管') != -1) {
					this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if(item.llywmc.indexOf('资金监管协议')!=-1){
					this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if(item.llywmc.indexOf('资金监管收款')!=-1){
					this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if (item.llywmc.indexOf('存量房经纪服务合同网签新建') >=0) {
					this.$bit.router.push('/detail_jjjgwt', { ywbh: item.ywbh, ywxh: item.hddyxh })
				}else if(item.llywmc.indexOf('资金监管付款')!=-1){
					this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if(item.llywmc.indexOf('宗地更正') != -1||item.llywmc.indexOf('幢更正') != -1||item.llywmc.indexOf('项目更正') != -1){
		                        await this.$loading.hide()
							this.$bit.router.push('/detail_gengzheng', { ywbh: item.ywbh, ywxh: this.ywxh });
				}
				else if (item.llywmc.indexOf('预售许可') != -1) {
					if(item.sjywmc.indexOf('单位管理')!=-1){
		                     	await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: this.ywxh });
					}else if(item.sjywmc.indexOf('价格会商')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: this.ywxh });
					}else if(item.sjywmc.indexOf('价格再会商')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: this.ywxh });
					}
					else if(item.sjywmc.indexOf('项目管理')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: this.ywxh });
					}else if(item.sjywmc.indexOf('进度勘察')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: this.ywxh });
					}else if(item.sjywmc.indexOf('预售许可变更')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detailYuShou_bg', { ywbh: item.ywbh, ywxh: this.ywxh });
					}
					else{
		                    	this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: this.ywxh });
					}
				}else if (item.llywmc.indexOf('预售方案') != -1) {
					 await this.$loading.hide();
					this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if (item.llywmc.indexOf('价格备案') != -1) {
					 await this.$loading.hide();
					this.$bit.router.push('/detail_ysjgba', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if (item.llywmc.indexOf("现售备案注销") != -1) {
				  this.$bit.router.push('/bhxsba_xq', { ywbh: item.ywbh, ywxh: this.ywxh });
				}else if (item.llywmc.indexOf('建设进度查勘') != -1) {
					this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: this.ywxh });
				} else if (item.llywmc.indexOf('幢价格会商') != -1) {
					this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: this.ywxh });
				} else if (item.llywmc.indexOf('房源委托注销') != -1) {
					this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: this.ywxh });
				}  else if (item.llywmc.indexOf('房源发布注销') != -1) {
					this.$bit.router.push('/detail_clf_fb_delete', { ywbh: item.ywbh, ywxh: this.ywxh });
				} 
				 else if (item.llywmc.indexOf('现售许可') != -1) {
					this.$bit.router.push('/detailXian_Shou', { ywbh: item.ywbh, ywxh: this.ywxh });
				} else if(item.llywmc.indexOf("房源委托")!=-1){
					if(item.zl==null){
					    await this.$loading.hide();
		                    this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: this.ywxh});
					}else{
		                    this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh,ywxh: this.ywxh });
					}
				}else {
					if (this.$bit.isStaffFn(item,item)==='是') {
						this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: this.ywxh });
					} else if (((item.xgrdwjs&&item.xgrdwjs.indexOf('经纪企业') != -1)||(item.xgr&&item.xgr.yd_xgr&&item.xgr.yd_xgr.dwlb.indexOf('经纪企业') != -1)) && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
						if(this.versionType.indexOf('重庆')!=-1){
		                        this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: this.ywxh });
						}else{
		                        this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: this.ywxh });
						}
					} else if (item.llywmc.indexOf('现房') != -1) {
						this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: this.ywxh });
					} else if (item.llywmc.indexOf('期房') != -1) {
						this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: this.ywxh });
					} else if (item.llywmc.indexOf('存量房') != -1) {
						if(this.versionType.indexOf('重庆')!=-1){
							if(item.sjywmc.indexOf('抵(抵押)') >0){
		                            this.$bit.router.push('/detail_diya', { ywbh: item.ywbh, ywxh: this.ywxh });
							}else{
								this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: this.ywxh });
							}
						}else{
		                        this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: this.ywxh });
						}
						
					} else {
						this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: this.ywxh });
					}
				}
			}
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
	.search-div.two-rows {
		.r {
			justify-content: flex-start;
			flex-wrap: wrap;
			.search-input {
				flex: 0 0 calc(50% - 30px);
				margin-right: 20px;
				margin-bottom: 15px;
			}
		}
	}
	.btn-right {
		width: 100%;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		margin-top: -10px;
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
