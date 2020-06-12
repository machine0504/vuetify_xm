<template>
    <div class="page-entry px-3 py-4">
		<v-card elevation="5">
			<v-card-title class="pa-2 ma-0 pb-0">
				录入要出售的房屋信息:
			</v-card-title>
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
							<v-textarea auto-grow rows="1" hide-details="auto"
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
			<v-card-actions class="py-0">
				<v-row style="justify-content: flex-end;">
					<v-col cols="12" sm="12" md="3" lg="2">
						<v-btn color="primary" block x-large dark to="my-houses">
							保存
						</v-btn>
					</v-col>
				</v-row>
			</v-card-actions>
		</v-card>
    </div>
</template>
<script>
export default {
	name:'entry',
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
