<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv">
				<!-- <div class="r">
					<bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div> -->
			</div>
		</template>
		<!-- 多选 -->
		<template>
			<div ref="selectDiv" class="select-div">
				<!-- <v-switch class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)"></v-switch> -->
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div ref="resultDiv" class="result-div mt-1 mt-md-4 mt-lg-8" v-pullLoading:[listLoad]="pullLoadingFn">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					item-key="uuid"
					:page="pageData.currPageNo"
					:items-per-page="this.listData.length"
					mobile-breakpoint="960"
					hide-default-footer
					fixed-header
					:show-select="showSelect"
					:single-select="false"
					v-model="selected"
				>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 业务办理 幢 -->
						<template>
							<v-btn class="ml-1 l0" color="primary" @click="goLpbFn(item)">
								楼盘表
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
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
		</template>
		
	</div>
</template>

<script>
export default {
	name: 'list_qf',
	components: {},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			listLoad:true,
			pageData:{
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			headers: [],
			listData:[],
			showSelect:false,
			ywxh:'',
			ywdy:{},
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:''
			},
			selected:[]
		};
	},
	created() {
		
	},
	watch: {
		showSelect(val) {
			this.headerFn(val);
		}
	},
	async mounted() {
		this.isLoad = true;
		if(this.$bit.deviceType=='Mobile'){
			this.pageData.pageSize = Math.ceil(window.innerHeight/300)?Math.ceil(window.innerHeight/300+1):5;
		}else{
			this.pageData.pageSize = Math.ceil(window.innerHeight/50)?Math.ceil(window.innerHeight/50):20;
		}	
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//上拉加载
		async pullLoadingFn(){
			if(this.listLoad==false){
				await this.$loading.show();
				this.pageData.currPageNo++;
				this.listLoad = true;
				await this.$http.post('/businesslpb/getLpbZh1', { ...this.searchData, ywxh: this.ywxh,...this.pageData},{bitload:false}).then(async res=>{
					this.listData = [...this.listData,...res.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
					await this.$loading.hide();
					if(res.length>=this.pageData.pageSize){
						this.listLoad = false;
					}	
				})
			}
		},
		//初始化
		async init(){
			if (this.$route.query.ywxh) {
				await this.$loading.show();
				this.ywxh = this.$route.query.ywxh;
				this.headerFn();
				//期房 目前只能是开发企业发起
				if(this.grInfo.dwinfo.dwlb.indexOf('开发企业')!=-1){
					this.searchData.grqch = this.grInfo.dwinfo.dwqch;
					this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}
				console.log('初始化...')
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async()=>{
					//this.isLoad = false;
					//await this.$loading.hide();
					await this.getListDataFn();
					this.setHeightFn();
				});
			}else{
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(val){
			this.headers = [
				{ text: '小区/院号', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'xqyh' },
				{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '30%', value: 'zl' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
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
		//获取数据
		async getListDataFn(callback){
			await this.$http.post('/businesslpb/getLpbZh1', { ...this.searchData, ywxh: this.ywxh,...this.pageData},{bitload:false}).then(async res=>{
				this.listData = res.zh1.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				if(res.length>=this.pageData.pageSize){
					this.listLoad = false;
				}else{
					this.listLoad = true;
				}
				this.isLoad = false;
				await this.$loading.hide();
				if (callback) {
					callback();
				}
			})
			
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
		},
		//跳转楼盘表
		goLpbFn(item){
			this.$bit.router.push('/louPanBiao',{ywxh: this.ywxh, ...this.searchData,...item},true)
		},
		//设置高度
		setHeightFn(){
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				this.$refs.resultDiv.style.height = `calc(100% - ${this.$refs.searchDiv.offsetHeight+this.$refs.selectDiv.offsetHeight+30}px)`;
			},0)	
		}
	}
};
</script>

<style lang="scss" scoped>
.page-list{
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.result-div{
	width: 100%;
	overflow: hidden;
	overflow-y: scroll;
}
.create-btn-div {
	position: fixed;
	right: 60px;
	bottom: 100px;
	z-index: 4;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}
.create-btn {
	display: flex;
	justify-content: center;
	align-items: center;
	background-color: #1976d2;
	color: #fff;
	width: 50px;
	height: 50px;
	border-radius: 2px;
	overflow: hidden;
	opacity: 1;
	position: relative;
	cursor: pointer;
	margin-top: 1px;
	font-size: 15px;
}
.select-div{
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	padding-right: 16px;
}
@media screen and (min-width: 960px) {
	.search-div {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
		flex-direction: column;
		.r {
			width: 100%;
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
		.r {
			text-align: right;
		}
	}
}
</style>
