<template>
	<div class="page-list px-4 py-3">
		<!-- 查询 -->
		<!-- <template>
			<div class="search-div">
				<div class="r">
					<template>
						<bit-input class="search-input" v-model="searchData.ywbh" auto-grow label="业务编号" placeholder="请输入业务编号"></bit-input>
					</template>
					
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</template> -->
		<!-- 查询结果 -->
		<template>
			<div class="result-div mt-1 mt-md-4 mt-lg-8">
				<v-data-table
					class="bit-table"
					:headers="headers"
					:items="listData"
					item-key="hdjdydm"
					:page="pageData.currPageNo"
					:items-per-page="pageData.pageSize"
					mobile-breakpoint="960"
					hide-default-footer
					fixed-header
				>
					<!-- 业务名称 -->
					<template v-slot:item.sjywmc="{ item }">
						<span>{{nameExit(item.sjywmc)}}</span>
					</template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<!-- 历史记录 -->
						<template>
							<v-btn v-if="item.hdmc == '申请'&&isFQR(item)" class="ml-1 l0" color="error" @click="cancelFn(item)">
								取消
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							<v-btn v-if="item.hdmc == '受理'&&isFQR(item)&&item.sjywmc.indexOf('抵(买卖)') == -1" class="ml-1 l0" color="error" @click="revokeFn(item)">
								撤回
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							<v-btn class="ml-1 l0" color="primary" @click="goProcessFn(item)">
								进度
								<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
							</v-btn>
							<v-btn class="ml-1 l0" color="primary" @click="goDetailFn(item)">
								详情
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
	name: 'list_lsjl',
	components: {},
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
			searchData:{
				grqch:'',
				dqdwlb:'',
				zjhm:'',
				ywbh:''
			},
			
		};
	},
	created() {
		
	},
	watch: {
		
	},
	async mounted() {
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//初始化
		async init(){
			this.headerFn();
			//搜索条件赋值登录人 目前没有中介
			if(this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1){
				this.searchData.grqch = this.grInfo.grqch;
				this.searchData.zjhm = this.grInfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}else{
				this.searchData.grqch = this.grInfo.dwinfo.dwqch;
				this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}
			this.getListDataFn();
		},
		//初始化header
		headerFn(){
			this.headers = [
					{ text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
					{ text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
					{ text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
					{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
					{ text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc' },
					{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
				];
		},
		//获取数据
		async getListDataFn(callback){
			let getData = {
				rows: this.pageData.pageSize,
				page: this.pageData.currPageNo,
				type: this.grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1 ? '' : 'company',
				query: {
					...this.searchData
				}
			}
			await this.$loading.show();
			await this.$api.getHandleBussDataList(getData).then(async res => {
					this.listData = [];
					if (res.rows.length > 0) {
						this.listData = res.rows;
						this.pageData.pageSize = +res.pageSize;
						this.pageData.currPageNo = +res.currPageNo;
						this.pageData.pageTotal = +res.pageTotal;
						this.pageData.total = +res.total;
						this.isLoad = false;
						await this.$loading.hide();
					} else {
						this.isLoad = false;
						await this.$loading.hide();
					}
				}).catch(err => {
					this.isLoad = false;
				});
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			await this.$loading.show()
			this.pageData.currPageNo = 1;
			await this.getListDataFn()
		},
		//是否取消按钮 现在是发起人可取消
		//20200928 现在是发起人 可取消 判断发起人 非限制权 已登修改人，限制权法院、住建/房管、资规
		isFQR(item) {
			let isFQR = false;
			if (item.hdmc == '申请' && (item.ywmcxh == '15781' || item.ywmcxh == '15931')) {
				//预售\现售许可业务单独判断
				let grqch = item.jd_grqch;
				let zjhm = item.jd_zjhm;
				if (this.grInfo.dqdwlb == '开发企业' && grqch && grqch != null && zjhm && zjhm != null) {
					if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm) {
						isFQR = true;
					}
				}
			} else if (item.xgrqllb && item.xgrqllb != '') {
				let lsArr = item.xgrqllb.split(',');
				let grqch = lsArr[0];
				let zjhm = lsArr[1];
				let qllb = lsArr[2];
				let dwlb = lsArr[3];
				let dwqch = lsArr[4];
				if (qllb != '限制权') {
					if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm &&dwlb==this.grInfo.dwinfo.dwlb&&dwqch==this.grInfo.dwinfo.dwqch) {
						isFQR = true;
					}
				} else {
					if (this.grInfo.dwinfo && (this.grInfo.dwlb == '法院' || this.grInfo.dwlb == '住建/房管' || this.grInfo.dwlb == '资规')) {
						isFQR = true;
					}
				}
			} else {
				isFQR = false;
			}
			return isFQR;
		},
		//取消
		async cancelFn(item) {
			await this.$confirm(`业务编号:${item.ywbh},确认取消此业务?`, [
				{ text: '暂不取消' },
				{
					text: '确认取消',
					onPress: async () => {
						await this.$loading.show();
						await this.$api.ywCancel({ ywbh: item.ywbh, ywmcxh: item.ywmcxh }).then(async res => {
							await this.$loading.hide();
							await this.getListDataFn();
						});
					}
				}
			]);
		},
		//撤回
		async revokeFn(item) {
			await this.$confirm(`业务编号:${item.ywbh},确认撤回此业务?`, [
				{ text: '暂不撤回' },
				{
					text: '确认撤回',
					onPress: async () => {
						await this.$loading.show();
						await this.$api.ywRevoke({ ywbh: item.ywbh, ywmcxh: item.ywmcxh }).then(async res => {
							await this.$loading.hide();
							await this.$confirm('撤回成功!', [
								{
									text: '知道了',
									onPress: async () => {
										await this.getListDataFn();
									}
								}
							]);
						});
					}
				}
			]);
		},
		//流程进度
		async goProcessFn(item) {
			await this.$loading.show();
			if (item.xtmc == '一体化') {
				this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			} else {
				this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}
		},
		//详情
		async goDetailFn(item) {
			await this.$loading.show();
			if (item.llywmc.indexOf('预售许可') != -1) {
				this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			} else if (item.llywmc.indexOf('现售许可') != -1) {
				this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			} else if (this.versionType.indexOf('铜陵') != -1 && this.grInfo.dqdwlb.indexOf('资规') != -1) {
				this.$bit.router.push('/detail_tlxx', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			} else {
				if(window.baseConfig.versionType.indexOf('盐城')!=-1&&this.grInfo.dwinfo.dwlb=='资规局'){
					this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.xgrqllb.split(',')[3]=='经纪企业'&&item.sjywmc.indexOf('抵(抵押)')==-1){
					this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('现房')!=-1){
					this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('期房')!=-1){
					this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('存量房')!=-1){
					this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else{
					this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}	
			}
		}
	}
};
</script>

<style lang="scss" scoped>
	.create-btn-div {
		position: fixed;
		right: 60px;
		bottom: 30px;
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
