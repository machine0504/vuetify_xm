<template>
    <div class="modules-div">
    	<div class="bit-title"><bit-title title="活动"></bit-title></div>
    	<v-card outlined>
    		<v-card-text class="pa-2 pb-3">
    			<v-row class="pa-0 ma-0">
    				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    					<bit-input disabled auto-grow label="业务大类" value="预购商品房转移"></bit-input>
    				</v-col>
    				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    					<bit-input disabled auto-grow label="业务小类" value="商品房买卖"></bit-input>
    				</v-col>
    				<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
    					<bit-input label="成交价格"  suffix="元" :rules="formRules.moneyRules"></bit-input>
    				</v-col>
    			</v-row>
    		</v-card-text>
    	</v-card>
    </div>
</template>
<script>
export default {
    components:{},
	data(){
	    return{
	
	    }
	},
	mounted() {
		
	},
	methods:{
		
	}
	
}
</script>
<style lang="scss" scoped>
    
</style>
