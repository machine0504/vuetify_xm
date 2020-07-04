<template>
    <div class="page-apply pa-4" v-if="!isLoad">
		<v-form ref="form" lazy-validation v-if="!isErr">
			<!-- 活动 -->
			<template v-if="ywdy">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="活动"></bit-title></div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="业务大类" :value="ywdy.ywdy.hdmc"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="业务小类" :items="ywdy.ywxl" item-text="hdmc" item-value="hdmc"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="成交价格"  suffix="元" ></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
			
			<!-- 已登房 -->
			<template v-if="modulesData&&modulesData.yd_f">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登房"></bit-title></div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="登记代码" :value="modulesData.yd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="坐落" :value="modulesData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="规划用途" :value="modulesData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="建筑结构" :value="modulesData.yd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="建筑面积" suffix="㎡" :value="modulesData.yd_f.zhlist[0].hlist[0].jzmj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="套内面积" suffix="㎡" :value="modulesData.yd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
			
			<!-- 已登人 -->
			<template v-if="modulesData&&modulesData.yd_r">
				<div class="modules-div">
					<div class="bit-title"><bit-title title="已登房"></bit-title></div>
					<v-card outlined>
						<v-card-text class="pa-2 pb-3">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="登记代码" :value="modulesData.yd_f.zhlist[0].hlist[0].hdjdydm"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="坐落" :value="modulesData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="规划用途" :value="modulesData.yd_f.zhlist[0].hlist[0].zl"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled auto-grow label="建筑结构" :value="modulesData.yd_f.zhlist[0].hlist[0].jzjg1"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="建筑面积" suffix="㎡" :value="modulesData.yd_f.zhlist[0].hlist[0].jzmj"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="套内面积" suffix="㎡" :value="modulesData.yd_f.zhlist[0].hlist[0].tnjzmj"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</template>
			
		</v-form>
	</div>
</template>
<script>

export default {
    components:{},
	data(){
	    return{
			isLoad:true,
			isErr:false,
			ywdy:null,
			hdjdydm:'',
			ywxh:'',
			ywbh:'',
			modulesData:{}
	    }
	},
	async activated(){
		if(this.hdjdydm+''!= this.$route.query.hdjdydm+''||this.ywxh+'' != this.$route.query.ywxh+''){
			this.hdjdydm = this.$route.query.hdjdydm;
			this.ywxh = this.$route.query.ywxh;
			await this.init();
		}
	},
	methods:{
		//初始化
		async init(){
			await this.$loading.show();
			await this.$api.getYwdy({ywmcxh:this.$route.query.ywxh}).then(async res=>{
				this.ywdy = res;
				await this.getHouseDetail();
			})	
		},
		//根据hdjdydm获取房屋信息
		async getHouseDetail(){
			await this.$api.getHouseDetail({hdjdydm:this.hdjdydm}).then(async res=>{
				this.modulesData = {...res};
				this.isLoad = false;
				this.isErr = false;
				await this.$loading.hide();
			}).catch(err=>{this.isLoad = false;this.isErr = true;})
		},
	}
	
}
</script>
<style lang="scss" scoped>
   
</style>
