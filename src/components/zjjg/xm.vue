
    <template>
	<!--项目 -->
	<div class="modules-div" style="overflow-y: auto">
		<v-form ref="form_hd2" lazy-validation>
			<div class="modules-content">
				<v-card outlined>
					<v-card-text class="pa-1 pb-3 pt-1">
						<v-row class="pa-0 ma-0">
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select
                                    label="省"
                                    :items="provinceData"
                                    item-text="name"
                                    item-value="name"
                                    @change="selectProvince(zjjg.lxs)"
                                    v-model="zjjg.lxs"
                                ></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select
                                    label="市"
                                    :items="cityData"
                                    item-text="name"
                                    item-value="name"
                                    @change="selectCity(zjjg.lxshi)"
                                    v-model="zjjg.lxshi"
                                ></bit-select>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-select
                                    label="区县"
                                    :items="areaData"
                                    item-text=""
                                    item-value=""
                                    v-model="zjjg.lxqx"
                                ></bit-select>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="项目名称" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="项目座落" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="幢号" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="幢座落" 
								></bit-input>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="监管资金总账号" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input-2
                                    uppercase
                                    auto-grow
                                    label="监管资金总金额"
                                    suffix="万元"
                                    :rules="formRules.moneyRules"
                                ></bit-input-2>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="户号" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="户座落" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input-2
                                    uppercase
                                    auto-grow
                                    label="监管资金子金额"
                                    suffix="万元"
                                    :rules="formRules.moneyRules"
                                ></bit-input-2>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="开发贷款银行全称" 
								></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input-2
                                    uppercase
                                    auto-grow
                                    label="开发贷款金额"
                                    suffix="万元"
                                    :rules="formRules.moneyRules"
                                ></bit-input-2>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-date required auto-grow date :today="true" label="开发贷款起始日期"
                                    :rules="formRules.NOEmpty"></bit-date>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-date required auto-grow date :today="true" label="开发贷款结束日期"
                                    :rules="formRules.NOEmpty"></bit-date>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
								<bit-input 
									disabled 
									auto-grow 
									label="按揭贷款银行全称" 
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
import provinceList from '@/common/address';
import { formRules } from '@/common/validate-rules.js';
export default {
	name: 'hd2',
	components: {},
	data() {
		return {
            formRules,
            provinceData: [],
			cityData: [],
			areaData: [],
            zjjg:{
                lxs:'',
                lxshi:'',
                lxqx:''
            }
		};
	},
	async created() {

	},
	watch: {},
	mounted() {
        this.provinceData = provinceList.provinceList;
    },
    methods:{
        selectProvince(provinceValue) {
			this.cityData = [];
			this.zjjg.lxshi = null;
			this.areaData = [];
			this.zjjg.lxqx = null;
			for (let i = 0; this.provinceData.length > i; i++) {
				if (this.provinceData[i].name == provinceValue) {
					this.cityData = this.provinceData[i].cityList;
				}
			}
			this.zjjg.lxshi = this.cityData[0].name;
			this.selectCity(this.cityData[0].name)
		
		},
		selectCity(cityVaule) {
			this.areaData = [];
			for (let i = 0; this.cityData.length > i; i++) {
				if (this.cityData[i].name == cityVaule) {
					this.areaData = this.cityData[i].areaList;
				}
			}
			if (this.areaData.length>0) {
				if(this.areaData[0]){
					this.selectLxqx( this.areaData[0]);
				}else{
					this.selectLxqx(cityVaule)
				}
			}
		},
        selectLxqx(lxqxVaule){
			this.zjjg.lxqx = lxqxVaule;
		},
    }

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

