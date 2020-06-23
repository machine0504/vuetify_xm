<template>
	<div class="page-list pa-3">
		<!-- 历史记录 -->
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
				<span style="display: inline-block;margin-top: 10px;">暂时没有数据</span>
			</template>
		</v-data-table>
		<v-pagination v-if="+listData.length>+pageSize"  v-model="pageSize" :length="pageTotal"></v-pagination>
	</div>
</template>
<script>
export default {
	name: 'list',
	components: {},
	data() {
		return {
			currPageNo:1, //当前页
			pageSize:10, //每页显示多少
			pageTotal: 0, //总页数
			headers: [
				{ text: '业务编号', align: 'center', sortable: false, class:'bit-table-header', width:150, value: 'ywbh' },
				{ text: '坐落', align: 'center', sortable: false, class:'bit-table-header', value: 'zl' },
				{ text: '出受人', align: 'center', sortable: false, class:'bit-table-header', width:140, value: 'yd_grqch' },
				{ text: '买受人', align: 'center', sortable: false, class:'bit-table-header', width:140, value: 'grqch' },
				{ text: '状态', align: 'center', sortable: false, class:'bit-table-header', width:230, value: 'zt' },
				{ text: '操作', align: 'center', sortable: false, class:'bit-table-header', width:250, value: 'btns' }
			],
			listData: []
		};
	},
	async created() {
		await this.$loading.show();
		await this.getMyHistory();
		
	},
	methods: {
		//获取历史记录
		async getMyHistory(){
			await this.$api.getMyHistory({pageSize:this.pageSize,currPageNo:this.currPageNo,query:{}}).then(async res=>{
				this.pageSize = res.pageSize;
				this.currPageNo = res.currPageNo;
				this.pageTotal = res.pageTotal;
				//this.total = res.total;
				this.listData = res.rows;
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(err=>{})
		},
		//撤销
		async revokeFn(ywbh){
			await this.$confirm(`确定要撤销业务编号: ${ywbh}的申请?`,[{text:'暂不撤销'},{
				text:'撤销',
				onPress:async()=>{
					await this.$loading.show();
					await this.$api.revokeMyHistory({ywbh}).then(async res=>{
						await this.getMyHistory();
						await this.$message.success('撤销成功!')
					}).catch(err=>{})
				}
			}])
		},
		//去 详情
		goDetailFn(item){
			this.$bit.router.push('/detail',{ywbh:item.ywbh})
		},
		//去流程进度
		goProcessFn(item){
			this.$bit.router.push('/process',{ywbh:item.ywbh,login_sfyd:item.login_sfyd})
		}
	}
};
</script>
<style lang="scss" scoped>
	.page-list{
		width: 100%;
		height: 100%;
	}
	.bit-table{
		width: 100%;
		height: calc(100% - 45px);
	}
</style>
