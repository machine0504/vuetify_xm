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
						<template v-if="pageSetData.searchArea.keywordArr.length>1">
							<template  v-for="(search,index) in pageSetData.searchArea.keywordArr" >
								<bit-input v-if="!search.hide" :key="index" class="search-input" :required="search.required" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
							</template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getListDataCLFFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索(添加)
							</v-btn>
                            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="init">
								
								重置
							</v-btn>
						</template>
					</div>
				</div>
			</div>
			<!-- 切换区域 -->
			<div class="switch-area" ref="switchRef">
				<div class="switch-div" v-if="pageSetData.switchArea.show">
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

                v-model="selected"
				:single-select="false"
                :show-select="showSelect"
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				>
		
			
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
import { nameExit } from '@/pages/apply/name';
import {
  formRules
} from "@/common/validate-rules.js";
export default {
	name: 'list_drdfdy',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice},
	data() {
		return {
            formRules,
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
            selected:null,
			showSelect: true,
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
            return false
			if(!this.listLoad){
				await document.activeElement.blur();
				await this.$loading.show()
				this.listLoad = true;
				this.tablePageData.currPageNo++;
		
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
                this.searchData.grqch = '';
                this.searchData.zjhm = '';
                this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
                this.listLoad = false;
                this.isLoad = false;
                this.listData = []
                this.selected = null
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
                            rules: this.formRules.nullableAndMaxLength(50),
							required:true,
						},
                       
						{
							label:'证件号码',
							value:'zjhm',
							type:'input',
                            rules: this.formRules.nullableAndMaxLength(50),
							required:true,
						},
                        {
                            label: "不动产单元号",
                            value: 'hdjdydm',
                            type:'input',
                           
                        },
						{
							label:'抵押证明号',
							value:'djywzmzshm',
							type:'input',
                           
						}
					]
				},
				switchArea:{
					show:true
				},
				btnArea:{
					show:true,
					tip:'请先选择不动产!',
					btns:[
						{
							text:'申请',
							fn:async()=>{
								this.applydy()
                                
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
			this.headers = [{text: "权利人",align: "center",sortable: false,class: "bit-table-header",value: "grqch",},
                            {text: "坐落",align: "center",sortable: false,class: "bit-table-header",value: "zl",},
                            {text: "是否已查封",align: "center",sortable: false,class: "bit-table-header",value: "sfcf",},
                            {text: "是否已抵押",align: "center",sortable: false,class: "bit-table-header",value: "sfdy",},
                            {text: "是否已落宗",align: "center",sortable: false,class: "bit-table-header",value: "hdjdydm",},
                            {text: "规划用途",align: "center",sortable: false,class: "bit-table-header",value: "ghyt",},
                            {text: "备注",align: "center",sortable: false,class: "bit-table-header",value: "bz",},
                        ];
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

		 //存量房获取数据
        async getListDataCLFFn( ) {
            let url= "/v2/business/bdc/house/list";
            this.$http.post(url, {...this.searchData,ywxh: this.ywxh,...this.tablePageData,houseType: "存量房",...{dqdwlb: this.grInfo.dqdwlb,llywmc: this.ywdy.hddy.llywmc},}, {bitload: false}).then( (res) => {
                let list =  res.filter((val) => {
                    val.uuid = this.$bit.uuid();
                    return val;
                });
                this.listData = [...this.listData,...list]
                this.$loading.hide();
                });
            },
	
		//生成请求
        postArrFn(validateArr) {
            let postArr = [];
                validateArr.forEach(h => {
                    let url = '/businesslpb/getHouseDetail';
                    let data = {ywxh: this.ywxh, ...h, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc, sjywmc: this.ywdy.hddy.sjywmc } };
                    postArr.push(this.$http.post(url, data, { bitload: false }));
            })
            return postArr;
        },
		applydy(){
			if(this.selected==null||this.selected.length<0){
				this.$message.error('请先选择房屋!')
				return false
			}
			this.$http.all(this.postArrFn(this.selected)).then(res=>{
				let data = {
					hd:{ywxlxh:this.ywdy.ywxl[0].ywdyxh},
					ywxh: this.ywxh,
					yd_gr:[],
					yd_f:{
						zhlist:[]
					},
					yd_ql:{
						dyq:[],
						syq:[],
						xzq:[],
						yyq:[],
					}
				}
				res.forEach(item=>{
					let isjdgr = true
					if(data.yd_gr.length>0){
						data.yd_gr.forEach(gr=>{
							if(gr.zjhm == item.yd_gr[0].zjhm){
								isjdgr = false
							}
						})
					}
					if(isjdgr){
						data.yd_gr = [...data.yd_gr,...item.yd_gr]
					}
					data.yd_ql.dyq = [...data.yd_ql.dyq,...item.yd_ql.dyq]
					data.yd_ql.syq = [...data.yd_ql.syq,...item.yd_ql.syq]
					data.yd_ql.xzq = [...data.yd_ql.xzq,...item.yd_ql.xzq]
					data.yd_ql.yyq = [...data.yd_ql.yyq,...item.yd_ql.yyq]

					let iszh = true
					if(data.yd_f.zhlist.length>0){
						data.yd_f.zhlist.forEach(zh=>{
							if(zh.zhdjdydm == item.yd_f.zhlist[0].zhdjdydm){
								iszh = false
								zh.hlist = [...zh.hlist,item.yd_f.zhlist[0].hlist]
							}
						})
					}
					if(iszh){
						data.yd_f.zhlist = [...data.yd_f.zhlist,...item.yd_f.zhlist]
					}
				})
				this.$api.saveData(data).then(res=>{
					this.$router.push({path:'/detail_staff',query:{ywbh:res,ywxh:16316}})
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
