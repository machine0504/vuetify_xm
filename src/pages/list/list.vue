<template>
	<div class="page-list pa-4" v-if="!isLoad">
		<template v-if="listData.length>=0">
			<!-- 查询 -->
			<div class="search-div" style="display: flex;justify-content: space-between;align-items: center;">
				<v-row style="display: flex;flex-wrap: wrap;justify-content: flex-start;align-items: center;">
					<v-col class="py-0 px-4" cols="12" xs="12" sm="12" md="5" lg="4" style="display: flex;justify-content:space-between;align-items: center;">
						<v-text-field class="pt-0 mt-0" clearable outlined hide-details v-model="keyword" placeholder="输入关键词筛选" append-icon="mdi-filter"></v-text-field>
					</v-col>
				</v-row>
			</div>
			<!-- 结果 -->
			<div class="result-div mt-4 mt-md-8 mt-lg-10">
				<v-data-table class="bit-table" :headers="headers" :items="listData" :search="keyword" mobile-breakpoint="960" hide-default-footer>
					<template v-slot:item.btns="{ item }">
						<v-btn class="ml-1" color="primary" @click="goLPBFn(item)">楼盘表<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon></v-btn>
					</template>
					<template v-slot:no-data>
						<bit-empty tip="未获取到数据"></bit-empty>
					</template>
					<template v-slot:no-results>
						<bit-empty tip="未匹配到数据"></bit-empty>
					</template>
				</v-data-table>
				<!-- <v-pagination v-if="+listData.length>+pageSize"  v-model="pageSize" :length="pageTotal"></v-pagination> -->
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
			grInfo: this.$store.getters['userInfo/get'],
			isLoad: true,
			ywxh:'',
			keyword:'',
			currPageNo:1, //当前页
			pageSize:10, //每页显示多少
			pageTotal: 0, //总页数
			headers: [],
			listData: []
		};
	},
	async created() {
		await this.$loading.show();
		if(this.$route.query.ywxh){
			this.ywxh = this.$route.query.ywxh;
			await this.init();
		}
		
		await this.$loading.hide();
	},
	methods: {
		//初始化
		async init(){
			if(+this.ywxh==2031){
				this.headers = [
					{ text: '幢编码', align: 'center', sortable: false, class:'bit-table-header', width:"20%", value: 'zhbm' },
					// { text: '小区', align: 'center', sortable: false, class:'bit-table-header', width:"30%", value: 'xqyh' },
					{ text: '幢号', align: 'center', sortable: false, class:'bit-table-header',width:"30%", value: 'jzwmc' },
					{ text: '操作', align: 'center', sortable: false, class:'bit-table-header',width:"20%", value: 'btns' }
				];
				await this.getZhDataFn();
			}else if(+this.ywxh==1111){
				this.headers = [
					{ text: '房屋坐落', align: 'center', sortable: false, class:'bit-table-header', width:"25%", value: 'zl' },
					{ text: '权利人', align: 'center', sortable: false, class:'bit-table-header', width:"35%", value: 'qlr' },
					{ text: '建筑面积', align: 'center', sortable: false, class:'bit-table-header',width:"20%", value: 'jzmj' },
					{ text: '操作', align: 'center', sortable: false, class:'bit-table-header',width:"20%", value: 'btns' }
				];
				await this.getHouseInfoFn();
			}
		},
		//获取幢列表
		async getZhDataFn(){
			console.log(this.grInfo.dwinfo)
			await this.$http.post('/businesslpb/getLpbZh1',{ywxh:this.ywxh,dwqch:this.grInfo.dwinfo.dwqch}).then(async res=>{
				if(res.zh1){
					this.listData = res.zh1;
					this.isLoad = false;
					await this.$loading.hide();
				}else{
					await this.$loading.hide();
					this.isLoad = false;
					await this.$message.error('未查询到房屋信息!')
				}
			}).catch(err=>{this.isLoad = false;})
		},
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
		},
		//楼盘表
		goLPBFn(item){
			this.$bit.router.push('/louPanBiao',{zxh:encodeURIComponent(item.zxh),ywxh:this.ywxh})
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
