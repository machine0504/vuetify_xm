<template>
	<div class="page-list pa-4" v-if="!isLoad">
		<template>
			<!-- 查询 -->
			<template>
				<div class="search-div">
					<div class="l">
						<v-text-field type="search" class="input-no-border" placeholder="全称" v-model="keyword" @keydown="keydownFn" solo single-line hide-details clearable></v-text-field>
					</div>
					<!-- <div class="r">
						<v-btn class="mt-2 px-2 mb-2" large color="primary" @click="searchFn">
							<v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</div> -->
				</div>
				<div class="search-div">
					<div class="l">
						<v-text-field type="search" class="input-no-border" placeholder="证件号码" v-model="keyword" @keydown="keydownFn" solo single-line hide-details clearable></v-text-field>
					</div>
					<!-- <div class="r">
						<v-btn class="mt-2 px-2 mb-2" large color="primary" @click="searchFn">
							<v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</div> -->
				</div>
				<div class="search-div">
					<div class="l">
						<v-text-field type="search" class="input-no-border" placeholder="产权证号" v-model="keyword" @keydown="keydownFn" solo single-line hide-details clearable></v-text-field>
					</div>
					<!-- <div class="r">
						<v-btn class="mt-2 px-2 mb-2" large color="primary" @click="searchFn">
							<v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</div> -->
				</div>
				<div class="search-div">
					<div class="l">
						<v-text-field type="search" class="input-no-border" placeholder="坐落" v-model="keyword" @keydown="keydownFn" solo single-line hide-details clearable></v-text-field>
					</div>
					<div class="r">
						<v-btn class="mt-2 px-2 mb-2" large color="primary" @click="searchFn">
							<v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>
							搜索
						</v-btn>
					</div>
				</div>
			</template>
			<template>
				<div class="result-div mt-4 mt-md-8 mt-lg-10">
					<v-data-table
						class="bit-table"
						:headers="headers"
						:items="listData"
						item-key="listitem"
						:page="+currPageNo"
						:items-per-page="+pageSize"
						mobile-breakpoint="900"
						hide-default-footer
						fixed-header
					>
						<template v-slot:item.btns="{ item }">
							<!-- 开发企业 -->
							<template v-if="listType == 'KFQY' || listType == 'XFZ'">
								<v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
									楼盘表
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn>
								<v-btn class="ml-1 l0" color="primary" @click="goMapFn(item)">
									地图
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
							<!-- 历史记录 单位/个人 -->
							<template v-if="listType == 'DW' || listType == 'GR'">
								<!-- <v-btn class="ml-1 l0" v-if="(grInfo.grxh+''==item.cjrxh+'')&&item.hdmc=='申请'" color="error" @click="cancelFn(item)">撤销</v-btn> -->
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

						<!-- 未获取到或匹配到数据 start -->
						<template v-slot:no-data>
							<bit-empty tip="未获取到数据"></bit-empty>
						</template>
						<template v-slot:no-results>
							<bit-empty tip="未匹配到数据"></bit-empty>
						</template>
						<!-- 未获取到或匹配到数据 end -->
					</v-data-table>
					<v-pagination
						v-if="+pageTotal > 1 && listType != 'KFQY'"
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="+pageTotal"
					></v-pagination>
					<v-pagination
						v-if="listType == 'KFQY' && +listData.length > 0"
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="Math.ceil(+listData.length / +pageSize)"
					></v-pagination>
				</div>
			</template>
		</template>
		<back-Top></back-Top>
	</div>
</template>

