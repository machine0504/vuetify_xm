<template>
	<div class="page-detail pa-3">
		<!-- 业务基本信息 -->
		<template v-if="bussinfo.ywbh">
			<div class="bit-title"><bit-title title="业务基本信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-card-text class="py-2 px-0 pb-0" elevation="5">
							<v-row class="pa-0 ma-0">
								<template>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
										<bit-input disabled label="业务编号" :value="bussinfo.ywbh"></bit-input>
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
			<div class="bit-title"><bit-title title="宗地信息"></bit-title></div>
			<div class="seller-content">
				<div class="seller-div mb-3">
					<v-card class="pt-2">
						<v-form ref="form" v-model="valid">
							<v-card-text class="py-2 px-0 pb-0" elevation="5">
								<v-row class="pa-0 ma-0">
									<v-col v-if="bussinfo.zdxh" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地序号" v-model="bussinfo.zdxh" disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="地籍子区名称" v-model="bussinfo.djzqxh" :items="djzqxhItems" :readonly="is_success" item-text="djzqmc" item-value="djzqxh"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col v-if="bussinfo.zddjdydm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地登记单元代码" v-model="bussinfo.zddjdydm" auto-grow disabled></bit-input>
									</v-col>
									<v-col v-if="bussinfo.zddm" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地代码" v-model="bussinfo.zddm" auto-grow disabled></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地特征码1" v-model="bussinfo.zdtzm1" :items="$selectList.zdtzm1" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地特征码2" v-model="bussinfo.zdtzm" :items="$selectList.zdtzm" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="路街巷" v-model="bussinfo.ljx" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="小区/院号" v-model="bussinfo.xqyh" :rules="validateRules.NOEmpty" 
										maxlength="20" :counter="20" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="东至" v-model="bussinfo.dz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="西至" v-model="bussinfo.xz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="南至" v-model="bussinfo.nz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="北至" v-model="bussinfo.bz" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="坐落" v-model="bussinfo.zl" :rules="validateRules.NOEmpty" 
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success" auto-grow></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="面积单位" v-model="bussinfo.mjdw" :items="$selectList.mjdw" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地面积" v-model="bussinfo.zdmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="宗地用途" v-model="bussinfo.tdyt" :items="$selectList.zdyt" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-select label="土地等级" v-model="bussinfo.tddj" :items="$selectList.tddj" :readonly="is_success" item-text="dickey" item-value="dicvalue"
										:rules="validateRules.NOEmpty"></bit-select>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑总面积" v-model="bussinfo.jzzmj" :rules="validateRules.float2Rules"
										maxlength="15" :counter="15" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="容积率" v-model="bussinfo.rjl" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑密度" v-model="bussinfo.jzmd" :rules="validateRules.floatRules"
										maxlength="5" :counter="5" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="建筑限高" v-model="bussinfo.jzxg" :rules="validateRules.float2Rules"
										maxlength="5" :counter="5" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="要素代码" v-model="bussinfo.ysdm" :rules="validateRules.NOEmpty"
										maxlength="10" :counter="10" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="图幅号" v-model="bussinfo.tfh" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地图元序号" v-model="bussinfo.zdtyxh" :rules="validateRules.intRules"
										maxlength="20" :counter="20" :readonly="is_success" :clearable="!is_success"></bit-input>
									</v-col>
									<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
										<bit-input label="宗地图元编码" v-model="bussinfo.zdtybm" :rules="validateRules.NOEmpty"
										maxlength="100" :counter="100" :readonly="is_success" :clearable="!is_success"></bit-input>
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
		<!-- <v-btn color="blue darken-3" fab fixed dark right bottom @click="tijiao()">
			提交
		</v-btn> -->
	</div>
</template>
<script>
import {
	zy_add,
	// zy_querybycjrzh,
} from '../../../../apis/ctt-yw/zy.js'
//详细接口不能用
import baseUrl from '@/common/baseurl.js';
import {
		NOEmpty,
		floatRules,
		float2Rules,
		intRules
	} from '../../../../common/validate-rules';
export default {
	data() {
		return {
			//form表单校验结果
			valid: true,
			ywxh: '',
			bussinfo: {},
			is_success: false,
			// djzqxhItems:[],
//手动增加地籍子区,要删除的代码   item-text="djzqmc" item-value="djzqxh"
djzqxhItems:[
	{
		djzqmc:'地级子区测试1',
		djzqxh:'1111'
	},
	{
		djzqmc:'地级子区测试2',
		djzqxh:'2222'
	}
],
			//校验规则
			validateRules: {
				NOEmpty,
				floatRules,
				float2Rules,
				intRules
			},
		};
	},
	async mounted() {
		this.ywxh = this.$route.query.ywxh;
		// this.$http.post("/businesszy/djzq/query", {"query":{"issfyx":"1"}})
		// 	.then(res => {
		// 		this.djzqxhItems = res
		// 	});
		// if (this.$route.query.ywbh) {
		// 	let pData = {
		// 		"ywbh":this.$route.query.ywbh
		// 	}
		// 	//获取详细
		// 	getDetail(pData).then(resp => {
		// 	    console.log(resp)
		// 		this.bussinfo.ywbh = resp.ywbh;
		// 		this.bussinfo = resp.bussinfo;
		// 	}).catch((err) => {
		// 		this.$message.error(err);
		// 	})
		// }
	},
	methods: {
		//保存
		save() {
			//校验
			if (this.valid) {
			   if(this.bussinfo.zdtzm1 && this.bussinfo.zdtzm){
					this.bussinfo.zdtzm = this.bussinfo.zdtzm1+this.bussinfo.zdtzm
			   }
			   let zdList = []
			   zdList.push(this.bussinfo)
			   const postData = {
				   ywxh: this.ywxh,
				   ywbh: this.bussinfo.ywbh,
				   zd: zdList
			   }
			   zy_add('zd',postData).then(resp => {
				let zd = resp.zd[0]
				this.bussinfo.ywbh = zd.ywbh
				this.bussinfo.zdxh = zd.zdxh
				this.bussinfo.zddjdydm = zd.zddjdydm
				this.bussinfo.zddm = zd.zddm
				// this.is_success = true
				this.$message.success("操作成功");
			   }).catch((err) => {
				   this.$message.error(err)
			   })
			} else {
			    this.$message.error('输入校验不合格!')
			}
		},
		//提交
		tijiao() {
			// this.$ctt_workflow_submit(this.ywxh, this.bussinfo.ywbh).then(resp => {
			this.$ctt_workflow_submit(7873, this.bussinfo.ywbh).then(resp => {
				this.$message.success(this.$CT.OPER_SUCCESS);
				// this.resetFresh_0();
			});
		},
	}
};
</script>
<style>
    
</style>
