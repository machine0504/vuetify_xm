<template>
	<v-container fluid>
		<template>
			<div class="bit-title">
				<bit-title title="文档筛选"></bit-title>
			</div>
			<v-col cols="12" class="py-2">
				<bit-input  label="业务编号" v-model="ywbh" placeholder="请输入业务编号" clearable></bit-input>
				<bit-select :noDefault='true' label="文档类别" v-model="wdlb"  item-text="dickey" item-value="dickey"  :items="$selectList.wdlb" ></bit-select>
				<bit-input  label="文档名称" v-model="wdmc" placeholder="支持模糊查询" clearable></bit-input>
			</v-col>
			<v-card-actions class="d-flex justify-space-around">
				<v-btn color="primary" @click="submit">
					查询
				</v-btn>
			</v-card-actions>
			<div class="bit-title">
				<bit-title :title="'文档列表'+'('+ziyuanItems.length+')'"></bit-title>
			</div>
			<div>
				<v-card class="mb-6 blue lighten-5" v-for="(item,index) in ziyuanItems" :key="index">
					<!-- <bit-res-word :obj="item" :fthis="this" :ifEdit="isAdd" :isAdd="isChange" :iskfqy="iskfqy" :canEditLh="canEditLh"></bit-res-word> -->
					<v-card-text class="py-0">
						<v-row>
							<v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="业务步骤" v-model="item.bzmc" disabled></bit-input>
							</v-col>
							<!-- <v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="业务状态" v-model="item.ztmc" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="完成时间" v-model="item.wcsj" disabled></bit-input>
							</v-col> -->
							<v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="文档类别" v-model="item.wdlb" disabled></bit-input>
							</v-col>
							<v-col cols="12" sm="12" md="6" lg="6">
								<bit-input auto-grow label="文档名称" v-model="item.wdmc" disabled></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
					<v-card-actions class="d-flex justify-space-around">
						<v-btn color="primary" @click="detail(item)">
							查看文档
						</v-btn>
					</v-card-actions>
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
			wdmc:null,
			wdlb:null,
			ywbh:null,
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
			//可操作的资源列表
			submit() {
				let query = {
						zt: 1,
						ywxh: this.ywxh,
						wdmc:this.wdmc,
						wdlb:this.wdlb,
						ywbh:this.ywbh 
				};
				this.$http.post('/wd/queryWdList',{"currPageNo": 1,"pageNo": 1, "pageSize": 20,query}).then(res=>{
			        this.$loading.hide()
					this.ziyuanItems = res.rows
			    })
			},
			
			//可操作的资源
			loadMore(ifRefresh) {
				let postData = {
					query: {
						zt: 1,
						ywxh: this.ywxh,
						wdmc:this.wdmc,
						wdlb:this.wdlb,
						ywbh:this.ywbh 
					}
				};
				this.p_loadMore(this, "ziyuanItems", "/wd/queryWdList", postData, ifRefresh, null)
			},
			detail(item) {
				var sfBg=false;
			    this.$router.push('/ctt/ht/editTemplate?wdbm='+item.wdbm +(sfBg ? '&type=bg' : ''))
			}
		}
	}
</script>

<style>
</style>