<script>
export default {
	name: 'my-houses',
	components: {backTop: () => import("@/components/backtop/index")},
	data() {
		return {
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			ywdy: null,
			ywxh: '',
			listType: null,
			placeholder: '搜索...',
			isLoad: true,
			keyword: '',
			currPageNo: 1, //当前页
			pageSize: 10, //每页显示多少
			pageTotal: 0, //总页数
			total: 0, //总数
			headers: [],
			listData: [],
			searchHeaders:[],
			searchItems:[{}],
			search_ywbh:'',
			search_zl:''
		};
	},
	watch: {
		currPageNo(nV, oV) {
			if (this.listType !== 'KFQY') {
				this.init();
			}
		}
	},
	async mounted() {
		//判断类别 业务类:KFQY开发企业;YH银行;ZJFG住建/房管;ZGJ资规局;XFZ消费者  历史记录:GR个人;DW单位
		if (this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
		}
		if (this.ywxh) {
			//业务类
			if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb && this.grInfo.dwinfo.dwqch != '000') {
				if (this.grInfo.dwinfo.dwlb == '开发企业') {
					this.listType = 'KFQY';
					this.placeholder = '筛选关键词...';
				} else if (this.grInfo.dwinfo.dwlb == '银行') {
					this.listType = 'YH';
				} else if (this.grInfo.dwinfo.dwlb == '住建/房管') {
					this.listType = 'ZJFG';
				} else if (this.grInfo.dwinfo.dwlb == '资规局') {
					this.listType = 'ZGJ';
				}
			} else {
				this.listType = 'XFZ';
			}
		} else {
			//历史记录
			if (this.$route.query.code && this.$route.query.code == 'gRLbList') {
				this.listType = 'GR';
			} else if (this.grInfo.dwinfo && this.grInfo.dwinfo.dwlb) {
				this.listType = 'DW';
			} else {
				this.listType = 'GR';
			}
			this.placeholder = '搜索业务编号...';
		}
		await this.init();
	},
	methods: {
		//初始化 业务类:KFQY开发企业;YH银行;ZJFG住建/房管;ZGJ资规局;XFZ消费者  历史记录:GR个人;DW单位
		async init() {
			window.scrollTo(0,0);
			console.log('列表类型:', this.listType);
			//根据类别配置headers
			if (this.listType == 'DW' || this.listType == 'GR') {
				this.searchHeaders = [
					{ text: '', align: 'center', sortable: false, width: '320px', value: 'btn3' },
					{ text: '', align: 'center', sortable: false, width: '', value: 'btn2' },
					{ text: '', align: 'center', sortable: false, width: '200px', value: 'btn1' },
				]
				this.placeholder = '搜索业务编号 , 坐落......';
				await this.getGridData();
			} else if (this.listType == 'KFQY') {
				this.searchHeaders = [
					{ text: '', align: 'center', sortable: false, width: '', value: 'btn2' },
					{ text: '', align: 'center', sortable: false, width: '200px', value: 'btn1' },
				]
				this.placeholder = '搜索坐落......';
				await this.getYwdyFn(() => {
					this.getZhDataFn();
				});
			} else if (this.listType == 'XFZ') {
				this.searchHeaders = [
					{ text: '', align: 'center', sortable: false, width: '', value: 'btn2' },
					{ text: '', align: 'center', sortable: false, width: '200px', value: 'btn1' },
				]
				this.placeholder = '搜索坐落......';
				await this.getYwdyFn(() => {
					this.getZhDataFn();
				});
			}
		},
		//根据ywxh获取业务定义
		async getYwdyFn(callback) {
			await this.$api.getYwdy({
					ywmcxh: this.$route.query.ywxh
				}).then(async res => {
					this.ywdy = res;
					if (this.ywdy.ywxl.length == 0) {
						this.ywdy.ywxl.push(this.ywdy.hddy);
					}
					if (callback) {
						callback();
					}
				});
		},
		//获取历史记录（单位/个人） getHandleBussDataList
		async getGridData() {
			await this.$loading.show();
			let gridData = {};
			if (this.listType == 'DW') {
				gridData = {
					rows: this.pageSize,
					page: this.currPageNo,
					type:'company',
					query:{
						zl:this.search_zl,
						ywbh:this.search_ywbh
					}
				};
			} else if (this.listType == 'GR') {
				gridData = {
					rows: this.pageSize,
					page: this.currPageNo,
					query:{
						zl:this.search_zl,
						ywbh:this.search_ywbh
					}
				};
			}
			await this.$api.getHandleBussDataList(gridData).then(async res => {
					this.listData = res.rows;
					this.pageSize = +res.pageSize;
					this.currPageNo = +res.currPageNo;
					this.pageTotal = +res.pageTotal;
					this.total = +res.total;
					this.headers = [
						{ text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
						{ text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
						{ text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
						{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
						{ text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc' },
						{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
					];
					this.isLoad = false;
					await this.$loading.hide();
				})
				.catch(err => {
					this.isLoad = false;
				});
		},
		//获取幢列表
		async getZhDataFn() {
			await this.$loading.show();
			await this.$api.getLpbZh1({ zl:this.search_zl,ywxh: this.ywxh, dwqch: this.grInfo.dwinfo ? this.grInfo.dwinfo.dwqch : '000'}).then(async res => {
					if (res.zh1.length > 0) {
						this.headers = [
							{ text: '小区名称', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'xmmc' },
							{ text: '幢号', align: 'center', sortable: false, class: 'bit-table-header', width: '30%', value: 'lh' },
							{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '30%', value: 'zl' },
							{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '20%', value: 'btns' }
						];
						console.log(res.zh1)
						this.listData = res.zh1;
						this.isLoad = false;
						await this.$loading.hide();
					} else {
						if (this.listType == 'XFZ') {
							await this.$loading.hide();
							this.isLoad = false;
						} else {
							await this.$loading.hide();
							this.isLoad = false;
							await this.$message.error('未查询到房屋信息!');
						}
					}
				}).catch(err => {
					this.isLoad = false;
				});
		},
		//键盘
		keydownFn(e){
			if(e.keyCode==13){
				this.searchFn();
			}
		},
		//搜索
		async searchFn() {
			await document.activeElement.blur();
			if(this.keyword&&this.keyword!=''){
				this.search_ywbh = '';
				this.search_zl = '';
				if(this.listType == 'DW' || this.listType == 'GR'){
					if(this.keyword.indexOf(',')>0){
						if(/^\d+$/.test(this.keyword.split(',')[0])||/^\d+$/.test(this.keyword.split('，')[0])){
							this.search_ywbh = this.keyword.split(',')[0]||this.keyword.split('，')[0];
							this.search_zl = this.keyword.split(',')[1]||this.keyword.split('，')[1];
						}else{
							this.search_zl = this.keyword;
						}
					}else if(this.keyword.indexOf('，')>0) {
						if(/^\d+$/.test(this.keyword.split('，')[0])){
							this.search_ywbh = this.keyword.split('，')[0];
							this.search_zl = this.keyword.split('，')[1];
						}else{
							this.search_zl = this.keyword;
						}
					}else{
						console.log(/^\d+$/.test(this.keyword))
						if(/^\d+$/.test(this.keyword)){
							this.search_ywbh = this.keyword;
						}else{
							this.search_zl = this.keyword;
						}
						
					}
				}else{
					//幢
					this.search_zl = this.keyword;
				}
			}else{
				this.search_ywbh = '';
				this.search_zl = '';
			}
			this.currPageNo = 1;
			this.init();
		},
		//楼盘表
		goLPBFn(item) {
			this.$bit.router.push('/louPanBiao', { lh: encodeURIComponent(item.lh), zxh: item.zxh, ywxh: this.ywxh });
		},
		//地图
		goMapFn(item){
			console.log(item)
			this.$bit.router.push('/mymap',{searchkey:item.zhdjdydm?item.zhdjdydm:''})
		},
		//撤销
		async cancelFn(item) {
			let ywbh = item.ywbh;
			await this.$confirm(`确定要撤销业务编号：${ywbh} 的申请?`, [
				{
					text: '暂不撤销'
				},
				{
					text: '撤销申请',
					onPress: async () => {
						await this.$loading.show();
						await this.$api
							.ywCancel({ ywbh })
							.then(async res => {
								console.log(res);
								await this.$loading.hide();
							})
							.catch(err => {});
					}
				}
			]);
		},
		//流程进度
		goProcessFn(item) {
			this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
		},
		//详情
		async goDetailFn(item) {
			if(item.llywmc.indexOf('许可')!=-1){
				this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}else{
				this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}
		}
	}
};
</script>

<style lang="scss" scoped>
.btn-div {
	margin-bottom: 5px;
	display: flex;
	justify-content: flex-end;
	align-items: center;
}

.l0 {
	letter-spacing: 0 !important;
}

.search-div{
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
	padding: 0 15px;
	max-width: 960px;
	margin: 0 auto;
	.l{
		flex: 1;
		border: 2px solid #1867c0;
		border-radius: 5px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: nowrap;
	}
	.r{
		margin-left: 10px;
	}
}

</style>
