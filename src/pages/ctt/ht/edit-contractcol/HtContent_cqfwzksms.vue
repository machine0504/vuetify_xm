<template>
	<div class="page-detail ">
		<v-form ref="form_cqfwzksms" lazy-validation>
			<template>
				<div class="modules-div">
					<div class="bit-title">
						<bit-title title="房屋状况说明书(第一部分)"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="是否存在租赁备案情况" v-model="htnr.sfzlba.ycsjz" :items="zlba"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="是否存在抵押权登记情形" v-model="htnr.sfdydj.ycsjz" :items="dydj"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="是否存在查封登记或者其他限制处分的记录" v-model="htnr.sfcfdj.ycsjz" :items="cfdj"></bit-select>
									</v-col>
								</v-row>
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="是否存在不动产转移预告登记、异议登记或居住权登记情形" v-model="htnr.sfygdj.ycsjz" :items="ygdj"></bit-select>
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
						<bit-title title="房屋状况说明书(第二部分)"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="1.是否有建筑时间" v-model="htnr.sfczjzsj.ycsjz" :items="jzsj" @change="jzsjchange"></bit-select>
									</v-col>
									<v-col v-if="htnr.sfczjzsj.ycsjz=='有'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="建筑时间" v-model="htnr.jzsj.ycsjz" suffix="年" :rules="formRules.NOEmpty"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="2.共有情况" v-model="htnr.gyqk.ycsjz" :items="gyqk" @change="gyqkchange"></bit-select>
									</v-col>
									<v-col v-if="htnr.gyqk.ycsjz=='按份共有'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="委托出售方占比" v-model="htnr.wtcsfzb.ycsjz" suffix="%" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="3.房产证已持有年限" v-model="htnr.fczcynx.ycsjz" :items="fczcynx"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="4.个人房产是否为应税住房" v-model="htnr.grfcsqk.ycsjz" :items="zffcs" :rules="formRules.NOEmpty" ></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="5.是否存在抵押等他项权利" v-model="htnr.sfcztxql.ycsjz" :items="txql" :rules="formRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="6.产权来源情况" v-model="htnr.cqlyqk.ycsjz" :items="cqlyqk" @change="cqlychange"></bit-select>
									</v-col>
									<v-col v-if="htnr.cqlyqk.ycsjz=='其他'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="其它详细情况" v-model="htnr.cqlyqtqk.ycsjz" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="7.租赁情况" v-model="htnr.zlqk.ycsjz" :items="zlqk" @change="zlqkchange"></bit-select>
									</v-col>
									<v-col v-if="htnr.zlqk.ycsjz=='带租赁合同'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-date required auto-grow date :today="false" label="合同租赁到期时间" v-model="htnr.htzldqrq.ycsjz" :rules="formRules.NOEmpty"></bit-date>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="8.户口占用情况" v-model="htnr.hkzyqk.ycsjz" :items="hkzyqk"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="9.学位占用情况" v-model="htnr.xwzyqk.ycsjz" :items="xwzyqk" @change="xwzychange"></bit-select>
									</v-col>
									<v-col v-if="htnr.xwzyqk.ycsjz=='有'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="入读时间和学校名称" v-model="htnr.rdsjxxmc.ycsjz" :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="10.物业维修基金缴交情况" v-model="htnr.wywxjjjc.ycsjz" :items="wywxjjjc"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="10.物业管理服务费" v-model="htnr.wyglfwf.ycsjz" suffix="元/平方米" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="11.卖方是否独家委托" v-model="htnr.mfsfdjwt.ycsjz" :items="djwt"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="11.房地产经纪服务合同编号" v-model="htnr.jjfwhtbh.ycsjz"  :rules="formRules.NOEmpty"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required uppercase auto-grow label="12.挂牌价" v-model="htnr.gpjg.ycsjz" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="13.经纪机构是否收取卖方中介费" v-model="htnr.sfsqcrfzjf.ycsjz" :items="sfsqcrfzjf" @change="crfzjfchange"></bit-select>
									</v-col>
									<v-col v-if="htnr.sfsqcrfzjf.ycsjz=='是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="收取卖方中介费金额" v-model="htnr.crfzjfy.ycsjz" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col v-if="htnr.sfsqcrfzjf.ycsjz=='是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="收取卖方中介费占房屋售价的比率" v-model="htnr.crfzjfzb.ycsjz" suffix="%" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select required label="13.经纪机构是否收取买方中介费" v-model="htnr.sfsqmsfzjf.ycsjz" :items="sfsqmsfzjf"  @change="msfzjfchange"></bit-select>
									</v-col>
									<v-col v-if="htnr.sfsqmsfzjf.ycsjz=='是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="收取买方中介费金额" v-model="htnr.msfzjfy.ycsjz" suffix="元" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col v-if="htnr.sfsqmsfzjf.ycsjz=='是'" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="收取买方中介费占房屋售价的比率" v-model="htnr.msfzjfzb.ycsjz" suffix="%" :rules="formRules.moneyRules"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input required  auto-grow label="14.房屋图片情况说明" v-model="htnr.fwtpsm.ycsjz" ></bit-input>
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
						<bit-title title="其他说明"></bit-title>
					</div>
					<div class="modules-content">
						<v-card outlined>
							<v-card-text class="pa-2 pb-3 pt-1">
								<v-row class="pa-0 ma-0">
									<v-col  class="pa-0 px-2" cols="12">
										<div style="font-size:16px;font-weight:bold;">房地产经纪机构已对房屋状况进行了造册，
										并对上述第二部分<input style="width: auto;" required type="text"  v-model="htnr.yhstk.ycsjz" :rules="formRules.NOEmpty" />项信息进行了核实，
										对上述第二部分<input style="width: auto;" required  type="text"  v-model="htnr.whstk.ycsjz" :rules="formRules.NOEmpty" />项信息没有核实。</div>	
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
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				//第一部分
				zlba:['是', '否'],
				dydj:['是', '否'],
				ygdj:['是', '否'],
				cfdj:['是', '否'],
				//第二部分
				jzsj:['有','无'],
				gyqk:['单独所有','共同共有，共有人同意出售房屋并放弃优先购买权','按份共有'],
				fczcynx:['未满2年','满2年未满5年','满5年'],
				zffcs: ['是', '不是'],
				txql:['存在','不存在'],
				cqlyqk:['买卖','赠与','继承','其他'],
				zlqk:['不带租赁合同','带租赁合同'],
				hkzyqk: ['无','有'],
				xwzyqk: ['无','有'],
				wywxjjjc: ['无','有'],
				djwt: ['是','否'],
				sfsqcrfzjf: ['是','否'],
				sfsqmsfzjf: ['是','否']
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
			 /* if(this.paramData){
			 	this.htnr.ywdy.ycsjz = this.paramData.houseArr[0].sfdy == "否" ? "无" : "有"
			 } */
		},
		methods: {
			reset() {
				this.$refs.form_cqfwzksms.reset();
			},
			validate() {
				return this.$refs.form_cqfwzksms.validate();
			},
			jzsjchange(){
				if(this.htnr.sfczjzsj.ycsjz != ""){
					if(this.htnr.sfczjzsj.ycsjz=='无'){
						this.htnr.jzsj.ycsjz=''
					}
				}
			},
			gyqkchange(){
				if(this.htnr.gyqk.ycsjz != ""){
					if(this.htnr.gyqk.ycsjz != '按份共有'){
						this.htnr.wtcsfzb.ycsjz=''
					}
				}
			},
			cqlychange(){
				if(this.htnr.cqlyqk.ycsjz != ""){
					if(this.htnr.cqlyqk.ycsjz !='其他'){
						this.htnr.cqlyqtqk.ycsjz=''
					}
				}
			},
			zlqkchange(){
				if(this.htnr.zlqk.ycsjz != ""){
					if(this.htnr.zlqk.ycsjz=='不带租赁合同'){
						this.htnr.htzldqrq.ycsjz=''
					}
				}
			},
			xwzychange(){
				if(this.htnr.xwzyqk.ycsjz != ""){
					if(this.htnr.xwzyqk.ycsjz=='无'){
						this.htnr.rdsjxxmc.ycsjz=''
					}
				}
			},
			crfzjfchange(){
				if(this.htnr.sfsqcrfzjf.ycsjz != ""){
					if(this.htnr.sfsqcrfzjf.ycsjz=='否'){
						this.htnr.crfzjfy.ycsjz=''
						this.htnr.crfzjfzb.ycsjz=''
					}
				}
			},
			msfzjfchange(){
				if(this.htnr.sfsqmsfzjf.ycsjz != ""){
					if(this.htnr.sfsqmsfzjf.ycsjz=='否'){
						this.htnr.msfzjfy.ycsjz=''
						this.htnr.msfzjfzb.ycsjz=''
					}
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
	input{
		height: 25px;
		border: none;
		border-bottom: 2px solid #ff5252;
		background-color: transparent;
		outline: none;
		width:25px;
		color:#000;
		font-weight: bold;
		font-size: 18px;
	}
</style>
