<template>
	<div class="page-list pa-4" v-if="!isLoad">
		<template>
			<!-- 查询 -->
			<template>
				<div class="search-div">
					<div class="r">
						<template>
							<bit-input class="search-input" v-model="keyword" auto-grow placeholder="请输入关键词搜索……"></bit-input>
						</template>
						<template>
							<v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
								<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
								搜索
							</v-btn>
						</template>
					</div>
				</div>
			</template>
			<!-- 结果 -->
			<template>
				<div class="result-div mt-4 mt-md-8 mt-lg-10">
					<v-data-table
						class="bit-table"
						:headers="headers"
						:items="listData"
						item-key="listitem"
						:page="+currPageNo"
						:items-per-page="+pageSize"
						:mobile-breakpoint="959"
						hide-default-footer
						fixed-header
					>
						<template v-slot:item.btns="{ item }">
							<!-- 历史记录 单位/个人 -->
							<template v-if="item.shuifeizt == 0">
								<v-btn class="ml-1 l0" color="primary" @click="goJiaoKuan(item)">
									交款
									<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
								</v-btn>
							</template>
						</template>

						<!-- 未获取到或匹配到数据 start -->
						<template v-slot:no-data>
							<bit-empty tip="">
							</bit-empty>
						</template>
						<template v-slot:no-results>
							<bit-empty tip=""></bit-empty>
						</template>
						<!-- 未获取到或匹配到数据 end -->
					</v-data-table>
					<v-pagination
						v-if="+pageTotal > 1"
						class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
						style="justify-content: flex-end;"
						v-model="currPageNo"
						:length="+pageTotal"
					></v-pagination>
				</div>
			</template>
		</template>
	</div>
</template>

<script>
export default {
	name: 'my-houses',
	components: {},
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
			listData: []
		};
	},
	watch: {
		currPageNo(nV, oV) {
			this.init();
		}
	},
	async mounted() {
		//判断类别 业务类:KFQY开发企业;YH银行;ZJFG住建/房管;ZGJ资规局;XFZ消费者  历史记录:GR个人;DW单位
		if (this.$route.query.ywxh) {
			this.ywxh = this.$route.query.ywxh;
		}
		this.placeholder = '搜索业务编号...';
		await this.init();
	},
	methods: {
		//初始化 业务类:KFQY开发企业;YH银行;ZJFG住建/房管;ZGJ资规局;XFZ消费者  历史记录:GR个人;DW单位
		async init() {
			await this.getGridData();
			//根据类别配置headers
		},
		//获取历史记录（单位/个人）
		async getGridData() {
			await this.$loading.show();
				await this.$http.post('/bms/search/pageSfzjPayInfoEs',{
				    pageSize: this.pageSize,
					currPageNo: this.currPageNo,
					query: this.keyword
				},{bitload:false})
				.then(async res => {
					this.listData = res.rows;
					this.pageSize = +res.pageSize;
					this.currPageNo = +res.currPageNo;
					this.pageTotal = +res.pageTotal;
					this.total = +res.total;
					this.headers = [
						{ text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
						// { text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
						{ text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
						{ text: '资金监管', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zjjg' },
						{ text: '税费', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sfje' },
						{ text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '25%', value: 'btns' }
					];
					this.isLoad = false;
					await this.$loading.hide();
				})
				.catch(err => {
					this.isLoad = false;
				});
		},
		//搜索
		async searchFn() {
			await document.activeElement.blur();
			await this.$loading.show()
			this.currPageNo = 1;
			await this.getGridData();
		},
		//流程进度
		goJiaoKuan(item) {
			if(window.baseConfig.versionType.indexOf('连云港')!=-1){
				this.$bit.router.push('/goPay_lyg', { ywbh: item.ywbh, ywxh: item.ywxh});//连云港
			}else{
				this.$bit.router.push('/goPay', { ywbh: item.ywbh, ywxh: item.ywxh});
			}
		},
		//详情
		async goDetailPay(item) {
			this.$bit.router.push('/detailPay', { ywbh: item.ywbh, ywxh: item.ywxh });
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
</style>
