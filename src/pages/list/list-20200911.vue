<template>
	<div class="page-list pa-4" v-if="!isLoad">
		<div class="list-div">
			<template v-if="dataList.length>0">
				<v-card class="mb-5" v-for="(list,index) in dataList" :key="'index1_'+index">
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="权利人" v-model="list.grqch"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="建筑面积" v-model="list.jzmj" suffix="㎡"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="是否抵押" :color-red="list.sfdy=='是'" v-model="list.sfdy"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="是否查封" :color-red="list.sfcf=='是'" v-model="list.sfcf"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
								<bit-input disabled auto-grow label="坐落" v-model="list.zl"></bit-input>
							</v-col>
						</v-row>
						<div class="btn-div mt-2" style="display: flex;justify-content: flex-end;align-items: center;flex-wrap: nowrap;padding:0 35px;">
							<v-btn class="ml-3" color="primary" @click="goDetailFn(record)">申请</v-btn>
						</div>
					</v-card-text>
				</v-card>
			</template>
			<template v-if="recordList.length>0">
				<v-card class="mb-5" v-for="(record,index) in recordList" :key="'index2_'+index">
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="业务编号" v-model="record.ywbh"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="当前步骤" v-model="record.hdmc"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="业务名称" v-model="record.sjywmc"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="创建时间" v-model="record.cjsj"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
								<bit-input disabled auto-grow label="坐落" v-model="record.zl"></bit-input>
							</v-col>
						</v-row>
						<div class="btn-div mt-2" style="display: flex;justify-content: flex-end;align-items: center;flex-wrap: nowrap;padding:0 35px;">
							<v-btn class="ml-3" color="error" v-if="record.hdmc=='申请'&&record.cjrxh==grInfo.grxh" @click="revokeFn(record)">取消申请</v-btn>
							<v-btn class="ml-3" color="primary" @click="goProcessFn(record)">查看进度</v-btn>
							<v-btn class="ml-3" color="primary" @click="goDetailFn(record)">详情</v-btn>
						</div>
					</v-card-text>
				</v-card>
			</template>
			<template v-if="recordList.length==0&&dataList.length==0">
				<bit-empty tip=""></bit-empty>
			</template>
		</div>
	</div>
</template>

<script>
export default {
	name: 'list',
	components: {},
	data() {
		return {
			isLoad:true,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			ywxh:null,
			currPageNo: 1, //当前页
			pageSize: 10000, //每页显示多少
			pageTotal: 0, //总页数
			total: 0, //总数
			recordList:[],//历史记录
			dataList:[]//
		};
	},
	async mounted() {
		await this.init();
	},
	async beforeRouteEnter(to, from, next) {
		next();
	},
	methods: {
		//初始化
		async init(){
			this.recordList = [];
			this.dataList = [];
			if (this.$route.query.ywxh){
				this.ywxh = this.$route.query.ywxh;
				await this.$loading.show();
				await this.getFDataFn(async ()=>{
					await this.getRecordListFn();
				})
			}else{
				await this.$loading.hide();
				await this.$confirm('ywxh不存在!',[{text:'知道了'}])
			}
		},
		
		//获取房列表
		async getFDataFn(callback){
			await this.$api.getClfList({ ywxh:this.ywxh,houseType:'存量房',zjhm:this.grInfo.zjhm}).then(async res=>{
				this.dataList = res;
				if(callback){callback()}
			}).catch(err => {
				this.isLoad = false;
			});
		},
		
		//获取历史记录
		async getRecordListFn(){
			let gridData = gridData = {
				rows: this.pageSize,
				page: this.currPageNo,
				query:{
					ywxh:this.ywxh,
					type: 1,
				}
			};
			await this.$api.getHandleBussDataList(gridData).then(async res=>{
				this.recordList = res.rows;
				this.isLoad = false;
				await this.$loading.hide();
			}).catch(async err=>{
				this.isLoad = false;
				await this.$loading.hide();
			})
		},
		
		//新建业务
		createFn(){
			if(this.ywxh){
				this.$bit.router.push('/list1',{ywxh:this.ywxh});
			}
		},
		//流程进度
		goProcessFn(item) {
			if(item.xtmc=='一体化'){
				this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}else{
				this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}	
		},
		//详情
		async goDetailFn(item) {
			if(item.llywmc.indexOf('许可')!=-1){
				this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}else{
				this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.ywmcxh });
			}
		},
		//撤销
		async revokeFn(item){
			await this.$loading.show();
			await this.$api.ywCancel(item).then(async res=>{
				await this.$loading.hide();
				await this.init();
			})
		}	
	}
};
</script>

<style lang="scss" scoped>

</style>
