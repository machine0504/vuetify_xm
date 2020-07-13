<template>
	<v-container>
		<!-- 业务基本信息 -->
		<template v-if="ywbh !=null ">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input disabled label="业务编号" :value="ywbh"></bit-input>
									</v-col>
								</template>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
			</div>
		</template>
		<template >
			<div class="bit-title"><bit-title title="单位信息"></bit-title></div>
		<!-- 合并前 -->
		<v-container v-show="activeBtn == 0" class="pa-0 mb-12 pb-4">
			<v-expansion-panels>
				<v-expansion-panel v-for="(dwItem,i) in oldItems" :key="i" active-class="">
					<v-expansion-panel-header>序号{{i+1}}
						<v-btn v-show="i > 1 && !is_success" absolute="" right class="mr-12 red lighten-1" rounded dark @click.stop="delItem(i)">删除</v-btn>
					</v-expansion-panel-header>
					<v-expansion-panel-content>
						<!-- <v-card class="light-blue lighten-3"> -->
							<v-row>
								<!-- 单位信息 -->
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="父级单位名称" v-model="dwItem.fjdwqch" maxlength="50" :counter="50" disabled
									 :clearable="isEditing_2" auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select label="单位类别" v-model="dwItem.dwlb" disabled item-text="dickey" item-value="dickey"
									 :rules="validateRules.NOEmpty" :items="$selectList.dwlb" ></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="单位全称" v-model="dwItem.dwqch" disabled  :rules="validateRules.NOEmpty"
									 maxlength="50" :counter="50" auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select label="证件类别" v-model="dwItem.zjlb" disabled  item-text="dickey" item-value="dickey"
									 :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb" ></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="证件号码" v-model="dwItem.zjhm" disabled :rules="validateRules.NOEmpty"
									 :counter="50" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select v-model="dwItem.sshy" item-text="dickey" disabled item-value="dickey" :items="$selectList.sshy" label="所属行业"
									></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input label="发证机关" v-model="dwItem.fzjg" disabled maxlength="50" :counter="50" auto-grow></bit-input>
								</v-col>
								
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dw.zzzjqc" maxlength="50" :counter="50" label="资质证件全称" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dw.zzzjhm" maxlength="50" :counter="50" label="资质证件号码" disabled></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<date-picker label="资质生效日期" placeholder="未获取到值" v-model="dw.zzsx1rq" disabled />
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<date-picker label="资质失效日期" placeholder="未获取到值" v-model="dw.zzsx2rq" disabled />
								</v-col>
								
								<!-- 联系信息 -->
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].gddhhm" maxlength="15" disabled :counter="15" label="固定电话" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].yddhhm" maxlength="11" disabled :counter="11" label="移动电话" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].qqh" maxlength="20" disabled :counter="20" label="QQ号" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].wxh" maxlength="50" disabled :counter="50" label="微信号" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].yx" maxlength="50" disabled :counter="50" label="邮箱" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select v-model="dwItem.lx[0].lxs" item-text="dickey" disabled item-value="dicvalue" :items="$ctt_computed_lxs(dwItem.lx[0])"
									 label="省" ></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select v-model="dwItem.lx[0].lxshi" item-text="dickey" disabled item-value="dicvalue" :items="$ctt_computed_lxshi(dwItem.lx[0])"
									 label="市" ></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-select v-model="dwItem.lx[0].lxqx" item-text="dickey" disabled item-value="dicvalue" :items="$ctt_computed_lxqx(dwItem.lx[0])"
									 label="区县" ></bit-select>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].lxjdb" maxlength="50" disabled :counter="50" label="街道办" ></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].lxxxdz" maxlength="100" disabled :counter="100" label="详细地址" auto-grow></bit-input>
								</v-col>
								<v-col class="py-0" cols="12" sm="6" lg="4">
									<bit-input v-model="dwItem.lx[0].yzbm" maxlength="6" disabled :counter="6" label="邮政编码" ></bit-input>
								</v-col>

							</v-row>
						<!-- </v-card> -->
					</v-expansion-panel-content>
				</v-expansion-panel>
			</v-expansion-panels>
		</v-container>
		<!-- 合并后 -->
		<v-form ref="form" v-model="valid">
			<v-container v-show="activeBtn == 1" class="pa-0 mb-12 pb-4">
				<v-card v-if="dw" class="pa-3">
					<v-row>
						<!-- 单位信息 -->
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="父级单位名称" v-model="dw.fjdwqch" maxlength="50" :counter="50" disabled :readonly="true"
							 :clearable="isEditing_1" outlined dense auto-grow></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="单位类别" v-model="dw.dwlb" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
							 :items="$ctt_computed_dwlb(ywxh)" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="单位全称" v-model="dw.dwqch"  :rules="validateRules.NOEmpty" maxlength="50"
							 :counter="50" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense auto-grow></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select label="证件类别" v-model="dw.zjlb"  item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
							 :items="$selectList.orgzjlb" :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="证件号码" v-model="dw.zjhm"  :rules="validateRules.NOEmpty" :counter="50"
							 :readonly="!isEditing_1" :clearable="isEditing_1" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select v-model="dw.sshy" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
							 :readonly="!isEditing_1" :clearable="isEditing_1"  :rules="validateRules.NOEmpty" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input label="发证机关" v-model="dw.fzjg" maxlength="50" :counter="50" :readonly="!isEditing_1" :clearable="isEditing_1"
							 outlined dense  :rules="validateRules.NOEmpty" auto-grow></bit-input>
						</v-col>
						
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.zzzjqc" maxlength="50" :counter="50" label="资质证件全称"  outlined dense :readonly="!isEditing_1" :clearable="isEditing_1" :rules="validateRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.zzzjhm" maxlength="50" :counter="50" label="资质证件号码"  outlined dense :readonly="!isEditing_1" :clearable="isEditing_1" :rules="validateRules.NOEmpty"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<date-picker label="资质生效日期" placeholder="未获取到值" v-model="dw.zzsx1rq" :rules="validateRules.NOEmpty" :readonly="!isEditing_1" />
						
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<date-picker label="资质失效日期" placeholder="未获取到值" v-model="dw.zzsx2rq" :rules="validateRules.NOEmpty" :readonly="!isEditing_1" />
						
						</v-col>
						
						<!-- 联系信息 -->
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].gddhhm" maxlength="15" :counter="15" label="固定电话" :readonly="!isEditing_1"
							 :clearable="isEditing_1" :rules="validateRules.fixedPhoneRules" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].yddhhm" maxlength="11" :counter="11" label="移动电话" :readonly="!isEditing_1"
							 :clearable="isEditing_1" :rules="validateRules.mobileRules"  outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].qqh" maxlength="20" :counter="20" label="QQ号" :readonly="!isEditing_1"
							 :clearable="isEditing_1" :rules="validateRules.intRules" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].wxh" maxlength="50" :counter="50" label="微信号" :readonly="!isEditing_1"
							 :clearable="isEditing_1" :rules="validateRules.NOEmpty" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].yx" maxlength="50" :counter="50" label="邮箱" :readonly="!isEditing_1" :clearable="isEditing_1"
							 outlined dense :rules="validateRules.emailRules"></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select v-model="dw.lx[0].lxs" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(dw.lx[0])" label="省"
							 :readonly="!isEditing_1" :clearable="isEditing_1" :rules="validateRules.NOEmpty" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select v-model="dw.lx[0].lxshi" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(dw.lx[0])"
							 label="市" :readonly="!isEditing_1" :clearable="isEditing_1" :rules="validateRules.NOEmpty" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-select v-model="dw.lx[0].lxqx" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(dw.lx[0])"
							 label="区县" :readonly="!isEditing_1" :clearable="isEditing_1" :rules="validateRules.NOEmpty" outlined dense></bit-select>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].lxjdb" maxlength="50" :counter="50" label="街道办" :readonly="!isEditing_1"
							 :clearable="isEditing_1" :rules="validateRules.NOEmpty" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].lxxxdz" maxlength="100" :counter="100" label="详细地址" :readonly="!isEditing_1"
							 :clearable="isEditing_1" :rules="validateRules.NOEmpty" outlined dense auto-grow></bit-input>
						</v-col>
						<v-col class="py-0" cols="12" sm="6" lg="4">
							<bit-input v-model="dw.lx[0].yzbm" maxlength="6" :counter="6" label="邮政编码" :readonly="!isEditing_1"
							 :clearable="isEditing_1" :rules="validateRules.intRules" outlined dense></bit-input>
						</v-col>
						<v-col class="py-0 d-flex justify-space-around" cols="12">
							<v-btn width="40%" color="blue darken-1" :disabled="is_success" dark @click="mergeSave()">保存</v-btn>
						</v-col>
					</v-row>
				</v-card>
			</v-container>
		</v-form>
		<v-bottom-navigation v-model="activeBtn" fixed color="blue lighten-1">
			<v-btn>
				<span>合并前</span>
				<v-icon>mdi-text-box-multiple</v-icon>
			</v-btn>

			<v-btn>
				<span>合并后</span>
				<v-icon>mdi-text-box</v-icon>
			</v-btn>
		</v-bottom-navigation>
		</template>
	</v-container>
