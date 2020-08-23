<template>
	<v-container fluid>
		<template>
			<div class="bit-title">
				<bit-title title="文档列表"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<v-card-text class="py-0">
						<!-- <v-row>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="文档类别" v-model="item.wdlb" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="文档名称" v-model="item.wdmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="文档名称" v-model="item.wdmc" disabled></bit-input>
							</v-col>
						</v-row> -->
						<bit-res-word :obj="item" :fthis="this"></bit-res-word>
					</v-card-text>
				</v-card>
				<!-- 加载更多区域 -->
				<bit-loadmore :more_status="more_status" @fatherFn="loadMore()" :list="ziyuanItems"></bit-loadmore>
			</div>
		</template>
	</v-container>
</template>

<script>
	import Vue from 'vue';
	export default {
		data: () => ({
			yewuItems: [],
			ziyuanItems: [],
			ywdl: null,
			ywxh: null, //业务序号
		}),
		created() {
			this.ywdl = this.$route.query.ywdl;
			this.ywxh = this.$route.query.ywxh;
			this.ywdy = this.$route.query.ywdy;
			console.log("文档反馈");
			this.setTitle();
			this.loadMore(true);

		},
		computed: {},
		methods: {
			setTitle() {
				this.$setAppBar("文档反馈")
			},
			//可操作的资源
			loadMore(ifRefresh) {
				let postData = {
					query: {
						zt: 1,
					}
				};
				this.p_loadMore(this, "ziyuanItems", "/wd/queryWdList", postData, ifRefresh, null)
			},
			detail(_item) {
				this.$bit.router.push('/ctt/word/detail', {
					ywdy: this.ywdy,
					ywbh: _item.ywbh,
					ywdl: this.ywdl,
					ywxh: this.ywxh,
					wdbm: _item.wdbm
				}, true)
			},
		}
	}
</script>

<style>
</style>
