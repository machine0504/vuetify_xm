<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<template v-if="ywbh">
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
		<!-- 户信息 -->
		<template>
			<div class="bit-title"><bit-title title="户信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-form ref="form" v-model="valid">
							<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-row class="pa-0 ma-0">
									<v-col v-if="bussinfo.hxh" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="户序号" v-model="bussinfo.hxh" disabled dense></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="幢坐落" v-model="bussinfo.zxh" :items="zh1" :readonly="is_success" item-text="zl" item-value="zxh"
										:rules="validateRules.NOEmpty" dense></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="建筑物状态" v-model="bussinfo.jzhwzht" :items="qxfItems" :readonly="is_success" item-text="text" item-value="value"
										:rules="validateRules.NOEmpty" dense></bit-select>
									</v-col>
									<v-col v-if="bussinfo.hdjdydm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="户登记单元代码" v-model="bussinfo.hdjdydm" auto-grow disabled></bit-input>
									</v-col>
									<v-col v-if="bussinfo.fbm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="户编码" v-model="bussinfo.fbm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="户号" v-model="bussinfo.hh" :rules="validateRules.intRules" 
										maxlength="6" :counter="6" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="起始层" v-model="bussinfo.qsc" :rules="validateRules.floorRules" 
										maxlength="3" :counter="3" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="终止层" v-model="bussinfo.zhzhc" :rules="validateRules.floorRules"
										maxlength="3" :counter="3" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="名义层" v-model="bussinfo.mylc" :rules="validateRules.floorRules"
										maxlength="3" :counter="3" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="单元" v-model="bussinfo.dy" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="室号/部位" v-model="bussinfo.fh" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col v-if="bussinfo.zl" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="坐落" v-model="bussinfo.zl" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="建筑结构" v-model="bussinfo.jzjg" :items="$selectList.jzjg" :readonly="is_success" 
										item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="规划用途" v-model="bussinfo.ghyt" :items="$selectList.ghyt" :readonly="is_success"
										item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="房屋类型" v-model="bussinfo.fwlx" :items="$selectList.fwlx" :readonly="is_success"
										item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="户型" v-model="bussinfo.hx" :items="$selectList.hx" :readonly="is_success"
										item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="户型结构" v-model="bussinfo.hxjg" :items="$selectList.hxjg" :readonly="is_success"
										item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="面积单位" v-model="bussinfo.mjdw" :items="$selectList.mjdw" :readonly="is_success"
										item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑面积" v-model="bussinfo.jzmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="套内建筑面积" v-model="bussinfo.tnjzmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="分摊建筑面积" v-model="bussinfo.ftjzmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="地下部分建筑面积" v-model="bussinfo.dxbfjzmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="其他建筑面积" v-model="bussinfo.qtjzmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="分摊系数" v-model="bussinfo.ftxs" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="共有土地面积" v-model="bussinfo.gytdmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="分摊土地面积" v-model="bussinfo.fttdmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="独用土地面积" v-model="bussinfo.dytdmj" :rules="validateRules.mjRules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="说明" v-model="bussinfo.shm" :rules="validateRules.NOEmpty" auto-grow
										maxlength="500" :counter="500" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="py-0 d-flex justify-space-around" cols="12">
										<v-btn width="40%" color="blue darken-1" v-show="!is_success" dark @click="save()">保存</v-btn>
									</v-col>
								</v-row>
							</v-card-text>
						</v-form>
					</v-card>
				</div>
			</div>
		</template>
		<v-btn color="blue darken-3" fab fixed dark right bottom @click="tijiao()">
			提交
		</v-btn>
	</div>
</template>
<script>
import {
	zy_add,
	// zy_querybycjrzh,
} from '../../../../apis/ctt-yw/zy.js'
import { getDetail } from '../../../../apis/ctt-yw-pubyw.js'
import baseUrl from '@/common/baseurl.js';
import {
		NOEmpty,
		IDRules,
		nameRules,
		mobileRules,
		pasRules,
		validateCodeRules,
		mjRules,
		intRules,
		floorRules
	} from '../../../../common/validate-rules';
export default {
	data() {
		return {
			//form表单校验结果
			valid: true,
			ywxh: '',
			ywbh: '',
			yideng: [],
			bussinfo: {},
			plobj: {},
			activeBtn:null,
			is_success: false,
			dialog: false,
			zh1: [],
			jzhwzht:'',
			//校验规则
			validateRules: {
				NOEmpty,
				IDRules,
				nameRules,
				mobileRules,
				pasRules,
				validateCodeRules,
				mjRules,
				intRules,
				floorRules
			},
			qxfItems: [
				{
					text:'期房',
					value:'2',
				},
				{
					text:'现房',
					value:'3',
				}
			]
		};
	},
	async mounted() {
		this.ywxh = this.$route.query.ywxh;
		// zy_querybycjrzh("zh1").then(resp => {
		// 	for(let i in resp){
		// 		resp[i].zxh=resp[i].zxh+""
		// 	}
		// 	this.zh1 = resp;
		// }).catch((err) => {
		// 	this.$message.error(err);
		// })
		if (this.$route.query.ywbh) {
			let pData = {
				"ywbh":this.$route.query.ywbh
			}
			//获取详细
			getDetail(pData).then(resp => {
			    console.log(resp)
				this.ywbh = resp.ywbh;
				this.bussinfo = resp.bussinfo;
			}).catch((err) => {
				this.$message.error(err);
			})
		}
	},
	methods: {
		//保存
		save() {
			//校验
			this.$refs.form.validate()
			if (this.valid) {
				if(this.bussinfo.jzmj != parseFloat(this.bussinfo.tnjzmj) + parseFloat(this.bussinfo.ftjzmj)){
					this.$message.error('建筑面积必须等于分摊建筑面积与套内建筑面积之和，请确认!')
					return false
				}
				const postData = {
					ywxh: this.ywxh,
					ywbh: null,
					h: [this.bussinfo]
				}
				zy_add("h", postData).then(resp => {
					this.ywbh = resp.ywbh
					this.bussinfo.hxh = resp.h[0].hxh;
					this.bussinfo.fbm = resp.h[0].fbm;
					this.bussinfo.hdjdydm = resp.h[0].hdjdydm;
					this.bussinfo.zl = resp.h[0].zl;
					this.is_success = true;
					this.$message.success(this.$CT.OPER_SUCCESS);
				}).catch((err) => {
					this.$message.error(err);
				});
			} else {
				this.$message.error(this.$CT.ERR_NOT_NULL);
			}
		},
		//提交
		tijiao() {
			this.$ctt_workflow_submit(this.ywxh, this.ywbh).then(resp => {
				this.$message.success(this.$CT.OPER_SUCCESS);
				// this.resetFresh_0();
			});
		},
	}
};
</script>
<style>
    
</style>
