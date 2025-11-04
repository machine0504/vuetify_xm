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
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" req :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
							<v-btn v-if="ywxh == '15926'" class="mb-1 ml-2 mt-1" color="primary" @click="initsearchFn">
								重置
							</v-btn>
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
					<template >
						<v-btn v-if="ywdy.hddy.sjywmc=='测绘成果备案变更'||ywdy.hddy.sjywmc=='现售备案注销'||ywdy.hddy.sjywmc=='现售备案变更'" class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="lpbFn(item)">
							楼盘表
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
						<v-btn v-else class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="apply(item)">
							变更
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
				</template>
				<!-- 楼盘表 -->
				<template v-slot:expanded-item="{ headers, item }">
					<td :colspan="headers.length" class="py-3 px-3 pt-2">
						<template v-for="(zh,index) in item.lpbData">
							<div  :key="'lpb_index_'+index">
								<lpb :jzhwzht="item.jzhwzht" :hddy="ywdy.hddy" :data="zh.lpb" :zl="zh.zl" :height="+resultRefH - 150" :width="resultRefW - 24" ref="lpb"></lpb>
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
	name: 'list_ywbh_bg',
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
			selectYWBH:''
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
			await this.$loading.show();
			this.isLoad = true;
			this.listLoad = true;
			if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
				this.searchData.grqch = this.grInfo.grqch;
				this.searchData.zjhm = this.grInfo.zjhm;
			}else if(this.grInfo.dwinfo.dwlb.indexOf('审批')==-1&&this.grInfo.dwinfo.dwlb.indexOf('有房单位')==-1&&this.grInfo.dwinfo.dwlb.indexOf('住建')==-1&&this.grInfo.dwinfo.dwlb.indexOf('资规')==-1&&this.grInfo.dwinfo.dwlb.indexOf('法院')==-1){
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
							text:(this.ywxh==820645||this.ywxh==16514)?'变更':'注销',
							fn:async ()=>{
								if(this.ywxh == '16514'){
									this.apply()
								}else{
									this.zxapply()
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
				{ text: '序号', align: 'center nowrap', value: 'xh' },
				{ text: '业务编号', align: 'center nowrap', value: 'ywbh' },
				{ text: '业务', align: 'center', value: 'sjywmc' },
				{ text: '坐落', align: 'center', value: this.ywxh==19211 || this.ywxh==15786?'zzl':'zl' },
				{ text: '操作', align: 'center nowrap', value: 'btns' },
			];
		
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
											h.sfyx = '0'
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
			url = '/business/unite/handlerList';
			if(this.versionType.indexOf('北海')>=0&&this.ywdy.hddy.sjywmc=='期房限制备案注销'){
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
	    //测绘成果备案变更业务生成
	    apply(){
			this.$loading.show()
	        let selectywbh = ''
			this.$loading.show()
			let selectHArr = [];
			let zhlist = [];
			this.expanded.forEach(data=>{
				if(data.lpbData&&data.lpbData.length>0){
					data.lpbData.forEach(lpbData=>{
						let lsObj = {...lpbData,hlist:[],lpb:{}};
						selectHArr.push(...this.dealHDataFn(lpbData.lpb));
						lsObj.hlist.push(...this.dealHDataFn(lpbData.lpb));
						zhlist.push(lsObj)
						if(selectHArr.length>0){
							selectywbh = data.ywbh
						}
					})
				}
			})
			let postZhlist = [];
			zhlist.forEach(zh=>{
				if(zh&&zh.hlist&&zh.hlist.length>0){
					postZhlist.push(zh);
				}
			})
			if(selectHArr.length<=0){
				this.$loading.hide();
				this.$message.warning('请先选择房屋!');
				return false
			}
			this.$api.queryDetailData({ ywbh: selectywbh}).then(res=>{
                let info = {
					hd:{ssywbh:selectywbh},
					jsxm:{},
					kfqy:{},
					ywxh:this.ywxh,
					zh:{
						qf:[]
					}
				}
				info.jsxm = { ...res.jd_f}
				info.kfqy = {...res.jd_gr[0]},
				info.zh.qzh = {...res.jd_f.zhlist[0]}
				res.jd_f.zhlist[0].hlist.forEach(item=>{
					postZhlist[0].hlist.forEach(h=>{
						if(item.zl == h.zl){
							info.zh.qf.push(item)
						}
					})
				})
				this.$http.post('/v2/business/saveChbgData',info,{bitload:false}).then(async res1=>{
						await this.$message.success('业务生成成功!');
						await this.$bit.router.push('detail_chbg',{ywxh:this.ywxh,ywbh:res1});
					})
				
			})
		},
		//现售备案注销
		zxapply(){
			let selectywbh = ''
			this.$loading.show()
			let selectHArr = [];
			let zhlist = [];
			this.expanded.forEach(data=>{
				if(data.lpbData&&data.lpbData.length>0){
					data.lpbData.forEach(lpbData=>{
						let lsObj = {...lpbData,hlist:[],lpb:{}};
						selectHArr.push(...this.dealHDataFn(lpbData.lpb));
						lsObj.hlist.push(...this.dealHDataFn(lpbData.lpb));
						zhlist.push(lsObj)
						if(selectHArr.length>0){
							selectywbh = data.ywbh
						}
					})
				}
			})
			let postZhlist = [];
			zhlist.forEach(zh=>{
				if(zh&&zh.hlist&&zh.hlist.length>0){
					postZhlist.push(zh);
				}
			})
			if(selectHArr.length<=0){
				this.$loading.hide();
				this.$message.warning('请先选择房屋!');
				return false
			}
			//bhxsba_xq
			this.$http.post('/v2/business/queryXfData', { ywbh: selectywbh }, { bitload: false }).then(res=>{
				let data = {}
				data.hd = {
					ssywbh:selectywbh
				}
				data.ywxh = this.ywxh
				data.jsxm = res.jsxm
				data.kfqy = res.kfqy
				data.zh = res.zh
				data.zh = {
					qf :res.zh.qf,
					qzh:res.zh.qzh,
					xzh:res.zh.xzh,
					xf:[]
				}
				res.zh.xf.forEach(item=>{
					postZhlist[0].hlist.forEach(h=>{
						if(item.zl == h.zl){
							data.zh.xf.push(item)
						}
					})
				})
				this.$http.post('/v2/business/saveXfData',data,{bitload:false}).then( res1=>{
					this.$message.success('业务生成成功!');
					this.$bit.router.push('bhxsba_xq',{ywxh:this.ywxh,ywbh:res1});
				})
			})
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
