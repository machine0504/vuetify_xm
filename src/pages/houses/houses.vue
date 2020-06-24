<template>
	<div class="page-houses pa-4" v-if="!isLoad">
		<template v-if="listData.length>=0">
			<!-- 查询 -->
			<div class="search-div px-3" style="display: flex;justify-content: space-between;align-items: center;">
				<v-row style="display: flex;flex-wrap: wrap;justify-content: flex-start;align-items: center;">
					<v-col class="py-0" cols="12" xs="12" sm="12" md="5" lg="4">
						<bit-input style="margin-bottom: 0;" label="预售许可证" clearable placeholder="请输入预售许可证"></bit-input>
					</v-col>
					<v-col class="py-0" cols="12" xs="12" sm="12" md="5" lg="4">
						<bit-input style="margin-bottom: 0;" label="房屋坐落" clearable placeholder="请输入房屋坐落"></bit-input>
					</v-col>
					<div class="px-3 pt-4" style="flex: 1; display: flex;justify-content: flex-end;align-items: center;">
						<v-btn color="primary" min-width="120px"><v-icon size="18">mdi-magnify</v-icon>搜索</v-btn>
					</div>
				</v-row>
			</div>
			<!-- 结果 -->
			<div class="result-div mt-5 mt-md-10 mt-lg-12">
				<v-data-table class="bit-table" mobile-breakpoint="960" :headers="headers" :page.sync="pageSize" :items-per-page="pageSize" @page-count="pageCount = $event" :items="listData" hide-default-footer>
					<template v-slot:item.btns="{ item }">
						<v-btn v-if="item.login_sfyd=='已登'&&item.sfsqr=='是'&&item.bzmc=='申请'" class="ml-1" color="error" @click="revokeFn(item.ywbh)">撤销</v-btn>
						<v-btn class="ml-1" color="primary" @click="goProcessFn(item)">流程进度</v-btn>
						<v-btn class="ml-1" color="primary" @click="goDetailFn(item)">详情</v-btn>
					</template>
					<template v-slot:item.zt="{ item }">
						 <span style="color: #F0AD4E;">{{$bit.listStatus(item).str}}</span>
					</template>
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据">
							<template v-slot:btn>
								<v-btn small dark color="cyan"><v-icon size="16">mdi-refresh</v-icon>重新获取</v-btn>
							</template>
						</bit-empty>
					</template>
				</v-data-table>
				<v-pagination v-if="+listData.length>+pageSize"  v-model="pageSize" :length="pageTotal"></v-pagination>
			</div>
		</template>

	</div>
</template>
<script>
export default {
	name: 'my-houses',
	components: {},
	data() {
		return {
			isLoad: true,
			currPageNo:1, //当前页
			pageSize:10, //每页显示多少
			pageTotal: 0, //总页数
			headers: [],
			listData: []
		};
	},
	async created() {
		//商品房搜索 配置
		this.headers = [
			{ text: '预售许可证', align: 'center', sortable: false, class:'bit-table-header', width:150, value: 'ywbh' },
			{ text: '坐落', align: 'center', sortable: false, class:'bit-table-header', value: 'zl' },
			{ text: '出受人', align: 'center', sortable: false, class:'bit-table-header', width:140, value: 'yd_grqch' },
			{ text: '买受人', align: 'center', sortable: false, class:'bit-table-header', width:140, value: 'grqch' },
			{ text: '状态', align: 'center', sortable: false, class:'bit-table-header', width:150, value: 'zt' },
			{ text: '操作', align: 'center', sortable: false, class:'bit-table-header', width:250, value: 'btns' }
		]
	},
	async mounted() {
		await this.$loading.show();
		this.ywxh = this.$route.query.ywxh;
		await this.getHouseInfoFn();
		await this.$loading.hide();
	},
	methods: {
		//获取房屋信息
		async getHouseInfoFn() {
			await this.$api.searchHouse({}).then(async res=>{
				this.listData = res.fwxx;
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(err=>{this.isLoad = false;})
		},
		//返回权利人
		returnQlrFn(qlr){
			let qlrStr = '';
			qlr.forEach((val,index)=>{
				qlrStr += (index>0?', ':'') + val.grqch
			});
			return qlrStr;
		},
		//出售房屋 //抵押2031 //不抵押2011 皖(2018)铜陵市不动产权第0038160号
		goSellerFn1(house){
			house.ywxh = this.ywxh;
			this.$bit.router.push('/seller',house,true)
		},
		goSellerFn2(house){
			this.$bit.router.push('/seller',{djywzmzsh:encodeURIComponent(house.qlr[0].djywzmzsh),ywxh:2011})
		}
	}
};
</script>
<style scoped lang="scss">
.btn-div {
	margin-bottom: 5px;
	display: flex;
	justify-content: flex-end;
	align-items: center;
}
</style>
