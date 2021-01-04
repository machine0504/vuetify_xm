<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 查询 -->
		<!-- <template>
			<div class="search-div">
				<div class="r">
					<bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</template> -->
		<!-- 提示信息 -->
		<template>
			<div class="tip-div">
				<span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
				<span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
			</div>
		</template>
		<!-- 查询结果 -->
		<template>
			<div class="result-div mt-1 mt-md-4 mt-lg-8">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					:page="pageData.currPageNo"
					:items-per-page="pageData.pageSize"
					mobile-breakpoint="960"
					hide-default-footer
					fixed-header
				>
					<template v-slot:header.data-table-select></template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 业务办理 房 -->
						<div style="display: flex;justify-content: center;align-items: center;">
							<v-checkbox class="bit-table-checkbox" v-model="selected" :value="item"></v-checkbox>
						</div>	
					</template>	
					<!-- 是否已抵押 -->
					<template v-slot:item.sfdy="{ item }">
						<template>
							<span v-if="item.sfdy == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfdy }}</span>
							<span v-else style="font-weight: 700;">{{ item.sfdy }}</span>
						</template>
					</template>
									
					<!-- 是否已落宗 -->
					<template v-slot:item.hdjdydm="{ item }">
						<template>
							<span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700;">是</span>
							<span v-else style="color: #ff5252;font-weight: 700;">否</span>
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
		<!-- 按钮 -->
		<btn ref="btn" :btnType="btnType"></btn>
	</div>
</template>

<script>
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
export default {
	name: 'list_qf',
	components: {btn},
	data() {
		return {
			nameExit,
			isLoad:true,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			pageData:{
				currPageNo: 1, //当前页
				pageSize: 10000, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			headers: [],
			listData:[],
			ywxh:'',
			ywbh:'',
			ywdy:{},
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:''
			},
			btnType:{},
			zjrData:{},
			selected:[]
		};
	},
	async created() {
		this.isLoad = true;
		await this.init();
	},
	watch: {},
	async beforeRouteLeave(to, from, next) {
		next();
	},
	methods: {
		//初始化
		async init(){
			if (this.$route.query.ywxh&&this.$route.query.tokenInfo) {
				await this.$loading.show();
				this.ywxh = this.$route.query.ywxh;
				this.headerFn();
				//中介 邀请卖方
				if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
					this.searchData.grqch = this.grInfo.grqch;
					this.searchData.zjhm = this.grInfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwlb;
				}else{
					this.searchData.grqch = this.grInfo.dwinfo.dwqch;
					this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
					this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
				}
				console.log('初始化...')
				this.pageData.currPageNo = 1;
				this.listData = [];
				await this.getYwdyFn(async()=>{
					await this.getZJRDataFn(async ()=>{
						await this.getListDataFn();
					})	
				});
			}else{
				this.$confirm('二维码无效!', [{ text: '知道了' }]);
				return false;
			}
		},
		//初始化header
		headerFn(val){
			this.headers = [
				{ text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
				{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
				{ text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
				{ text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
				{ text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
				{ text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
				{ text: '选择', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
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
		async getListDataFn(){
			await this.$http.post('/v2/business/bdc/house/list', { ...this.searchData, ywxh: this.ywxh,...this.pageData},{bitload:false}).then(async res=>{
				this.listData = res;
				this.btnTypeFn();
				this.isLoad = false;
				await this.$loading.hide();
			})
			
		},
		//搜索
		async searchFn(){},
		//按钮判断
		btnTypeFn(){
			this.btnType = {
				tip:'请先选择要授权的房屋,再授权',
				btns: [
					{
						str: '不同意',
						color: 'error',
						fn: async () => {
							await this.$bit.router.back();
						}
					},
					{
						str: `授权`,
						color: 'primary',
						fn: async () => {
							if(this.selected.length<1){
								await this.$confirm('请选择您要授权的房屋!',[{text:'知道了'}]);
								return false
							}
							//中间人信息
							let zjrObj = {
								dwqch:this.zjrData.dwinfo.dwqch,
								dwxh:this.zjrData.dwinfo.dwxh,
								grqch: this.zjrData.userinfo.grqch,
								grxh: this.zjrData.userinfo.grxh,
								zjhm: this.zjrData.userinfo.zjhm,
								zjlb: this.zjrData.userinfo.zjlb,
								zjrlb:'经纪企业'
							}
							//获取房屋详情
							await this.$loading.show();
							for (var index = 0; index < this.selected.length; index++) {
								let val = this.selected[index];
								let data = {ywxh: this.ywxh,...val,hdjdydm:val.hdjdydm?val.hdjdydm:''};
								await this.$http.post('/businesslpb/getHouseDetail',data,{bitload:false}).then(async res => {
										let indexModulesData = await this.$bit.modulesDataFn(res);
										indexModulesData.ywxh = this.ywxh;
										if(this.$route.query.ywxlxh){
											indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
											indexModulesData.hd.ywxlxhAbled = false;
										}else{
											indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;					
										}			
										indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
										indexModulesData.sfcjdyyw = val.sfcjdyyw;
										//获取联系信息
										console.log(111231323,indexModulesData)
										await this.$bit.getLxxxFn(indexModulesData,this.ywdy.hddy).then(async (resModulesData) => {
											indexModulesData = resModulesData;
											//添加当前人为中间人...
											indexModulesData.zjr.push(zjrObj);
											//添加代理人
											if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')==-1){
												indexModulesData = this.$bit.addDLRFn(indexModulesData,this.ywdy.hddy,'yd');
											}
											//获取房屋信息之后先保存一次,即先生成业务编号
											console.log('初次保存的数据:',indexModulesData)
											if (index == 0) {
												this.modulesData = indexModulesData;
											} else {
												indexModulesData.glywbh = this.ywbh;
											}
											await this.$bit.saveFn(indexModulesData,this.ywdy.hddy,this.ywxh,'').then(async res1=>{
												if (index == 0) {this.ywbh = res1;}
												if (index == this.selected.length - 1) {
													await this.$loading.hide();
													await this.$confirm('授权成功',[{text:'知道了',onPress:async()=>{
														await this.$bit.router.replace('/list_lsjl');
													}}])
												}
											})
										});
									})
									.catch(async err => {
										await this.$loading.hide();
									});
							}
						}
					}
				]
			}
			this.isLoad = false;
			this.$loading.hide();
		},
		//获取经纪人信息
		async getZJRDataFn(callback){
			await this.$http.post('/v2/business/getInfoByToken', { tokenInfo:this.$route.query.tokenInfo},{bitload:false}).then(async res=>{
				this.zjrData = res;
				if (callback) {
					callback();
				}
			})
		}
	}
};
</script>

<style lang="scss" scoped>
.tip-div{
	padding:0 16px;
	text-align: center;
	span{
		display: block;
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
