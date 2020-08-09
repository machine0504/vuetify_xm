<template>
		<!-- 房屋 -->
    <div class="modules-div">
    	<div class="bit-title"><bit-title :title="title"></bit-title></div>
    	<!-- 地 -->
			<div class="modules-content">
				<v-card outlined>
					<v-card-text class="pa-2 pb-3">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input :disabled="fConfig.zd_disabled.includes('zdzl')" auto-grow label="宗地坐落" v-model="fData.zl"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input :disabled="fConfig.zd_disabled.includes('zdmj')" auto-grow label="宗地面积" v-model="fData.zdmj" suffix="㎡"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled v-if="fConfig.zd_disabled.includes('zdyt')" auto-grow label="宗地用途" v-model="fData.tdyt"></bit-input>
								<bit-select v-else auto-grow label="宗地用途" v-model="fData.tdyt" :items="tempSelectList.zdyt_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input :disabled="fConfig.zd_disabled.includes('zddj')" auto-grow label="宗地等级" v-model="fData.tddj"></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
			<!-- 幢 -->
			<template v-for="(zh,index) in fData.zhlist">
				<div :key="'index_zh'+index">
					<!-- 房 -->
					<div class="modules-content" v-for="(f,index) in zh.hlist" :key="'index_f'+index">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled auto-grow label="不动产单元号" v-model="f.hdjdydm"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input :disabled="fConfig.f_disabled.includes('fwzl')" auto-grow label="房屋坐落" v-model="f.zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="fConfig.f_disabled.includes('jzjg')" auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
										<bit-select v-else auto-grow label="建筑结构" v-model="f.jzjg" :items="tempSelectList.jzjg" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="fConfig.f_disabled.includes('fwxz')" auto-grow label="房屋性质" v-model="f.fwxz"></bit-input>
										<bit-select v-else auto-grow label="房屋性质" v-model="f.fwxz" :items="tempSelectList.fwxz" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="fConfig.f_disabled.includes('ghyt')" auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
										<bit-select v-else auto-grow label="规划用途" v-model="f.ghyt" :items="tempSelectList.fwghyt_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="fConfig.f_disabled.includes('fwlx')" auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
										<bit-select v-else auto-grow label="房屋类型" v-model="f.fwlx" :items="tempSelectList.fwlx" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input disabled v-if="fConfig.f_disabled.includes('hxjg')" auto-grow label="户型结构" v-model="f.fwjg"></bit-input>
										<bit-select v-else auto-grow label="户型结构" v-model="f.fwjg" :items="tempSelectList.hxjg" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input :disabled="fConfig.f_disabled.includes('jzmj')" auto-grow label="建筑面积" v-model="f.jzmj" suffix="㎡"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input :disabled="fConfig.f_disabled.includes('tnjzmj')" auto-grow label="套内建筑面积" v-model="f.tnjzmj" suffix="㎡"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
    </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name:'f',
  props:{
		config:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		data:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		title:{
			type:String,
			default:''
		},
		edit:{
			type:Boolean,
			default:false
		}
	},
	data(){
		return{
			tempSelectList:JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			formRules,
			fData:{},
			fConfig:{}
		}
	},
	async created() {
		await this.fConfigFn();
		this.fData = this.data;
	},
	watch:{
		data(nVal,oVal){
			this.fData = nVal;
		}
	},
	methods:{
		//定义
		async fConfigFn(){
			if(this.config.hdbgdnr&&this.config.type){
				if(this.config.type=='将登'){
					if(this.config.hdbgdnr.indexOf('更物')>0){
						this.fConfig.zd_disabled = ['zdzl','zdmj','zdyt','zddj'];
						this.fConfig.f_disabled = ['bdcdyh'];
					}else{
						this.fConfig.zd_disabled = ['zdzl','zdmj','zdyt','zddj'];
						this.fConfig.f_disabled = ['bdcdyh','fwzl','jzjg','fwxz','ghyt','fwlx','hxjg','jzmj','tnjzmj'];
					}
				}else if(this.config.type=='已登'){
					this.fConfig.zd_disabled = ['zdzl','zdmj','zdyt','zddj'];
					this.fConfig.f_disabled = ['bdcdyh','fwzl','jzjg','fwxz','ghyt','fwlx','hxjg','jzmj','tnjzmj'];
				}
			}else{
				console.error('配置出错!')
			}
		}
	}
}
</script>
<style lang="scss" scoped>
    .modules-content {
    	margin: 8px auto;
    }
    .zj-title {
    	padding: 0 10px;
    	color: #999;
    }
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
    }
    .del-btn{
    	position: absolute;
    	right: 5px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
</style>
