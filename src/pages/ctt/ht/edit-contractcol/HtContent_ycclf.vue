<template>
	<div class="page-detail ">
		<v-form ref="form_ycclf" lazy-validation>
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
										<bit-input label="有无抵押" v-model="htnr.ywdy.ycsjz" disabled></bit-input>
									</v-col>
									<v-col v-show="htnr.ywdy.ycsjz=='有'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="注销抵押时限" v-model="htnr.zxdysx.ycsjz" :items="zxdysx" @change="zxdysxChange"></bit-select>
									</v-col>
									<v-col v-show="htnr.zxdysx.ycsjz=='其他'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他" v-model="htnr.zxdyqtsx.ycsjz" :disabled="htnr.zxdysx.ycsjz !== '其他'"></bit-input>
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
										<bit-input required uppercase auto-grow label="尾款" v-model="htnr.wk.ycsjz" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="付款方式" v-model="htnr.fklx.ycsjz" :items="fkfs" @change="fklxChange" :rules="formRules.NOEmpty"></bit-select>
									</v-col>
									<v-col v-if="htnr.fklx.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="true" label="付款时间" v-model="htnr.ycxfkrq.ycsjz" :disabled="htnr.fklx.ycsjz !== '一次性付款'"
										 :rules="htnr.fklx.ycsjz == '一次性付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='一次性付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="付款金额" v-model="htnr.ycxfkgfk.ycsjz" suffix="元" :rules="htnr.fklx.ycsjz == '一次性付款' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="付款时间" v-model="htnr.fqkzfsj1.ycsjz" hint="第一期付款时间"
										 :disabled="htnr.fklx.ycsjz !== '分期付款'" :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="付款金额" v-model="htnr.fqkzfje1.ycsjz" suffix="元" hint="第一期付款金额"
										 :disabled="htnr.fklx.ycsjz !== '分期付款'" :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="付款时间" v-model="htnr.fqkzfsj2.ycsjz" hint="第二期付款时间" :disabled="htnr.fklx.ycsjz !== '分期付款'"
										 :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='分期付款'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="付款金额" v-model="htnr.fqkzfje2.ycsjz" suffix="元" hint="第二期付款金额" :disabled="htnr.fklx.ycsjz !== '分期付款'"
										 :rules="htnr.fklx.ycsjz == '分期付款' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='其他方式'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="true" label="首付款日期" v-model="htnr.sfkrq.ycsjz" hint="几日前支付首付款"
											:rules="htnr.fklx.ycsjz == '其他方式' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='其他方式'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="首付款金额" v-model="htnr.sfkje.ycsjz" suffix="元" hint="" :disabled="htnr.fklx.ycsjz !== '其他方式'"
												   :rules="htnr.fklx.ycsjz == '其他方式' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='其他方式'"  class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="贷款金额" v-model="htnr.dkje.ycsjz" suffix="元" hint="" :disabled="htnr.fklx.ycsjz !== '其他方式'"
												   :rules="htnr.fklx.ycsjz == '其他方式' ? formRules.moneyRules : formRules.ok"></bit-input>
									</v-col>
									<v-col  v-show="htnr.fklx.ycsjz=='其他方式'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="贷款方式" v-model="htnr.dkfs.ycsjz" :items="dkfs"
											:rules="htnr.fklx.ycsjz == '其他方式' ? formRules.NOEmpty : formRules.ok"></bit-select>
									</v-col>
									<v-col v-show="htnr.fklx.ycsjz=='其他方式'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input  auto-grow label="其他付款方式说明" v-model="htnr.ydfkqtfs.ycsjz" :disabled="htnr.fklx.ycsjz!== '其他方式'"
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
						<bit-title title="房屋交付、转移登记与违约责任"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date data-cy="jfrq" required auto-grow date :today="false" label="交付日期" v-model="htnr.zsjfrq.ycsjz" :rules="formRules.NOEmpty"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date data-cy="zydjrq" required auto-grow date :today="false" label="转移登记日期" v-model="htnr.zydjrq.ycsjz" :rules="formRules.NOEmpty"
										 hint="过户日期"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="更名手续时限" suffix="日" v-model="htnr.gmsxsx.ycsjz" :rules="formRules.intRules"
										 hint="交付之日起几日内开始办理水电气更名手续"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="是否办理预告登记" v-model="htnr.sfygdj.ycsjz" :items="sfygdj" @change="sfygdjChange"></bit-select>
									</v-col>
									<v-col v-show="htnr.sfygdj.ycsjz=='是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="办理预告登记日期" v-model="htnr.ygdjrq.ycsjz" :rules="htnr.sfygdj.ycsjz=='是' ? formRules.NOEmpty : formRules.ok"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required auto-grow label="甲方违约时限" suffix="日" v-model="htnr.jfwysx.ycsjz" :rules="formRules.intRules"
										 placeholder="" hint="违约之日起几日内双倍返还定金给乙方"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="违约金比例" v-model="htnr.wyjbl.ycsjz" suffix="/千" :rules="formRules.NOEmpty"
										 hint="由违约一方向对方给付房地产价款千分之几的违约金"></bit-input>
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
						<bit-title title="其他情况"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="税费承担方式" v-model="htnr.sfcdfs.ycsjz" :items="sffs" @change="sffsChange"></bit-select>
									</v-col>
									<v-col v-show="htnr.sfcdfs.ycsjz=='其他方式'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input auto-grow label="其他方式" v-model="htnr.sfcdfsqtyd.ycsjz" :disabled="htnr.sfcdfs.ycsjz !== '其他方式'"
										 :rules="htnr.sfcdfs.ycsjz == '其他方式' ? formRules.NOEmpty : formRules.ok"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="争议解决方式" v-model="htnr.zyjjfs.ycsjz" :items="zyfs"></bit-select>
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
				fkfs: ['一次性付款', '分期付款', '其他方式'],
				dkfs: ['商业贷款', '公积金贷款', '组合贷款',' '],
				sffs: ['按法律规定各自承担','买方承担', '卖方承担', '其他方式'],
				zyfs: ['向仲裁委员会申请仲裁解决', '向房屋所在地人民法院诉讼'],
				sfygdj: ['是', '否'],
				zxdysx: ['转移登记', '其他'],
				ywdy: ['有', '无']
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
				this.$refs.form_ycclf.reset();
			},
			validate() {
				return this.$refs.form_ycclf.validate();
			},
			fklxChange() {
				if ( this.htnr.fklx.ycsjz != "" ){
					if ( this.htnr.fklx.ycsjz == "一次性付款" ) {
						this.htnr.fqkzfsj1.ycsjz = ""
						this.htnr.fqkzfje1.ycsjz = ""
						this.htnr.fqkzfsj2.ycsjz = ""
						this.htnr.fqkzfje2.ycsjz = ""
						this.htnr.ydfkqtfs.ycsjz = ""
						this.htnr.sfkrq.ycsjz = ""
						this.htnr.sfkje.ycsjz = ""
						this.htnr.dkje.ycsjz = ""
						this.htnr.dkfs.ycsjz = " "
					}else if( this.htnr.fklx.ycsjz == "分期付款" ){
						this.htnr.ycxfkrq.ycsjz = ""
						this.htnr.ycxfkgfk.ycsjz = ""
						this.htnr.ydfkqtfs.ycsjz = ""
						this.htnr.sfkrq.ycsjz = ""
						this.htnr.sfkje.ycsjz = ""
						this.htnr.dkje.ycsjz = ""
						this.htnr.dkfs.ycsjz = " "
					}else if( this.htnr.fklx.ycsjz == "其他方式" ){
						this.htnr.ycxfkrq.ycsjz = ""
						this.htnr.ycxfkgfk.ycsjz = ""
						this.htnr.fqkzfsj1.ycsjz = ""
						this.htnr.fqkzfje1.ycsjz = ""
						this.htnr.fqkzfsj2.ycsjz = ""
						this.htnr.fqkzfje2.ycsjz = ""
						if(!this.htnr.dkfs.ycsjz||this.htnr.dkfs.ycsjz===" "||this.htnr.dkfs.ycsjz===""){
							this.htnr.dkfs.ycsjz="商业贷款"
						}
					}
				}
			},
			sffsChange() {
				if (this.htnr.sfcdfs.ycsjz != "" && this.htnr.sfcdfs.ycsjz != "其他方式") {
					this.htnr.sfcdfsqtyd.ycsjz = ""
				}
			},
			sfygdjChange() {
				if (this.htnr.sfygdj.ycsjz != "" && this.htnr.sfygdj.ycsjz != "是") {
					this.htnr.ygdjrq.ycsjz = null
				}
			},
			zxdysxChange() {
				if (this.htnr.zxdysx.ycsjz != "" && this.htnr.zxdysx.ycsjz != "其他") {
					this.htnr.zxdyqtsx.ycsjz = null
				}
			},
			ywdyChange() {
				if (this.htnr.ywdy.ycsjz != "" && this.htnr.ywdy.ycsjz != "无") {
					this.htnr.zxdysx.ycsjz = null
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
