<template>
	<v-container fluid>
		<div class="bit-title">
			<bit-title title="文档反馈">
				<template slot="btn">
					<v-btn depressed text color="primary">
						<v-icon size="18">mdi-refresh</v-icon>
						<span style="line-height: 20px;">刷新</span>
					</v-btn>
				</template>
			</bit-title>
		</div>
		<div>
			<v-card class="mb-6 orange lighten-5" v-for="(item,index) in items" :key="index">
				<v-card-text class="py-0">
					<v-row>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="文档类别" v-model="item.wdlb" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="文档名称" v-model="item.wdmc" disabled></bit-input>
						</v-col>
						<v-col cols="12" sm="12" md="6" lg="4">
							<bit-input auto-grow label="文档编码" v-model="item.wdbm" disabled></bit-input>
						</v-col>
					</v-row>
				</v-card-text>
				<v-card-actions class="d-flex justify-space-around">
				</v-card-actions>
			</v-card>
			<!-- 加载更多区域 -->
			<bit-loadmore :more_status="more_status" @fatherFn="loadMore()" :list="items"></bit-loadmore>
		</div>
		<v-btn color="blue darken-3" class="btnzIndex nav_btn_fab_b_1" fab fixed dark right bottom @click="detail()">
			新建
		</v-btn>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	export default {
		data: () => ({
			items: [],
			ywdl: null,
			ywxh: null, //业务序号
		}),
		created() {
			this.ywxh = this.$route.query.ywxh;
			console.log("创建");
			this.loadMore(true);
		},
		computed: {},
		methods: {
			loadMore(ifRefresh) {
				let postData = {
					query: {
						ywxh: 9089,
						zt: 0
					}
				};
				this.p_loadMore(this, "items", "/v1/business/getAllyw/page", postData, ifRefresh, null)
			},

			detail(_item) {
				if (_item) {
					if (this.ywdl == 8899) { //
						this.$bit.router.push('/ctt/res/djq/merge', {
							ywbh: _item.ywbh,
							ywdl: this.ywdl,
							ywxh: this.ywxh,
						}, true)
					}
				} else {
					this.$bit.router.push('/ctt/word/detail', {
						ywxh: this.ywxh,
					}, true)
				}
			},
		}
	}
</script>

<style>
</style>