</template>

<script>
	import {
		NOEmpty,
		IDRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		fixedPhoneRules,
		intRules,
		emailRules
	} from '@/common/validate-rules';
	import {
		sqdw_merge,
	} from '@/apis/ctt-yw/zy.js'
	import  DatePicker from '@/components/date/DatePicker.vue'
	export default {
		components: {DatePicker},
		data: () => ({
			//底部导航
			activeBtn: 0,
			//是否正在编辑
			isEditing_2: false, //合并前区域
			isEditing_1: true, //合并后区域
			//是否变更成功
			is_success: false,
			ywbh:null,
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				fixedPhoneRules,
				intRules,
				emailRules
			},
			oldItems: [], //合并前单位集合
			dw: null, //合并后单位
			valid: true, //form表单校验结果
			ywxh: null,
		}),
		created() {
			this.ywxh = this.$route.query.ywxh;
			// 通过接口获取
			this.oldItems = this.$store.state.CTTYw.base.array;
			console.log("this.oldItems", this.oldItems);
			for (let item of this.oldItems) {
				if (!item.lx[0]) {
					// console.log("不存在联系");
					item.lx[0] = {};
				} else {
					// console.log("存在联系");
				}
			}
			//默认将第一个待合并信息复制到合并后的
			this.dw = JSON.parse(JSON.stringify(this.oldItems[0]));
			this.dw.dwxh = null;
		},
		computed: {},
		watch: {},
		methods: {
			/**
			 * 合并
			 */
			mergeSave() {
				//校验
				this.$refs.form.validate()
				if (this.valid) {
					
					sqdw_merge(this.ywxh, this.oldItems, this.dw).then(resp => {
						this.is_success = true;
						this.ywbh=resp.ywbh;
						this.$message.success(this.$CT.OPER_SUCCESS);
					});
				} else {
					this.$message.error("输入校验不合格!");
				}
			}

		},
	}
</script>
<style>
</style>
