
    <template>
	<!-- 单位和个人 -->
	<div class="modules-div" style="overflow-y: auto">
		<v-form ref="form_hd2" lazy-validation>
			<div class="modules-content">
                <span class="tip-span">开发企业</span>
				<v-card outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="开发企业名称" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="开发企业信用代码" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="开发企业地址" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="开发企业电话" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="法定代表人全称" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="法定代表人身份证号码" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="法定代表人电话" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="代理人全称" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="代理人身份证号码" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="代理人电话" 
								></bit-input>
							</v-col>
                        </v-row>
					</v-card-text>
				</v-card>
                <span class="tip-span">监管银行</span>
                <v-card outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监管银行名称" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监管银行信用代码" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监管银行地址" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监管银行电话" 
								></bit-input>
							</v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
                <span class="tip-span">监理企业</span>
                <v-card outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监理企业全称" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监理企业信用代码" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监理企业地址" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监理企业电话" 
								></bit-input>
							</v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
                <span class="tip-span">施工企业</span>
                <v-card outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="施工企业全称" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="施工企业信用代码" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="施工企业地址" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="施工企业电话" 
								></bit-input>
							</v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</v-form>
	</div>
</template>
<script>
export default {
	name: 'hd2',
	components: {},
	data() {
		return {

		};
	},
	async created() {

	},
	watch: {},
	mounted() {},

};
</script>
<style lang="scss" scoped>
	.modules-content {
		margin-top: 4px;
		margin-bottom: 8px;
		position: relative;
	}
    .tip-span{
		padding: 0 8px;
		font-size: 16px;
		display: inline-block;
		text-indent: 5px;
		color: #F0AD4E;
		line-height: 20px;
	}
</style>

