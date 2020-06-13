<template>
	<div class="yd-house-div px-2">
		<div class="yd-house-title">
			<span></span>
			<span>房屋信息</span>
		</div>
		<div class="yd-house-content">
			<v-card elevation="5" class="pb-3 px-1">
				<v-card-text class="pa-0 ma-0">
					<v-form>
						<v-row class="pa-0 ma-0">
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="权证号"
								value="皖(2016)铜陵市不动产权第0018690号"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="权利人"
								value="谭远疆,王小天"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="共有情况"
								value="共同所有"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="12" lg="12">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="坐落"
								value="四川省成都市武侯区"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="不动产单元号"
								value="BDCDYDM202006120000215"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto" readonly placeholder="暂无信息"
								class="bit-input-textarea ma-0 pa-0"
								prefix="权利类型"
								value=""
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="权利性质"
								value=""
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="用途"
								value="住宅"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="面积"
								value="110.55m²"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="4" lg="4">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="使用期限"
								value="70年"
								></v-textarea>
							</v-col>
							<v-col class="pa-2 ma-0 pb-0 my-1" cols="12" sm="12" md="12" lg="12">
								<v-textarea auto-grow rows="1" hide-details="auto"
								class="bit-input-textarea ma-0 pa-0"
								prefix="权利其他情况"
								value=""
								></v-textarea>
							</v-col>
						</v-row>
					</v-form>
				</v-card-text>
			</v-card>
		</div>
	</div>
</template>
<script>
export default {
	name:"yd-house",
	data(){
	    return{
	
	    }
	},
	methods:{
		
	}
	
}
</script>
<style lang="scss" scoped>
    
</style>
