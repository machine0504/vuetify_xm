<template>
	<div class="page-my-houses pa-3">
		<!-- 按钮 -->
		<div class="btn-div">
			<v-btn dark color="cyan" @click="showEntry = true"><v-icon dark size="20">mdi-pencil</v-icon><span>手动录入</span></v-btn>
		</div>
		<!-- 录入房屋 -->
		<v-dialog :value="showEntry" fullscreen light>
			<div class="dialog-entry-container">
				<div class="dialog-entry-div">
					<v-form ref="entryform" style="width: 100%;max-height: 100%;overflow: hidden;overflow-y: auto;border-radius: 4px;background-color: #fff;">
						<v-card elevation="5" style="vertical-align: middle;">
							<v-card-title class="pa-2" style="justify-content: space-between;">
								<v-btn text color="primary"><v-icon size="20">mdi-crop-free</v-icon> <span style="line-height: 20px;">扫描产权证</span></v-btn>
								<v-btn text color="error" @click="showEntry = false">关闭</v-btn>
							</v-card-title>
							<v-card-text class="pa-0 ma-0">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="权证号"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="权利人"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="身份证号码"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="手机"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="共有情况"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="坐落"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="不动产单元号"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="权利类型"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="权利性质"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="用途"></bit-input>
									</v-col>
									<v-col class="pa-2 ma-0 pb-0" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑面积" suffix="㎡"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
							<v-card-actions class="py-0">
								<v-row style="justify-content: flex-end;">
									<v-col cols="12" sm="12" md="3" lg="2"><v-btn color="primary" block large dark >保存</v-btn></v-col>
								</v-row>
							</v-card-actions>
						</v-card>
					</v-form>
				</div>
			</div>
		</v-dialog>
		<!-- 房屋列表 -->
		<div class="houses-list-div">
			<v-row>
				<v-col cols="12" sm="12" md="6" lg="4">
					<v-card>
						<v-card-title class="pa-2">房屋1</v-card-title>
						<v-card-text class="pa-2">
							<bit-input disabled auto-grow label="房屋坐落" value="四川成都市武侯区红牌楼288号银泰香樟林4栋2单元702室"></bit-input>
							<bit-input disabled auto-grow label="权利人" value="谭远疆,王小天"></bit-input>
							<bit-input disabled auto-grow label="建筑面积" value="110.55" suffix="㎡"></bit-input>
							<bit-input disabled auto-grow label="权证号" value="皖(2016)铜陵市不动产权第0018690号"></bit-input>
						</v-card-text>
						<v-card-actions class="pa-2" style="margin-top: -15px;justify-content: flex-end;">
							<v-btn large color="primary" to="seller">出售此房</v-btn>
						</v-card-actions>
					</v-card>
				</v-col>
				<v-col cols="12" sm="12" md="6" lg="4">
					<v-card>
						<v-card-title class="pa-2">房屋2</v-card-title>
						<v-card-text class="pa-2">
							<bit-input disabled auto-grow label="房屋坐落" value="四川成都市武侯区红牌楼288号银泰香樟林4栋2单元702室"></bit-input>
							<bit-input disabled auto-grow label="权利人" value="谭远疆,王小天"></bit-input>
							<bit-input disabled auto-grow label="建筑面积" value="110.55" suffix="㎡"></bit-input>
							<bit-input disabled auto-grow label="权证号" value="皖(2016)铜陵市不动产权第0018690号"></bit-input>
						</v-card-text>
						<v-card-actions class="pa-2" style="margin-top: -15px;justify-content: flex-end;">
							<v-btn large color="primary">出售此房</v-btn>
						</v-card-actions>
					</v-card>
				</v-col>
				<v-col cols="12" sm="12" md="6" lg="4">
					<v-card>
						<v-card-title class="pa-2">房屋23</v-card-title>
						<v-card-text class="pa-2">
							<bit-input disabled auto-grow label="房屋坐落" value="四川成都市武侯区红牌楼288号银泰香樟林4栋2单元702室"></bit-input>
							<bit-input disabled auto-grow label="权利人" value="谭远疆,王小天"></bit-input>
							<bit-input disabled auto-grow label="建筑面积" value="110.55" suffix="㎡"></bit-input>
							<bit-input disabled auto-grow label="权证号" value="皖(2016)铜陵市不动产权第0018690号"></bit-input>
						</v-card-text>
						<v-card-actions class="pa-2" style="margin-top: -15px;justify-content: flex-end;">
							<v-btn large color="primary">出售此房</v-btn>
						</v-card-actions>
					</v-card>
				</v-col>
			</v-row>
		</div>
	</div>
</template>
<script>
export default {
	name: 'my-houses',
	components: {},
	data() {
		return {
			showEntry:false
		};
	},
	mounted() {
		
	},
	methods: {
		//获取房屋信息
		getHouseInfoFn(){
			this.$http('/newSearch/searchHouse',{djywzmzsh:'苏(2016)连云港市不动产权第0018690号'}).then(async res=>{
				console.log(res)
			})
		}
	}
};
</script>
<style scoped lang="scss">
	.btn-div{
		margin-bottom: 5px;
		display: flex;
		justify-content: flex-end;
		align-items: center;
	}
	.dialog-entry-container{
		background-color: rgba(0,0,0,.33);
		width: 100%;
		height: 100%;
		padding: 76px 12px;
		border-radius: 4px;
		overflow: hidden;
		.dialog-entry-div{
			width: 100%;
			height: 100%;
			display: flex;
			justify-content: center;
			align-items: center;
		}
	}
</style>
