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
							<bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
						</template>
						<template>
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
					<v-switch :disabled="listData.length<2" class="bit-list-switch" label="住宅+车库(车位)" v-model="multipleMode"></v-switch>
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
				hide-default-footer
				fixed-header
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
				<!-- 时间 -->
				<template v-slot:item.cjsj="{ item }">
					<span>{{$bit.bitDateFormat(item.cjsj)}}</span>
				</template>
				<!-- 操作 -->
				<template v-slot:item.btns="{ item }">
					<!-- 撤件 -->
					<template v-if="lcArr.indexOf(item.hdmc)!=-1&&isFQR(item)&&((item.sjywmc.indexOf('抵(买卖)') == -1)||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw!='是')||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请'))">
						<!-- <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="error" @click="cancelFn(item)">
							取消
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn> -->
						<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="error" @click="revokeFn(item)">
							撤件
							<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
						</v-btn>
					</template>
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goProcessFn(item)">
						进度
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
					<v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goDetailFn(item)">
						详情
						<v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
					</v-btn>
				</template>
				<!-- 业务名称 -->
				<template v-slot:item.sjywmc="{ item }">
					<span>{{nameExit(item.sjywmc)}}</span>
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
import { nameExit } from '@/pages/apply/name';
import listHistoryFn from './list_history.js';
export default {
	name: 'list_history',
	inject: ['refreshCurrentPageFn','hiddenLoadFn'],
	components: {notice},
	data() {
		return {
			nameExit,
			lcArr:['申请','受理','交款','审批'],//1申请-2受理-3支付-4审批-5簿记-6出证-7归档-8办结
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			versionType: window.baseConfig.versionType,
			isLoad:true,
			searchData:{},
			pageSetData:{},
			tablePageData: {
				currPageNo: 1, //当前页
				pageSize: 20, //每页显示多少
				pageTotal: 0, //总页数
				total: 0 //总数
			},
			resultRefH:0,
			multipleMode:false,
			listLoad:false,
			headers:[],
			listData:[],
			listSelectArr:[]
		};
	},
	created() {},
	async mounted() {
		console.log(11)
		await listHistoryFn.init(this)
	},
	methods: {
		//上拉加载
		async pullLoadingFn(){
			if(!this.listLoad){
				await document.activeElement.blur();
				await this.$loading.show()
				this.listLoad = true;
				this.tablePageData.currPageNo++;
				await listHistoryFn.getListDataFn();
			}	
		},
		//搜索
		async searchFn(){
			await document.activeElement.blur();
			console.log(this.searchData)
			await this.$loading.show()
			this.tablePageData.currPageNo = 1;
			await listHistoryFn.getListDataFn();
		},
		//取消
		async cancelFn(item){
			await this.$api.ywCancel({ ywbh: item.ywbh, hddyxh: item.hddyxh }).then(async res => {
				listHistoryFn.init(this)
			});
		},
		//撤件
		revokeFn(item){
			if (item.llywmc.indexOf('现房') != -1) {
				this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
			} else if (item.llywmc.indexOf('期房') != -1) {
				this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
			} else if (item.llywmc.indexOf('存量房') != -1) {
				this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
			}
		},
		//流程进度
		async goProcessFn(item) {
			await this.$loading.show();
			if (item.xtmc&&item.xtmc == '一体化') {
				this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
			} else {
				this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
			}
		},
		//详情
		async goDetailFn(item) {
			await this.$loading.show();
			if(item.llywmc.indexOf('测绘成果备案新建') != -1&&item.hdmc=='申请'){
			  this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh,ywxh: item.hddyxh });
			}else{
				if(item.llywmc.indexOf('资金监管协议')!=-1){
					this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.hddyxh });
				}else if(item.llywmc.indexOf('资金监管收款')!=-1){
					this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.hddyxh });
				}else if(item.llywmc.indexOf('资金监管付款')!=-1){
					this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.hddyxh });
				}else if (item.llywmc.indexOf('预售许可') != -1) {
					this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
				}else if (item.llywmc.indexOf('建设进度查勘') != -1) {
					this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
				} else if (item.llywmc.indexOf('幢价格会商') != -1) {
					this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
				} else if (item.llywmc.indexOf('现售许可') != -1) {
					this.$bit.router.push('/detailXianShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
				} else {
					if (this.$bit.isStaffFn(item,item)==='是') {
						this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.xgrdwjs&&item.xgrdwjs.indexOf('经纪企业') != -1 && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
						this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.llywmc.indexOf('现房') != -1) {
						this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.llywmc.indexOf('期房') != -1) {
						this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else if (item.llywmc.indexOf('存量房') != -1) {
						this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
					} else {
						this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
					}
				}
			}
		},
		//发起人
		//20200928 发起人 可取消撤回 判断发起人 非限制权 已登修改人，限制权法院、住建/房管、资规
		isFQR(item) {
			let isFQR = false;
			if (this.lcArr.indexOf(item.hdmc)!=-1 && (item.hddyxh == '15781' || item.hddyxh == '15931')) {
				//预售\现售许可业务单独判断
				let grqch = item.jd_grqch;
				let zjhm = item.jd_zjhm;
				if (this.grInfo.dqdwlb == '开发企业' && grqch && grqch != null && zjhm && zjhm != null) {
					if (grqch == this.grInfo.grqch && zjhm == this.grInfo.zjhm) {
						isFQR = true;
					}
				}
			} else if (item.xgrdwqc&&item.xgrqc&&item.xgrzjhm&&item.xgrdwjs) {
				let grqch = item.xgrqc;
				let zjhm = item.xgrzjhm;
				let qllb = item.hdczqllb;
				let dwlb = item.xgrdwjs;
				let dwqch = item.xgrdwqc;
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
					if (this.grInfo.dwinfo && (this.grInfo.dwinfo.dwlb.indexOf('法院')!=-1|| this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1|| this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1)) {
						isFQR = true;
					}
				}
			} else {
				isFQR = false;
			}
			return isFQR;
		},
	}
};
</script>

<style lang="scss" src="./list_history.scss" scoped></style>
