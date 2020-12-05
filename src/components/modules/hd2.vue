<template>
		<!-- 活动 -->
    <div class="modules-div">
    	<div v-if="!notitle" class="bit-title"><bit-title :title="title"></bit-title></div>
    	<div class="modules-content">
    		<v-card outlined>
    			<v-card-text class="pa-2 pb-3 pt-1">
    				<v-row class="pa-0 ma-0">
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="业务编号" v-model="hdData.ywbh"></bit-input>
    					</v-col>
    					<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    						<bit-input disabled auto-grow label="业务名称" v-model="hdData.sjywmc"></bit-input>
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
	name:'hd2',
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
		ywbh:{
			type:[String,Number],
			default:''
		},
		ywdy:{
			type:Object,
			default:()=>{
				return {}
			}
		},
		notitle:{
			type:Boolean,
			default:false
		}
	},
	data(){
		return{
			formRules
		}
	},
	created() {
		
	},
	watch:{
		
	},
	methods:{
		
	}
}
</script>
<style lang="scss" scoped>
</style>
