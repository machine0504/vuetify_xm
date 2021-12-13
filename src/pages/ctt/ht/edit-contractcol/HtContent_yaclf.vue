<template>
	<div class="page-detail ">
		<v-form ref="form_yaclf" lazy-validation>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="不动产情况"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="是否存在抵押" v-model="htnr.ywdy.ycsjz" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他说明" v-model="htnr.qtsm.ycsjz"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
				
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="计价和价款"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="计价方式" v-model="htnr.jjfs.ycsjz" :items="jjfs" @change="jjfsChange"></bit-select>
									</v-col>
									<v-col v-if="htnr.jjfs.ycsjz=='按建筑面积计价'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="单价" v-model="htnr.jjfsdj.ycsjz" suffix="元/㎡" 
										:rules="htnr.jjfs.ycsjz == '按建筑面积计价' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
				
				
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="付款情况"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-1 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="定金" v-model="htnr.dj.ycsjz" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="定金抵做房款说明" v-model="htnr.djdzfksm.ycsjz" hint="该定金于(XXXX)时抵作房价款"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="付款方式" v-model="htnr.fklx.ycsjz" :items="fkfs" @change="fklxChange" :rules="formRules.NOEmpty"></bit-select>
									</v-col>
									<v-col v-if="htnr.fklx.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="true" label="一次性付款时间" v-model="htnr.ycxfkrq.ycsjz" :disabled="htnr.fklx.ycsjz !== '一次性付款'"
										 :rules="htnr.fklx.ycsjz == '一次性付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="一次性付款金额" v-model="htnr.ycxfkje.ycsjz" suffix="元" :rules="htnr.fklx.ycsjz == '一次性付款' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="分期付款时间" v-model="htnr.fqkzfsj1.ycsjz" hint="分期付款时间"
										 :disabled="htnr.fklx.ycsjz !== '分期付款'" :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="分期付款期数" v-model="htnr.fqkfkqs.ycsjz"  hint="付款期数"
										 :disabled="htnr.fklx.ycsjz !== '分期付款'" :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="首期款付款金额" v-model="htnr.fqkzfje1.ycsjz" suffix="元" hint="第一期付款金额"
										 :disabled="htnr.fklx.ycsjz !== '分期付款'" :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="首期款付款时间" v-model="htnr.fqkzfsj2.ycsjz" hint="第一期付款时间" :disabled="htnr.fklx.ycsjz !== '分期付款'"
										 :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='按揭付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="贷款方式" v-model="htnr.dkfs.ycsjz" :items="dkfs"
											:rules="htnr.fklx.ycsjz == '按揭付款' ? formRules.NOEmpty : formRules.ok"></bit-select>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='按揭付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="true" label="按揭首付款日期" v-model="htnr.sfkrq.ycsjz" hint="几日前支付首付款"
											:rules="htnr.fklx.ycsjz == '按揭付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='按揭付款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="按揭首付款金额" v-model="htnr.sfkje.ycsjz" suffix="元" hint="" :disabled="htnr.fklx.ycsjz !== '按揭付款'"
												   :rules="htnr.fklx.ycsjz == '按揭付款' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='按揭付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="首付款占全部房价款的比例" suffix="%" v-model="htnr.sfkll.ycsjz" :disabled="htnr.fklx.ycsjz!== '按揭付款'"
										 ></bit-input>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='按揭付款'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="余款" v-model="htnr.dkje.ycsjz" suffix="元" hint="" :disabled="htnr.fklx.ycsjz !== '按揭付款'"
												   :rules="htnr.fklx.ycsjz == '按揭付款' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='按揭付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="贷款银行" v-model="htnr.dkyh.ycsjz" hint="" :disabled="htnr.fklx.ycsjz!== '按揭付款'"
										 ></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="交易监管资金"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="是否同意资金监管" v-model="htnr.sftyzjjg.ycsjz" :items="sfzjjg" @change="sfzjjgChange"></bit-select>
									</v-col>
									<v-col v-show="htnr.sftyzjjg.ycsjz=='同意'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="资金监管机构" v-model="htnr.zjjgjg.ycsjz" disabled
										 :rules="htnr.sftyzjjg.ycsjz == '同意' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.sftyzjjg.ycsjz=='同意'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="资金监管银行名称" v-model="htnr.zjjgyhmc.ycsjz" disabled
										 :rules="htnr.sftyzjjg.ycsjz == '同意' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.sftyzjjg.ycsjz=='同意'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="资金监管账户名称" v-model="htnr.zjjgzhmc.ycsjz" disabled
										 :rules="htnr.sftyzjjg.ycsjz == '同意' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.sftyzjjg.ycsjz=='同意'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="资金监管账号" v-model="htnr.zjjgzh.ycsjz" disabled
										 :rules="htnr.sftyzjjg.ycsjz == '同意' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="交接时间"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="房屋交付日期" v-model="htnr.fwjfrq.ycsjz" :rules="formRules.NOEmpty"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="欠款费用结清日期" v-model="htnr.qkjqrq.ycsjz" :rules="formRules.NOEmpty"></bit-date>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="税费缴纳"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="税费缴纳方式" v-model="htnr.sfcdfs.ycsjz" :items="sffs" @change="sffsChange"></bit-select>
									</v-col>
									<v-col v-show="htnr.sfcdfs.ycsjz=='其他方式'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他方式" v-model="htnr.sfcdfsqtyd.ycsjz" :disabled="htnr.sfcdfs.ycsjz !== '其他方式'"
										 :rules="htnr.sfcdfs.ycsjz == '其他方式' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="违约责任"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="延期交房违约责任说明" v-model="htnr.yqjfwyzrsm.ycsjz"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="逾期付款违约责任说明" v-model="htnr.yqfkwyzrsm.ycsjz"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他违约责任说明" v-model="htnr.qywyzrsm.ycsjz"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="争议解决方式和其他约定"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="争议解决方式" v-model="htnr.zyjjfs.ycsjz" :items="zyfs"></bit-select>
									</v-col>
									<v-col v-show="htnr.zyjjfs.ycsjz=='向仲裁委员会申请仲裁解决'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="仲裁委员会名称" v-model="htnr.zcwyhmc.ycsjz" :disabled="htnr.zyjjfs.ycsjz !== '向仲裁委员会申请仲裁解决'"
										 :rules="htnr.zyjjfs.ycsjz == '向仲裁委员会申请仲裁解决' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.zyjjfs.ycsjz=='其他争议解决方式'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他争议解决方式" v-model="htnr.qtzyjjfs.ycsjz" :disabled="htnr.zyjjfs.ycsjz !== '其他争议解决方式'"
										 :rules="htnr.zyjjfs.ycsjz == '其他争议解决方式' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他约定事项" v-model="htnr.ydqtsx.ycsjz"></bit-input>
									</v-col>
								</v-row>
							</v-card-text>
						</v-card>
					</div>
				</div>
			</template>
		</v-form>
	</div>
