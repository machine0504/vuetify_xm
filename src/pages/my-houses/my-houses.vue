<template>
	<div class="page-my-houses px-1 py-4">
		<!-- 房屋列表 -->
		<template v-if="showHouses">
			<v-row class="pa-0 ma-0">
				<v-col class="pa-0 ma-0 mb-4 px-2" cols="12" sm="12" md="6" lg="4">
					<v-card elevation="5" class="px-1">
						<v-card-title  class="pa-2 ma-0 pb-0"><v-icon>mdi-domain</v-icon>房屋1</v-card-title>
						<v-card-text class="py-0 px-2 ma-0">
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="权证号"
							value="苏(2016)连云港市不动产权第0018690号"
							></v-textarea>
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="坐落"
							value="四川省成都市武侯区红牌楼蓝海office C座1202"
							></v-textarea>
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="建筑面积"
							value="110.55m²"
							></v-textarea>
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="当前状态"
							value="正常"
							></v-textarea>
						</v-card-text>
						<v-card-actions style="justify-content: flex-end;">
							<v-btn color="primary" large dark to="seller">
								出售此房
							</v-btn>
						</v-card-actions>
					</v-card>
				</v-col>
				<v-col class="pa-0 ma-0 mb-4 px-2" cols="12" sm="12" md="6" lg="4">
					<v-card elevation="5" class="px-1">
						<v-card-title  class="pa-2 ma-0 pb-0"><v-icon>mdi-domain</v-icon>房屋1</v-card-title>
						<v-card-text class="py-0 px-2 ma-0">
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="权证号"
							value="皖(2016)铜陵市不动产权第0018690号"
							></v-textarea>
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="坐落"
							value="四川省成都市武侯区红牌楼蓝海office C座1202"
							></v-textarea>
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="建筑面积"
							value="110.55m²"
							></v-textarea>
							<v-textarea auto-grow rows="1" hide-details="auto"
							class="bit-input-textarea ma-0 py-1 pt-2"
							prefix="当前状态"
							value="正常"
							></v-textarea>
						</v-card-text>
						<v-card-actions style="justify-content: flex-end;">
							<v-btn color="primary" large dark @click="cs">
								出售此房
							</v-btn>
						</v-card-actions>
					</v-card>
				</v-col>
			</v-row>
		</template>
	</div>
</template>
<script>
export default {
	name: 'my-houses',
	components: {},
	data() {
		return {
			showHouses:true
		};
	},
	mounted() {
		this.getHouseInfoFn();
	},
	methods: {
		//获取房屋信息
		getHouseInfoFn(){
			this.$http('/newSearch/searchHouse',{djywzmzsh:'苏(2016)连云港市不动产权第0018690号'}).then(async res=>{
				console.log(res)
			})
		},
		cs(){
			
		}
	}
};
</script>
<style  scoped lang="scss">
	
</style>
