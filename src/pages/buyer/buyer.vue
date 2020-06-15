<template>
    <div class="page-seller pa-3">
		<!-- 房屋信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="房屋信息"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="house-div mb-3">
					<v-card>
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
									<bit-input disabled auto-grow value=" 地址:铜陵市义安区伯爵世家酒店1101号; 面积:110.55㎡"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 卖方信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="卖方信息"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="person-div mb-3">
					<v-card class="pt-2">
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="姓名/身份证号" value="谭远疆 : 513021198907262174"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="手机" value="13880605025"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
				<div class="person-div mb-3">
					<v-card class="pt-2">
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="姓名/身份证号" value="谭远疆 : 513021198907262174"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
									<bit-input disabled auto-grow label="手机" value="13880605025"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 合同信息 已填写 -->
		<template>
			<div class="bit-title">
				<bit-title title="合同信息(只读)"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="business-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text  class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="成交金额" value="1145283.68" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="合同约定过户时间" value="2020-06-14"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="收款方姓名" value="谭远疆"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="收款方银行卡号" value="6226524569854712"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="资金监管银行名称" value="中国银行"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 业务信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="业务信息"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="business-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text  class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="业务编号" value="2020061400005"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="共有方式" :items="[{value:'单独所有',text:'单独所有'},{value:'共同共有',text:'共同共有'},{value:'按份共有',text:'按份共有'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="领证方式" :items="[{value:'EMS快递',text:'EMS快递'},{value:'自行领取',text:'自行领取'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="收件人姓名" value="张凯"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="收件人手机" value="13880605025"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="收件人地址" value="四川省成都市武侯区长益路蓝海office C座1202"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 买方信息 -->
		<template>
			<div class="bit-title">
				<bit-title title="买方信息"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="person-div mb-3">
					<v-card class="pt-2">
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="姓名" value="张凯"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="身份证号" value="513021198907262174"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="手机" value="13880605025"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 家庭成员 -->
		<template>
			<div class="bit-title">
				<bit-title title="家庭成员">
					<template slot="btn">
						<v-btn fab dark color="indigo" style="width: 32px;height: 32px;">
							<v-icon dark>mdi-plus</v-icon>
						</v-btn>
					</template>
				</bit-title>
				<bit-tip tip="据税务要求,不动产交易需统计买卖双方的配偶及未满18周岁子女信息。请如实填写！"></bit-tip>
			</div>
			<div class="buyer-content">
				<div class="person-div mb-3">
					<v-card class="pt-2">
						<div class="btn mb-1 px-2" style="display: flex;justify-content: flex-end;align-items: center;"><v-btn fab dark color="pink" style="width: 32px;height: 32px;"><v-icon dark>mdi-minus</v-icon></v-btn></div>
						<v-card-text  class="py-2 px-0 pb-0"  elevation="5">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="关系" :items="[{value:'配偶',text:'配偶'},{value:'未成年子女',text:'未成年子女'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="姓名" value="谭远疆"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input auto-grow label="身份证号" value="513021198907262174"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 合同信息 买方填写-->
		<template>
			<div class="bit-title">
				<bit-title title="合同信息(买方填写)"></bit-title>
			</div>
			<div class="buyer-content">
				<div class="business-div mb-3">
					<v-card class="pt-2" elevation="5">
						<v-card-text  class="py-2 px-0 pb-0">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-select label="付款方姓名" :items="[{value:'张凯',text:'张凯'}]"></bit-select>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="付款方银行卡号" value=""></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input disabled label="付款方式" value="贷款方式付款"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="首付款" value="" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="公积金贷款金额" value="" suffix="元"></bit-input>
								</v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
									<bit-input label="商业贷款金额" value="" suffix="元"></bit-input>
								</v-col>
							</v-row>				
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<!-- 按钮 -->
		<template>
			<div class="btn-div">
				<v-row justify="center">
					<v-col cols="12" sm="8" md="4" lg="2">
						<v-btn x-large block color="primary">保存</v-btn>
					</v-col>
				</v-row>
			</div>
		</template>
	</div>
</template>
<script>

export default {
	name:'buyer',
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