</template>
<script>
	import {
		formRules
	} from '@/common/validate-rules.js';
	export default {
		props: {
			value: Object,
			paramData: Object
		},
		data() {
			return {
				formRules,
				fkfs: ['一次性付款', '分期付款', '按揭付款'],
				dkfs: ['商业贷款', '公积金贷款', '组合贷款',' '],
				sffs: ['按政府规定各付各税','卖方承担全部税费', '买方承担全部税费', '其他方式'],
				zyfs: ['向仲裁委员会申请仲裁解决', '其他争议解决方式'],
				ywdy: ['有', '无'],
				jjfs: ['按套计价', '按建筑面积计价'],
				sfzjjg:['同意','不同意']
			};
		},
		computed: {
			htnr: {
				get() {
					return this.value
				},
				set(val) {
					this.$emit('input', val)
				}
			},
		},

		mounted() {
			this.htnr = { ...this.htnr}
		},
		created() {
			if(this.paramData){
				this.htnr.ywdy.ycsjz = this.paramData.houseArr[0].sfdy == "否" ? "无" : "有"
			}
		},
		methods: {
			reset() {
				this.$refs.form_yaclf.reset();
			},
			validate() {
				return this.$refs.form_yaclf.validate();
			},
			fklxChange() {
				if ( this.htnr.fklx.ycsjz != "" ){
					if ( this.htnr.fklx.ycsjz == "一次性付款" ) {
						this.htnr.fqkzfsj1.ycsjz = ""
						this.htnr.fqkfkqs.ycsjz = ""
						this.htnr.fqkzfje1.ycsjz = ""
						this.htnr.fqkzfsj2.ycsjz= ""
						this.htnr.dkfs.ycsjz = " "
						this.htnr.sfkrq.ycsjz= ""
						this.htnr.sfkje.ycsjz= ""
						this.htnr.sfkll.ycsjz= ""
						this.htnr.dkje.ycsjz= ""
						this.htnr.dkyh.ycsj= ""
					}else if( this.htnr.fklx.ycsjz == "分期付款" ){
						this.htnr.ycxfkrq.ycsjz = ""
						this.htnr.ycxfkje.ycsjz = ""
						this.htnr.dkfs.ycsjz = " "
						this.htnr.sfkrq.ycsjz = ""
						this.htnr.sfkje.ycsjz = ""
						this.htnr.sfkll.ycsjz = ""
						this.htnr.dkje.ycsjz = ""
						this.htnr.dkyh.ycsjz = ""
					}else if( this.htnr.fklx.ycsjz == "按揭付款" ){
						this.htnr.ycxfkrq.ycsjz = ""
						this.htnr.ycxfkje.ycsjz = ""
						this.htnr.fqkzfsj1.ycsjz = ""
						this.htnr.fqkfkqs.ycsjz = ""
						this.htnr.fqkzfje1.ycsjz = ""
						this.htnr.fqkzfsj2.ycsjz= ""
						if(!this.htnr.dkfs.ycsjz||this.htnr.dkfs.ycsjz===" "||this.htnr.dkfs.ycsjz===""){
							this.htnr.dkfs.ycsjz="商业贷款"
						}
					}
				}
			},
			//资金监管
			sfzjjgChange(){
				if(this.htnr.sftyzjjg.ycsjz=="同意"){
					this.htnr.zjjgjg.ycsjz = '延安市住房和城乡建设局';
					this.htnr.zjjgyhmc.ycsjz = '中国农业银行股份有限公司延安小东门支行';
					this.htnr.zjjgzhmc.ycsjz = '延安市住房和城乡建设局二手房资金监管账户';
					this.htnr.zjjgzh.ycsjz = '916105230014010';
				}else{
					this.htnr.zjjgjg.ycsjz = "";
					this.htnr.zjjgyhmc.ycsjz = "";
					this.htnr.zjjgzhmc.ycsjz = "";
					this.htnr.zjjgzh.ycsjz = "";
				}
			},
			//计价方式
			jjfsChange(){
				/* if (this.htnr.jjfs.ycsjz != "" && this.htnr.jjfs.ycsjz != "其他方式") {
					this.htnr.sfcdfsqtyd.ycsjz = ""
				} */
			},
			sffsChange() {
				if (this.htnr.sfcdfs.ycsjz != "" && this.htnr.sfcdfs.ycsjz != "其他方式") {
					this.htnr.sfcdfsqtyd.ycsjz = ""
				}
			}
		}
	};
</script>
<style lang="scss" scoped>
	.modules-content {
		margin: 8px auto;
		position: relative;
	}
</style>
