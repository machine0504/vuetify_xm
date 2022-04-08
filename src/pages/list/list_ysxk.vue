<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询-->
		<template>
			<div class="search-div" ref="searchDiv">
				<template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1">
					<div class="r" >
						<bit-input class="search-input bit-search-input" v-model="searchData.query" auto-grow label="关键词" placeholder="请输入关键词">
							<template v-slot:bitappend>
								<template>
									<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="esSearchFn">
										<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
										搜索
									</v-btn>
								</template>
							</template>
						</bit-input>
					</div>
				</template>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div ref="resultDiv" class="result-div mt-1 mt-md-3 mt-lg-3" v-pullLoading:[listLoad]="pullLoadingFn">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					item-key="uuid"
					:mobile-breakpoint="959"
					hide-default-footer
					fixed-header
					disable-pagination
					disable-filtering
					disable-sort
					:show-select="showSelect"
					:single-select="false"
					v-model="selected"
				>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 注销业务 房 -->
						<template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1">
							<v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
								申请
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							<v-btn class="ml-1 l0" color="primary" @click="goDetailFn(item)">
								详细
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
						</template>
					</template>
								
					<!-- 备注 -->
					<template v-slot:item.bz="{ item }">
						<template>
							<span v-if="item.bz" style="color: #ff5252;">{{item.bz}}</span>
						</template>
					</template>
								
					<!-- 未获取到或匹配到数据 -->
					<template v-slot:no-data>
						<bit-empty tip="未查询到信息"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未查询到信息"></bit-empty>
					</template>
				</v-data-table>
			</div>
		</template>
		
	</div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_xf',
	components: {},
	data() {
		return {
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			ydrData:[{}],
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
				hdjdydm:'',
				query:''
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
		let size = Math.ceil(window.innerHeight/50)+2;
		console.log('pagesize',size)
		this.pageData.pageSize = size>5?size:5;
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
				if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
					await this.getListDataFn1();
				}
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
					if(this.ywdy.hddy.sjywmc.indexOf('注销')!=-1){
						if(this.grInfo.dwinfo.dwlb.indexOf('开发企业')!=-1){
							this.searchData.grqch = this.grInfo.dwinfo.dwqch;
							this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
							this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
						}
					}
					this.headerFn();
					await this.getListDataFn1(true);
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
				{ text: '预售许可证号', align: 'center', sortable: false, class: 'bit-table-header', value: 'jyywzmzshm' },
				{ text: '项目名称', align: 'center', sortable: false, class: 'bit-table-header', value: 'xmmc' },
				{ text: '幢坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zzl' },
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

		//注销获取数据
		async getListDataFn1(btnFn){
			
			let url = '/bms/search/pageSearch';
			let postData = { ...{query:this.searchData.query}, hddyxh: '15785',zt:1,xtmc:'交易',...this.pageData,...{dqdwlb:this.grInfo.dqdwlb,llywmc:this.ywdy.hddy.llywmc}};
			await this.$http.post(url,postData,{bitload:false}).then(async res=>{
				if(this.pageData.currPageNo==1){
					this.listData = res.rows.filter(val=>{val.uuid = this.$bit.uuid(); return val});
				}else{
					this.listData = [...this.listData,...res.rows.filter(val=>{val.uuid = this.$bit.uuid(); return val})];
				}
				this.listLoad = false;
				if(btnFn){
					this.btnTypeFn();
				}else{
					this.isLoad = false;
					await this.$loading.hide();
				}	
			})	
			
		},
		//搜索 现在只有注销的有搜索
		async searchFn(){
			await document.activeElement.blur();
			if(!this.searchData.grqch){
				await this.$message.warning('请输入全称');
				return false;
			}
			if(!this.searchData.zjhm){
				await this.$message.warning('请输入证件号码');
				return false;
			}
			if(!this.searchData.hdjdydm||this.searchData.hdjdydm.length!=28){
				await this.$message.warning('请输入28位不动产单元号');
				return false;
			}
			await this.$loading.show();
			this.pageData.currPageNo = 1;
			await this.getListDataFn1();
		},
		//搜索
		async esSearchFn(){
			await this.$loading.show();
			this.pageData.currPageNo = 1;
			await this.getListDataFn1();
		},
		async goDetailFn(item) {
			await this.$loading.show();
			this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh,zt:1});
		},
		//申请业务
		async goApplyFn(item,callback){
			if (callback == void 0) {
				callback = false;
			}
			console.log('申请业务数据=========',item);
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.fwxx = [
				{
					...item
				}
			];
			//判断能否做业务
			await this.$http.post('/v2/business/validateCanDone', yzData).then(async res=>{
				console.log(callback)
				if(callback){
					callback();
				}else{
					this.saveCreatYwFn(item)
				   // this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: this.ywxh,zt:1});										 
				}	
			})	
			
		},
		async setydrData(){
			this.ydrData = []
			//获取将登人从getSession
				if(this.ydrData.length == 0){
				 await this.$http.get("/v1/user/getSession").then(res => {
						console.log("res");
						console.log(res);
						let aaa = {};
						if(res.dwinfo){
							aaa.grlb = "出让方";
							aaa.grqch = res.dwinfo.dwqch;
							aaa.zjhm = res.dwinfo.zjhm;
							aaa.zjlb = res.dwinfo.zjlb;
							aaa.lxdh = res.dwinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}else{
							aaa.grlb = "出让方";
							aaa.grqch = res.userinfo.grqch;
							aaa.zjhm = res.userinfo.zjhm;
							aaa.zjlb = res.userinfo.zjlb;
							aaa.lxdh = res.userinfo.lxdh;
							aaa.wxno = res.userinfo.wxno;
						}
						this.ydrData.push(aaa);
						console.log(this.ydrData)
					}).catch(err=>{
						console.log(err);
					});
				}
		},
		//生成业务
		async saveCreatYwFn(item) {
			
			document.activeElement.blur();
			this.$loading.show();
			await this.setydrData();
			//组装数据
			let data = {};
			data.ywbh = '';
			data.ywxh = this.ywxh;
			//活动
			data.hd = {};
			data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh; //业务序号细类
			//将登人 
			data.yd_gr = [];
				console.log(this.grInfo)
				let kfqyInfo = {}
				await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
					kfqyInfo = {...res}
					kfqyInfo.fddbr.grxh = null;
					kfqyInfo.fddbr.dwxh = null;
					kfqyInfo.dwlb = '开发企业'
					kfqyInfo.grxx = [kfqyInfo.fddbr]
					kfqyInfo.dwxh = null
					kfqyInfo.grqch = this.grInfo.dwinfo.dwqch
					kfqyInfo.grlb = '出让方'
					
					delete kfqyInfo.fddbr
					delete kfqyInfo.js
					let ss = JSON.parse(JSON.stringify(this.grInfo))
					delete ss.dwinfo
					ss.grlb = '法定代理人'
					ss.grxh = null
					ss.dwxh = null
					kfqyInfo.grxx.push(ss)
					kfqyInfo.qllb = '所有权'
				});
				console.log(kfqyInfo)
				data.yd_gr.push(kfqyInfo)
			
				//将登权利（从将登人里面取得）
				data.yd_ql = {};
				data.yd_ql.syq = [];
				data.yd_ql.dyq = [];
				data.yd_ql.xzq = [];
				data.yd_ql.yyq = [];
				for(let i = 0; this.ydrData.length > i; i++){
					if(this.ydrData[i].grlb == "出让方"){//出让方
						let syq = {...this.ydrData[i],qllb:"所有权",gyqk:"单独所有"};
						
						data.yd_ql.syq.push(syq);
						syq.qllb = "抵押权"
						data.yd_ql.dyq.push(syq);
						syq.qllb = "限制权"
						data.yd_ql.xzq.push(syq);
						syq.qllb = "用益权"
						data.yd_ql.yyq.push(syq);
					}
				}
				//将登房
				data.yd_f = {};
				await this.$api.queryDetailData({ywbh:item.ywbh}).then(async res1=>{
					    console.log("queryDetailData");
						data.yd_f.zhlist = res1.jd_f.zhlist;
						this.$loading.hide();
					}).catch(async err => {
						await this.$loading.hide();
					});
					
				data.ssywbh = item.ywbh;
				data.zjr = [];
				
				console.log("data---------")
				console.log(data)
				this.$loading.show();
				
				console.log('申请的数据:',data)
				await this.$api.saveData(data).then(async res => {
						this.ywbh = res;
						this.$loading.show();
						this.$bit.router.push('/detailYuShou', { ywbh: res, ywxh: this.ywxh,ssywbh:item.ywbh });
					}).catch(async err => {
						 this.$loading.hide();
					});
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
