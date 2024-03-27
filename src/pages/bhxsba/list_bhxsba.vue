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
						<template v-if="pageSetData.searchArea.keywordArr.length==1">
							<template v-for="(search,index) in pageSetData.searchArea.keywordArr">
								<bit-input v-if="!search.hide" :key="index" class="search-input  bit-search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label">
										<template v-slot:bitappend>
											<template>
												<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
													<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
													搜索
												</v-btn>
											</template>
										</template>
									</bit-input>
							</template>
						</template>	
						<template v-if="pageSetData.searchArea.keywordArr.length>1">
							<template  v-for="(search,index) in pageSetData.searchArea.keywordArr" >
								<bit-input v-if="!search.hide" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
							</template>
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
					<v-card
						class="mx-auto"
						prepend-icon="mdi-home"
						width="400"
						@click="applyXf"
					>    <v-card-title>
						 <span class="click-color">发起无期房备案楼盘申请</span>
						   
                        </v-card-title>
				

						<v-card-text>
							现售备案楼盘申请无关联期房备案请点击这里!
						</v-card-text>
					</v-card>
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
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
						楼盘表
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
					<template >
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="toXApplyFn(item)">
							期转现
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
				</template>
				<!-- 楼盘表 -->
				<template v-slot:expanded-item="{ headers,item }">
					<td :colspan="headers.length" class="py-3 px-3 pt-2">
						<lpb :jzhwzht="item.jzhwzht" :viewOnly="ywdy.hddy.llywmc.indexOf('期转现')!=-1?true:false" :hddy="ywdy.hddy" :zl="item.zl" :data="item.lpb" :height="+resultRefH-150" :width="resultRefW-24" ref="lpb"></lpb>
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
					<!-- <span>{{pageSetData.btnArea.tip}}</span> -->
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
	name: 'list_bhxsba',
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
			listLoad:false,
			headers:[],
			listData:[],
			listSelectArr:[],
			ywdy:{},
			ywxh:'',
			expanded:[],
			singleExpand:true,
		};
	},
	async mounted() {
		if (this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
			await this.init()
		}else{
			await this.$confirm('缺少ywxh!',[{text:'知道了',onPress:()=>{this.$bit.router.back()}}])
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
			let size = Math.ceil(window.innerHeight / 50) + 2;
			console.log('pagesize', size);
			this.tablePageData.pageSize = size > 5 ? size : 5;
			await this.getYwdyFn(async ()=>{
				await this.headersFn();
				await this.pageSetAreaShowFn();
			
				if(this.$bit.isStaffFn({},this.ywdy.hddy)==='是'){
					this.searchData.grqch = '';
					this.searchData.zjhm = '';
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}else if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					this.searchData.grqch = this.grInfo.grqch;
					this.searchData.zjhm = this.grInfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}else{
					this.searchData.grqch = this.grInfo.dwinfo.dwqch;
					this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}
				if(this.$bit.isStaffFn({},this.ywdy.hddy)==='是'){
					this.listLoad = false;
					this.isLoad = false;
				}else{
					await this.getListDataFn();			
				}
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
							label:'全称',
							value:'grqch',
							type:'input',
							hide:this.ywxh=='8093'?true:false
						},
						{
							label:'证件号码',
							value:'zjhm',
							type:'input',
							hide:this.ywxh=='8093'?true:false
						},
						{
							label:'关键词',
							value:'keyWord',
							type:'input'
						}
					]
				},
				switchArea:{
					show:true
				},
				btnArea:{
					show:false,
					tip:'请先选择不动产!',
					btns:[
						{
							text:'申请',
							fn:async()=>{
							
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
				{ text: '幢', align: 'center', value: 'lh' },
				{ text: '坐落', align: 'center', value: 'zl' },
				{ text: '操作', align: 'center nowrap', value: 'btns' },
			];
		},
		//switchExpandFn
		async switchExpandFn(item){
			let index = this.expanded.findIndex(val=>val.uuid===item.uuid);
			if(item.lpb){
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
			}else{
				await this.$loading.show();
				await this.$http.post("/businesslpb/getlpb", {...this.searchData,ywxh:this.ywxh,...item},{bitload:false}).then(async res=>{
					if(res.lpb){
						item.lpb = this.$bit.housesGroupFn(res.lpb,this.ywdy.hddy);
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
						await this.$loading.hide();
						await this.$confirm('未查询到该幢下户信息!',[{text:'知道了'}])
					}	
				}).catch(async err=>{
					console.log(err)
					await this.$loading.hide();
				})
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
			getListData = {...this.searchData,...this.tablePageData,ywxh:this.ywxh,dqdwlb:this.grInfo.dwinfo.dwlb,llywmc:this.ywdy.hddy.llywmc}
			url = '/businesslpb/getLpbZh1';
			await this.$http.post(url, getListData,{bitload:false}).then(async res=>{
				if(this.tablePageData.currPageNo==1){
					this.listData = res.zh1.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				}else{
					this.listData = [...this.listData,...res.zh1.filter(val=>{val.uuid = this.$bit.uuid(); return val})]
				}
				this.listLoad = false;
				this.isLoad = false;
				await this.$loading.hide();
			})	
		},
		//处理选择的房屋信息
		dealSelectHFn(){
			let returnData = [];
			this.listData.forEach(zh=>{
				let lszh = Object.assign({},zh);
				delete lszh.hList;
				delete lszh.hlist;
				delete lszh.lpb;
				lszh.hlist = [];
				if(zh.lpb){
					zh.lpb.dy.forEach(dy=>{
						dy.c.forEach(c=>{
							c.h.forEach(h=>{
								if(h.sfyx=='1'){
									let hObj = {...h};
									lszh.hlist.push(hObj);
								}
							})
						})
					})
					if(lszh.hlist&&lszh.hlist.length>0){
						returnData.push(lszh);
					}
				}
			})
			return returnData;
		},
	
		//生成请求
		postArrFn(validateArr){
			let postArr = [];
			validateArr.forEach(h=>{
				let url;
				if(h.ywxl&&(h.ywxl.indexOf('已认购')!=-1||h.ywxl.indexOf('已网签')!=-1||h.ywxl.indexOf('已备案')!=-1)){
					url = '/businesslpb/getblscqyxx';
				}else if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					//中途上车 购房人发起
					url = '/businesslpb/getblscqyxx';
				}else{
					url = '/businesslpb/getHouseDetail';
				}
				let data = {...this.searchData, jzhwzht:2,ywxh: this.ywxh,...h,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc,sjywmc:this.ywdy.hddy.sjywmc}};
				postArr.push(this.$http.post(url,data,{bitload:false}));	
			})
			return postArr;
		},
		//期转现 生成业务
		async toXApplyFn(item){
			let postZH = {...item};
			delete postZH.lpb;
			//获取房屋
			await this.$loading.show();
			await this.$http.post("/businesslpb/getlpb", {...this.searchData,ywxh:this.ywxh,...postZH},{bitload:false}).then(async res=>{
				if(res.lpb&&res.lpb.length>0){
					let data = {
                        ywxh:this.ywxh,
                        zh:{
							qf:res.lpb,
                            qzh:postZH,
                        },
                       
                        jsxm:{},
                        kfqy:{},
                    }
					//生成业务
					this.$http.post('/v2/business/saveXfData',data,{bitload:false}).then(async res1=>{
						await this.$message.success('业务生成成功!');
						await this.$bit.router.push('bhxsba_xq',{ywxh:this.ywxh,ywbh:res1});
					})
				}else{
					await this.$loading.hide();
					await this.$confirm('未查询到该幢下户信息!',[{text:'知道了'}])
				}	
			}).catch(async err=>{
				await this.$loading.hide();
			})
			
		},
        applyXf(){
            this.$loading.show()
            let data = {
                ywxh: this.ywxh,
                zh:{},
                xzh:{},
                qzh:{},


            }
            this.$http.post('/v2/business/saveXfData',{...data}).then(res=>{
                this.$bit.router.push('upload_excel',{ywxh:this.ywxh,ywbh:res})
            })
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
	   padding-bottom: 10px;
	   padding-top: 10px;
	   color: #1867c0;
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
.click-color{
	color: #1867c0;
}
</style>
