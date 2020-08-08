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
								<bit-input auto-grow label="宗地坐落" v-model="fData.zl"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input auto-grow label="宗地面积" v-model="fData.zdmj" suffix="㎡"></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-select auto-grow label="宗地用途" v-model="fData.tdyt" :items="tempSelectList.zdyt_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input disabled auto-grow label="宗地等级" v-model="fData.tddj"></bit-input>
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
										<bit-input auto-grow label="房屋坐落" v-model="f.zl"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="建筑结构" v-model="f.jzjg" :items="tempSelectList.jzjg" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="房屋性质" v-model="f.fwxz" :items="tempSelectList.fwxz" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="规划用途" v-model="f.ghyt" :items="tempSelectList.fwghyt_ty" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="房屋类型" v-model="f.fwlx" :items="tempSelectList.fwlx" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select auto-grow label="户型结构" v-model="f.fwjg" :items="tempSelectList.hxjg" itemValue="dickey" itemText="dicvalue"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="建筑面积" v-model="f.jzmj" suffix="㎡"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="套内建筑面积" v-model="f.tnjzmj" suffix="㎡"></bit-input>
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
			fData:{}
		}
	},
	created() {
		this.fData = this.data;
	},
	watch:{
		data(nVal,oVal){
			this.fData = nVal;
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
