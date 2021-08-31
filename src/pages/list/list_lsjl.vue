<template>
	<div class="page-list px-4 py-3" v-if="!isLoad">
		<!-- 提示信息 -->
		<template>
			<div class="tip-div" ref="tipDiv">
				<!-- <template v-if="isMiddleman">
					<span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
					<span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
				</template> -->
			</div>
		</template>
		<!-- 查询 -->
		<template>
			<div class="search-div" ref="searchDiv">
				<div class="r">
					<bit-input class="search-input" v-model="searchData.ywbh" auto-grow placeholder="请输入关键词搜索……"></bit-input>
					<v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
						<v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</template>
		<!-- 多选 -->
		<template>
			<div ref="selectDiv" class="select-div"></div>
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
					<!-- 业务名称 -->
					<template v-slot:item.sjywmc="{ item }">
						<span>{{ nameExit(item.sjywmc) }}</span>
					</template>
					<!-- 按钮 -->
					<template v-slot:item.btns="{ item }">
						<span style="width: 0 !important;"></span>
						<template v-if="item.isFQR=='是'&&versionType.indexOf('盐城')!=-1">
							<template v-if="item.hdmc == '申请'&&item.llywmc.indexOf('预售许可')==-1&&item.llywmc.indexOf('现售许可')==-1">
								<!-- <v-btn class="ml-1 l0" color="error" @click="cancelFn(item)" >
									取消
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn> -->
								<v-btn class="ml-1 l0" color="error" @click="revokeFn2(item)" >
									撤件
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
							<template v-if="(lcArr.indexOf(item.hdmc)!=-1&&item.llywmc.indexOf('预售许可')==-1&&item.llywmc.indexOf('现售许可')==-1) && ((item.sjywmc.indexOf('抵(买卖)') == -1) || ((item.sjywmc.indexOf('抵(买卖)') != -1) && (item.sfcjdyyw != '是'))||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请'))">
								<v-btn class="ml-1 l0" color="error" @click="revokeFn2(item)" >
									撤件
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
						</template>
						<template v-if="item.isFQR=='是'&&versionType.indexOf('盐城')==-1">
							<template v-if="item.hdmc == '申请'">
								<v-btn class="ml-1 l0" color="error" @click="cancelFn(item)" >
									取消
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
							<template v-if="(item.hdmc == '受理') && ((item.sjywmc.indexOf('抵(买卖)') == -1) || ((item.sjywmc.indexOf('抵(买卖)') != -1) && (item.sfcjdyyw != '是'))||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请'))">
								<v-btn class="ml-1 l0" color="error" @click="revokeFn(item)" >
									撤回
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
						</template>
						<template>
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
					<!-- 坐落 -->
					<template v-slot:item.zl="{ item }">
						<template v-if="item.sjywmc.indexOf('预售许可')!=-1||item.sjywmc.indexOf('预售方案')!=-1||item.sjywmc.indexOf('项目管理')!=-1||item.sjywmc.indexOf('价格会商')!=-1||item.sjywmc.indexOf('进度勘察')!=-1">
							<span>{{item.zzl}}</span>
						</template>
						<template v-else-if="item.sjywmc.indexOf('资金监管')!=-1">
							<span>{{item.xmzl}}</span>
						</template>
						<template v-else>
							<span>{{item.zl}}</span>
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
			lcArr: ['受理', '交款', '审批'], //20210525   1申请-2受理-3支付-4审批-5簿记-6出证-7归档-8办结 申请默认是可以撤件的
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad: true,
			listLoad: true,
			pageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			headers: [],
			listData: [],
			showSelect: false,
			selected: [],
			searchData: {
				grqch: '',
				dqdwlb: '',
				zjhm: '',
				zl: ''
			},
			btnType: {},
			zjrData: {}
		};
	},
	created() {},
	watch: {},
	async mounted() {
		this.isLoad = true;
		let size = Math.ceil(window.innerHeight / 50) + 2;
		console.log('pagesize', size);
		this.pageData.pageSize = size > 5 ? size : 5;
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//上拉加载
		async pullLoadingFn() {
			if (this.listLoad == false) {
				await this.$loading.show();
				this.pageData.currPageNo++;
				this.listLoad = true;
				let getData = {
					rows: this.pageData.pageSize,
					page: this.pageData.currPageNo,
					type: this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1 ? '' : 'company',
					query: { ...this.searchData }
				};
				await this.$api.getHandleBussDataList(getData).then(async res => {
					this.listData = [...this.listData, ...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn(val)?'是':'否'; return val})];
					await this.$loading.hide();
					this.listLoad = false;
				});
			}
		},
		//初始化
		async init() {
			this.headerFn();
			//搜索条件赋值登录人 目前没有中介
			if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
				this.searchData.grqch = this.grInfo.grqch;
				this.searchData.zjhm = this.grInfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			} else {
				this.searchData.grqch = this.grInfo.dwinfo.dwqch;
				this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
				this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
			}
			await this.$loading.show();
			this.getListDataFn(true);
		},
		//初始化header
		headerFn() {
			this.selected = [];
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
		async getListDataFn(btnFn) {
			let getData = {
				rows: this.pageData.pageSize,
				page: this.pageData.currPageNo,
				//type: this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1 ? '' : 'company',
				type:1,
				query: { ...this.searchData }
			};
			await this.$api
				.getHandleBussDataList(getData)
				.then(async res => {
					this.listData = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn(val)?'是':'否'; return val});
					this.listLoad = false;
					if (btnFn) {
						this.btnTypeFn();
					} else {
						this.isLoad = false;
						await this.$loading.hide();
					}
				})
				.catch(async err => {
					await this.$loading.hide();
				});
		},
		//搜索
		async searchFn() {
			await document.activeElement.blur();
			await this.$loading.show();
			this.pageData.currPageNo = 1;
			await this.getListDataFn();
		},
		//是否取消按钮 现在是发起人可取消
		//20200928 现在是发起人 可取消 判断发起人 非限制权 已登修改人，限制权法院、住建/房管、资规
		isFQRFn(item) {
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
					if(qllb == '抵押权'&&item.xgr&&item.sjywmc.indexOf('注销')==-1){
						if(item.xgr.jd_xgr){
							dwlb = item.xgr.jd_xgr.dwlb;
							dwqch = item.xgr.jd_xgr.dwqch;
							grqch = item.xgr.jd_xgr.grqch;
							zjhm = item.xgr.jd_xgr.zjhm;
						}else{
							dwlb = item.xgr.yd_xgr.dwlb;
							dwqch = item.xgr.yd_xgr.dwqch;
							grqch = item.xgr.yd_xgr.grqch;
							zjhm = item.xgr.yd_xgr.zjhm;
						}	
					}
					if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm && dwlb == this.grInfo.dwinfo.dwlb && dwqch == this.grInfo.dwinfo.dwqch) {
						isFQR = true;
					}
				} else {
					if (this.grInfo.dwinfo &&(this.grInfo.dwinfo.dwlb.indexOf('法院') != -1 || this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1)) {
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
							await this.getListDataFn();
							await this.$loading.hide();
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
		//撤件 预售许可/现售许可暂无撤件
		async revokeFn2(item) {
			// if(this.$bit.isStaffFn()==='是'){
			// 	await this.$confirm(`确定发起撤件?业务编号:${item.ywbh}`,[
			// 		{
			// 			text:'暂不撤回'
			// 		},
			// 		{
			// 			text:'发起撤件',
			// 			onPress:async ()=>{
			// 				await this.$loading.show();
			// 				await this.$bit.revokeFn(item.ywbh,item.ywmcxh,{hdwzh:item.hdmc=='申请'?'首活动':''},'工作人员').then(async res=>{
			// 					await this.$loading.hide();
			// 					await this.$confirm('撤回成功!', [
			// 						{
			// 							text: '知道了',
			// 							onPress: async () => {
			// 								await this.$loading.show();
			// 								await this.getListDataFn();
			// 							}
			// 						}
			// 					]);
			// 				});
			// 			}
			// 		}
			// 	])
			// }
			if (item.llywmc.indexOf('现房') != -1) {
				this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.ywmcxh, type: 'revoke' });
			} else if (item.llywmc.indexOf('期房') != -1) {
				this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.ywmcxh, type: 'revoke' });
			} else if (item.llywmc.indexOf('存量房') != -1) {
				this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywmcxh, type: 'revoke' });
			}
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
			if(item.llywmc.indexOf('测绘成果备案新建') != -1){
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh,ywxh: item.ywmcxh });
			}else{
        await this.$loading.show();
				if(item.llywmc.indexOf('资金监管节点核定')!=-1){
					this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('资金监管协议')!=-1){
					this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('资金监管收款')!=-1){
					this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if(item.llywmc.indexOf('资金监管付款')!=-1){
					this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if (item.llywmc.indexOf('预售许可') != -1) {
					if(item.sjywmc.indexOf('单位管理')!=-1){
                         	await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					}else if(item.sjywmc.indexOf('价格会商')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					}else if(item.sjywmc.indexOf('项目管理')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					}else if(item.sjywmc.indexOf('进度勘察')!=-1){
						    await this.$loading.hide()
					        this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					}
					else{
                        	this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					}
				}else if (item.llywmc.indexOf('项目管理') != -1) {
					await this.$loading.hide()
					this.$bit.router.push('/detail_xmgl', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if (item.llywmc.indexOf('预售方案') != -1) {
					await this.$loading.hide()
					this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				}else if (item.llywmc.indexOf('建设进度查勘') != -1) {
					this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				} else if (item.llywmc.indexOf('幢价格会商') != -1) {
					this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				} else if (item.llywmc.indexOf('现售许可') != -1) {
					this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
				} else if(item.llywmc.indexOf("房源发布")!=-1){
					if(item.zl==null){
						   await this.$loading.hide();
                      this.$bit.router.push('/apply_clf_fb', { ywbh: item.ywbh});
					}else{
                      this.$bit.router.push('/detail_clf_fb', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					}
				}else {
					if (this.$bit.isStaffFn(item,item)==='是') {
						this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					} else if (item.xgrqllb.split(',')[3] == '经纪企业' && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
						this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					} else if (item.llywmc.indexOf('现房') != -1) {
						this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					} else if (item.llywmc.indexOf('期房') != -1) {
						this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					} else if (item.llywmc.indexOf('存量房') != -1) {
						this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					} else {
						this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.ywmcxh });
					}
				}
			}
			
			
		},
		//按钮判断
		btnTypeFn() {
			this.isLoad = false;
			//动态设置高度
			let timer = setTimeout(() => {
				clearTimeout(timer);
				let tipDivHeight = this.$refs.tipDiv && this.$refs.tipDiv.offsetHeight ? this.$refs.tipDiv.offsetHeight : 0;
				let btnHeight = this.$refs.btn && this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
				let searchDivHeight = this.$refs.searchDiv && this.$refs.searchDiv.offsetHeight ? this.$refs.searchDiv.offsetHeight : 0;
				let selectDivHeight = this.$refs.selectDiv && this.$refs.selectDiv.offsetHeight ? this.$refs.selectDiv.offsetHeight : 0;
				console.log(tipDivHeight, searchDivHeight, selectDivHeight, btnHeight);
				this.$refs.resultDiv.style.height = `calc(100% - ${btnHeight + tipDivHeight + searchDivHeight + selectDivHeight + 12}px)`;
			}, 0);
			this.$loading.hide();
		}
	}
};
</script>

<style lang="scss" scoped>
.page-list {
	width: 100%;
	height: 100%;
	overflow: hidden;
}
.tip-div {
	padding: 0 16px;
	text-align: center;
	line-height: 20px;
	span {
		display: block;
	}
}
.result-div {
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
.select-div {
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
		.r {
			text-align: right;
		}
	}
}
</style>
