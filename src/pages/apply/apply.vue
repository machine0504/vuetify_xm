<template>
    <div class="page-apply pa-4">
		<v-form ref="form" lazy-validation>
			
			<!-- 已登房 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="房屋--已登"></bit-title></div>
				<div class="apply-content">
					<v-card>
						<v-card-text>
							<span style="font-size: 16px;">坐落: 义安区伯爵世家酒店1101号; 面积: 76.36 ㎡</span>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登人 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="人--已登"></bit-title></div>
				<div class="apply-content">
					<v-card>
						<v-card-text class="pa-2 pb-5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="出受人" value="王哥哥"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="证件号码" value="513021198907262174"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="联系电话" value="13880605025"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
				<div class="apply-content">
					<v-card>
						<v-card-text class="pa-2 pb-5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="已登人" value="王哥哥"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled label="证件号码" value="513021198907262174"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="联系电话" value="13880605025"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 已登权利 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="权利--已登"></bit-title></div>
				<div class="apply-content">
					<v-card>
						<v-card-text class="pa-2 pb-5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="成交金额" value="1145283.00" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="买受方首付款金额" value="405283.00" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="买受方首付款时间" value="2020-06-24"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="收款方姓名" value="金融街"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="收款方银行卡号" value="622635211458774785"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input auto-grow label="收款方银行开户行" value="中国兴业银行成都市武侯区高升桥支行"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
			<!-- 将登人 -->
			<div class="apply-div">
				<div class="bit-title"><bit-title title="人--将登"></bit-title></div>
				<div class="apply-content">
					<v-card>
						<v-card-text class="pa-2 pb-5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="将登人" value="王哥哥"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="证件号码" value="513021198907262174"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input label="联系电话" value="13880605025"></bit-input>
								</v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
			
		</v-form>
		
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
    .apply-content{
		margin: 8px auto;
	}
</style>
