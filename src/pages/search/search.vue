<template>
   <div class="page-search pa-4">
		 <div class="search-div">
		 	<template >
		 		<v-card class="mb-5" >
		 			<v-card-text class="pa-2 pb-3">
		 				<v-row class="pa-0 ma-0">
		 					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
		 						<bit-input disabled auto-grow label="小区/院号" ></bit-input>
		 					</v-col>
		 					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
		 						<bit-input disabled auto-grow label="坐落" ></bit-input>
		 					</v-col>
		 					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
		 						<bit-input disabled auto-grow label="业务名称" ></bit-input>
		 					</v-col>
		 					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
		 						<bit-input disabled auto-grow label="创建时间" ></bit-input>
		 					</v-col>
		 					<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
		 						<bit-input disabled auto-grow label="坐落" ></bit-input>
		 					</v-col>
		 				</v-row>
		 				<div class="btn-div mt-2" style="display: flex;justify-content: space-around;align-items: center;flex-wrap: nowrap;">
		 					<v-btn class="ml-1" color="error" >取消申请</v-btn>
		 					<v-btn class="ml-1" color="primary" >查看进度</v-btn>
		 					<v-btn class="ml-1" color="primary" >详情</v-btn>
		 				</div>
		 			</v-card-text>
		 		</v-card>
		 	</template>
		 	<template >
		 		<bit-empty tip=""></bit-empty>
		 	</template>
		 </div>
	 </div>
</template>
<script>
export default {
  components:{},
	data(){
	    return{
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				ywxh:null,
				ywdy:null,
				searchType:null,
				keyword:{}
	    }
	},
	async mounted() {
		await this.init();
	},
	methods:{
		//初始化
		async init(){
			this.searchType = null;
			if (this.$route.query.ywxh){
				this.ywxh = this.$route.query.ywxh;
				
				await this.getYwdyFn();
			}else{
				await this.$confirm('ywxh不存在!',[{text:'知道了'}])
			}
		},
		//根据ywxh获取业务定义
		async getYwdyFn(){
			await this.$api.getYwdy({ywmcxh: this.ywxh}).then(async res=>{
				this.ywdy = res;
				if (this.ywdy.ywxl.length == 0) {
					this.ywdy.ywxl.push(this.ywdy.hddy);
				}
				if(this.ywdy.hddy.llywmc.indexOf('存量房')!=-1){
					this.searchType = 'YWBLF'
				}else{
					this.searchType = 'YWBLZH'
				}
			})
		},
		//获取幢列表（商品房）
		async getZhDataFn(){
			
		},
		//获取房列表（存量房）
		async getFDataFn(){
			
		}
		
		
	}
	
}
</script>
<style lang="scss" scoped>
    
</style>
