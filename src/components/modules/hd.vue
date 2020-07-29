<template>
		<!-- 活动 -->
    <div class="modules-div">
    	<div class="bit-title"><bit-title :title="title"></bit-title></div>
    	<div class="modules-content">
    		<v-card outlined>
    			<v-card-text class="pa-2 pb-3">
    				<v-row class="pa-0 ma-0">
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="理论业务名称" v-model="hdData.llywmc"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="实际业务名称" v-model="hdData.sjywmc"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="活动名称" v-model="hdData.hdmc"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="活动执行人名称" v-model="hdData.cjrmc"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="活动提交时间" v-model="hdData.cjsj"></bit-input>
    					</v-col>
    				</v-row>
    			</v-card-text>
    		</v-card>
    	</div>
    </div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name:'hd',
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
		ywdy:{
			type:Object,
				default:()=>{
					return {}
				}
		},
		ywbh:{
			type:[String,Number],
			default:''
		},
		edit:{
			type:Boolean,
			default:false
		}
	},
	data(){
		return{
			formRules,
			hdData:{}
		}
	},
	created() {
		this.hdData = this.data;
		console.log('hd组件接受的数据：',this.hdData)
	},
	watch:{
		data(nVal,oVal){
			this.hdData = nVal;
		}
	},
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
