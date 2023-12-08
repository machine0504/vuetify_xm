<template>
	<div class="yewu-box">
		<div class="search-area" ref="searchRef">
			<div class="search-div">
				<div class="r">
					<bit-input class="search-input" label="请输入关键字" v-model="query" auto-grow></bit-input>
					<bit-input class="search-input" label="" v-model="query" auto-grow></bit-input>
					<v-btn @click="searchDataFn" class="mb-1 ml-2 mt-1" color="primary">
						<v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
						搜索
					</v-btn>
				</div>
			</div>
		</div>
		<div class="result-area" ref="resultRef">
			<v-data-table
				class="bit-table-2"
				ref="bitTable2Ref"
				:headers="headers"
				:items="listData"
				hide-default-footer
				fixed-header
				disable-pagination
				:height="resultRefH - 1"
				v-tablePullLoading:[listLoad]="pullLoadingFn"
				disable-filtering
				disable-sort
			>
				<template v-slot:item.btns="{ item }">
					<span style="width: 0 !important;"></span>
					<v-btn v-if="item.htscZt&&item.htscZt==1" @click="deletePersonCollectFn(item)" class="ml-1 l0" color="warning">取消收藏</v-btn>
					<v-btn v-else @click="savePersonCollectFn(item)" class="ml-1 l0" color="primary">收藏</v-btn>
					
					<v-btn @click="goDetail(item)" class="ml-1 l0" color="primary">详情</v-btn>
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
	</div>
</template>

<script>
export default {
	name: 'list_fyxx',
	components: {},
	data() {
		return {
			versionType: window.baseConfig.versionType,

			ywbh: '',
			zt: 0,

			listData: [],
			searchData: '',
			resultRefH: 0,

			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			pageInfo: {
				currPageNo: 1,
				pageSize: 20
			},
			query: '',
			ywxh: '',
			//为了脱敏所以坐落不显示房子的真实坐落  仅显示项目名称
			headers: [
				{ text: '座落 ', align: 'center', value: 'zl' },
				{ text: '户型', align: 'center', value: 'hx' },
				{ text: '建筑面积', align: 'center', value: 'jzmj' },
				{ text: '楼层', align: 'center', value: 'lc' },
				{ text: '朝向', align: 'center', value: 'cx' },
				{ text: '装修', align: 'center', value: 'zx' },
				{ text: '售价', align: 'center', value: 'cjjg' },
				{ text: '联系人电话', align: 'center', value: 'yddhhm' },
				{ text: '经纪企业名称', align: 'center', value: 'xgrdwqc' },
				{ text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
			],

			listLoad: false,
			isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
			showLIstMore: false
		};
	},
	created() {
		this.ywxh = this.$route.query.ywxh;
		this.searchFn();
	},
	mounted() {
		this.$refs.resultRef.style.height = `calc(100% - ${70}px)`;
		this.resultRefH = this.$refs.resultRef.offsetHeight;
	},
	computed: {},
	methods: {
		//搜索时点击的方法
		searchDataFn() {
			this.pageInfo = {
				currPageNo: 1,
				pageSize: 20
			};
		},
		//滚动时列表查询
		pullLoadingFn() {
			if (this.showLIstMore) {
				this.$message.error('已无更多数据');
				return false;
			}
			if (!this.listLoad) {
				this.listLoad = true;
				this.pageInfo.currPageNo = this.pageInfo.currPageNo + 1;
				this.$http.post('/bms/search/pageQueryCQFyfbAllList', { ...this.pageInfo }).then(res => {
					this.$loading.hide();
					this.listLoad = false;

					if (res.rows.length < 20) {
						this.showLIstMore = true;
					}
					if (this.pageInfo.currPageNo == 1) {
						this.yewuItems = res.rows;
					} else {
						this.yewuItems = [...this.yewuItems, ...res];
					}
				});
			}
		},

		//初始化
		async searchFn() {
			this.$http.post('/bms/search/pageQueryCQFyfbAllList', { ...this.pageInfo }).then(res => {
				this.listData = res.rows;
			});
		},
		goDetail(item) {
			this.$loading.show();
			this.$router.push(`/fwfb_xq?ywbh=${item.ywbh}&ywxh=${80030}`);
		},
		//收藏
		async savePersonCollectFn(item){
			await this.$loading.show();
			await this.$http.post('/bussinfo/savePersonCollect',{ywbh:item.ywbh},{ bitload: false }).then(async res=>{
				item.htscZt = 1;
				await this.$loading.hide();
				await this.$message.success('收藏成功!');
			})
		},
		//取消收藏
		async deletePersonCollectFn(item){
			await this.$loading.show();
			await this.$http.post('/bussinfo/deletePersonCollect',{ywbh:item.ywbh},{ bitload: false }).then(async res=>{
				item.htscZt = 0;
				await this.$loading.hide();
				await this.$message.success('取消成功!');
			})
		}
	}
};
</script>

<style lang="scss" scoped>
.yewu-box {
	display: flex;
	padding: 10px 10px;
	flex-direction: column;
	height: 100%;
	box-sizing: border-box;
}
.info-box {
	overflow: hidden;
	overflow-y: scroll;
}
.table-div {
	width: 100%;
	overflow: hidden;
	overflow-y: scroll;
	padding-bottom: 40px;
}
.table-div::-webkit-scrollbar {
	display: none;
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
