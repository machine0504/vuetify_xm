<template>
    <div class="page-list pa-3" v-if="!isLoad">
    	<!-- 历史记录 -->
    	<div class="list-list-div">
    		<v-row>
    			<v-col cols="12" sm="12" md="6" lg="4" v-for="(list, index) in listData" :key="index">
    				<v-card>
    					<v-card-title class="pa-2">
							<div class="bt-div">
								<div class="l">
									<div class="t" v-if="list.login_sfyd=='已登'">卖房</div>
									<div class="t" v-if="list.login_sfyd=='将登'">买房</div>
									<div class="b" v-if="list.cjsj">创建时间: {{$bit.subStr(list.cjsj)}}</div>
								</div>
								<div class="r" v-if="list.login_sfyd=='已登'&&list.sfsqr=='是'&&list.bzmc=='申请'"><v-btn class="mx-2" dark small color="pink" @click="revokeFn(list.ywbh)"><v-icon left dark>mdi-delete</v-icon>撤销</v-btn></div>
							</div>
						</v-card-title>
    					<v-card-text class="pa-2">
    						<bit-input disabled label="业务编号" :value="list.ywbh"></bit-input>
    						<bit-input disabled auto-grow label="坐落" :value="list.zl"></bit-input>
    						<bit-input disabled auto-grow label="状态" :value="$bit.listStatus(list).str"></bit-input>
    					</v-card-text>
    					<v-card-actions class="pa-2" style="margin-top: -15px;justify-content: flex-end;">
							<v-btn large color="primary" @click="goProcessFn(list)">查看流程进度</v-btn>
							<v-btn large color="primary" @click="goDetailFn(list)">查看详情</v-btn>
						</v-card-actions>
    				</v-card>
    			</v-col>
    		</v-row>
    	</div>
    </div>
</template>
<script>
export default {
	name:'list',
    components:{},
	data(){
	    return{
			isLoad:true,
			pageSize:10,
			currPageNo:1,
			pageTotal:0,
			total:0,
			listData:[]
	    }
	},
	async mounted() {
		await this.$loading.show();
		await this.getMyHistory();
	},
	methods:{
		//获取历史记录
		async getMyHistory(){
			await this.$api.getMyHistory({pageSize:this.pageSize,currPageNo:this.currPageNo,query:{}}).then(async res=>{
				this.pageSize = res.pageSize;
				this.currPageNo = res.currPageNo;
				this.pageTotal = res.pageTotal;
				this.total = res.total;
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
		goDetailFn(list){
			this.$bit.router.push('/detail',{ywbh:list.ywbh})
		},
		//去流程进度
		goProcessFn(list){
			this.$bit.router.push('/process',{ywbh:list.ywbh,login_sfyd:list.login_sfyd})
		}
	}
	
}
</script>
<style lang="scss" scoped>
    .bt-div{
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		.l{
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: flex-start;
			.t{
				
			}
			.b{
				font-size: 14px;
				color: rgba(0,0,0,.6);
				line-height: 16px;
			}
		}
		.r{
			line-height: 34px;
		}
	}
</style>
