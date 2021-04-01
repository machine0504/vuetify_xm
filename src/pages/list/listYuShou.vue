<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询 暂无查询-->
		<template>
			<div class="search-div" ref="searchDiv">
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div ref="resultDiv" class="result-div mt-1 mt-md-4 mt-lg-6" v-pullLoading:[listLoad]="pullLoadingFn">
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
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'listYuShou',
	components: {},
	data() {
		return {
			nameExit,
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
			showSelect: false,
			selected: [],
			ywxh:'',
			ywdy:{},
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:'',
				jyywzmzsh:'',
				hdjdydm:''
			},
			btnType:{},
			zjrData:{},
			isMiddleman:false
		};
	},
	created() {},
	watch: {},
	async mounted() {
		this.isLoad = true;
		//期房楼盘表 现在没有分页 显示全部
		if(this.$bit.deviceType=='Mobile'){
			let size1 = Math.ceil(window.innerHeight/300)+2;
			console.log('pagesize',size1)
			this.pageData.pageSize = size1>5?size1:5;
		}else{
			let size2 = Math.ceil(window.innerHeight/50)+2;
			console.log('pagesize',size2)
			this.pageData.pageSize = size2>20?size2:20;
		}
		if(this.$route.query){
			if(this.$route.query.type=='middleman'){
				this.isMiddleman = true;
			}
		}
		console.log(this.isMiddleman)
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
				await this.$http.post('/businesslpb/getLpbZh1', { ...this.searchData, ywxh: this.ywxh,...this.pageData,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}},{bitload:false}).then(async res=>{
					this.listData = [...this.listData,...res.zh1.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
					await this.$loading.hide();
					this.listLoad = false;
				})
			}
		},
		//初始化
		async init(){
			if (this.$route.query.ywxh) {
				await this.$loading.show();
				this.ywxh = this.$route.query.ywxh;
				console.log('初始化...')
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async()=>{
					//搜索条件赋值登录人
					this.searchData.grqch = this.grInfo.dwinfo.dwqch;
					this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
					this.headerFn();
					await this.getZJRDataFn(async ()=>{
						await this.getListDataFn(true);
					})
				});
			}else{
				this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(){
			this.selected = [];
			this.headers = [
				{ text: '小区/院号', align: 'center', sortable: false, class: 'bit-table-header', value: 'xq' },
				{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
				{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', value: 'btns' }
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
		async getListDataFn(btnFn){
			await this.$http.post('/businesslpb/getLpbZh1', { ...this.searchData, ywxh: this.ywxh,...this.pageData,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}},{bitload:false}).then(async res=>{
				this.listData = res.zh1.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				console.log(this.listData.length,this.pageData.pageSize)
				this.listLoad = false;
				if(btnFn){
					this.btnTypeFn();
				}else{
					this.isLoad = false;
					await this.$loading.hide();
				}	
			})	
		},
		//跳转楼盘表
		goLpbFn(item){
			this.$bit.router.push('/ysxk_louPanBiao',{ywxh: this.ywxh, ...this.searchData,...item},true)
		},
		//按钮判断
		btnTypeFn(){
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(()=>{
				clearTimeout(timer);
				let tipDivHeight = (this.$refs.tipDiv&&this.$refs.tipDiv.offsetHeight)?this.$refs.tipDiv.offsetHeight:0;
				let btnHeight = (this.$refs.btn&&this.$refs.btn.$el.offsetHeight)?this.$refs.btn.$el.offsetHeight:0;
				let searchDivHeight = (this.$refs.searchDiv&&this.$refs.searchDiv.offsetHeight)?this.$refs.searchDiv.offsetHeight:0;
				let selectDivHeight = (this.$refs.selectDiv&&this.$refs.selectDiv.offsetHeight)?this.$refs.selectDiv.offsetHeight:0;
				console.log(tipDivHeight,searchDivHeight,selectDivHeight,btnHeight);
				this.$refs.resultDiv.style.height = `calc(100% - ${btnHeight+tipDivHeight+searchDivHeight+selectDivHeight+12}px)`;
			},0)
			console.log("上拉加载:",this.listLoad)
			this.$loading.hide();
		},
		//获取经纪人信息
		async getZJRDataFn(callback){
			if(this.isMiddleman){
				await this.$http.post('/v2/business/getInfoByToken', { tokenInfo:this.$route.query.tokenInfo},{bitload:false}).then(async res=>{
					this.zjrData = res;
					if (callback) {
						callback();
					}
				})
			}else{
				if (callback) {
					callback();
				}
			}	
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
.tip-div{
	padding:0 16px;
	text-align: center;
	line-height: 20px;
	span{
		display: block;
	}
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
