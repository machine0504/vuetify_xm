
    <template>
	<!-- 业务 -->
	<div class="modules-div">
		<v-form ref="form_hd2" lazy-validation>
			<div class="modules-content">
				<v-card outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="业务名称" 
									value="商品房资金监管"
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="协议编号" 
									value="20210625"
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input-2
                                    uppercase
                                    auto-grow
                                    label="项目监管资金总金额"
                                    suffix="万元"
                                    :rules="formRules.moneyRules"
                                ></bit-input-2>
                            </v-col>
						</v-row>
					</v-card-text>
				</v-card>
			</div>
		</v-form>
	</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'hd2',
	components: {},
	data() {
		return {
			formRules,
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
</style>

