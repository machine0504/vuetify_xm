<template>
	<v-row>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢序号" v-model="zh1.zxh" disabled></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="建筑物状态" v-model="zh1.jzhwzht" item-text="text" item-value="value" :items="qxfItems" :disabled="!isAdd"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢登记单元代码" v-model="zh1.zhdjdydm" disabled auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢编码" v-model="zh1.zhbm" disabled auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select v-show="zdxhItems.length > 0" label="宗地坐落" :disabled="!ifEdit" v-model="zh1.zdxh" item-text="zl" item-value="zdxh" :rules="validateRules.NOEmpty"
			 :items="zdxhItems"></bit-select>
			<bit-input v-show="zdxhItems.length == 0" label="宗地坐落" v-model="zh1.zdzl" auto-grow disabled></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="项目名称" v-model="zh1.xmmc" :rules="validateRules.NOEmpty" maxlength="50" :counter="50" clearable
			 :disabled="!ifEdit" auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="开发单位" v-model="zh1.kfdwmc" :disabled="!isAdd" auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="测绘单位" v-model="zh1.chdwmc" :disabled="!isAdd" auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="路街巷" v-model="zh1.ljx" :rules="validateRules.NOEmpty" maxlength="100" :counter="100" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="小区/院号" v-model="zh1.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="楼号" v-model="zh1.lh" :rules="validateRules.NOEmpty" maxlength="100" :counter="100" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="楼序号" v-model="zh1.lxh" :rules="validateRules.NOEmpty" maxlength="4" :counter="4" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="坐落" v-model="zh1.zl" maxlength="100" :counter="100" clearable
			 auto-grow disabled></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="总层数" v-model="zh1.zcs" :rules="validateRules.intRules" maxlength="3" :counter="3" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地上层数" v-model="zh1.dscs" :rules="validateRules.intRules" maxlength="3" :counter="3" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地下层数" v-model="zh1.dxcs" :rules="validateRules.intRules" maxlength="3" :counter="3" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-date label="建成年代" v-model="zh1.jcnd" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="面积单位" v-model="zh1.mjdw" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.mjdw" disabled></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="建筑面积" v-model="zh1.jzmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地上面积" v-model="zh1.dsmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地下面积" v-model="zh1.dxmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="建筑结构" v-model="zh1.jzjg1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="规划用途" v-model="zh1.ghyt1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.ghyt" :disabled="!ifEdit"></bit-select>
		</v-col>
		<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="分摊系数" v-model="zh1.ftxs" :rules="validateRules.floatRules" maxlength="15" :counter="15" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col> -->
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="共有土地面积" v-model="zh1.gytdmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="分摊土地面积" v-model="zh1.fttdmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="独用土地面积" v-model="zh1.dytdmj" :rules="validateRules.floatRules" maxlength="15" :counter="15" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢图元序号" v-model="zh1.ztyxh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢图元编码" v-model="zh1.ztybm" :rules="validateRules.NOEmpty" maxlength="100" :counter="100" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col> -->
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="说明" v-model="zh1.shm" :rules="validateRules.NOEmpty" maxlength="100" :counter="100" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
	</v-row>
</template>
<script>
	import {
		NOEmpty,
		floatRules,
		float3Rules,
		float6Rules,
		intRules,
		mjRules
	} from '@/common/validate-rules'
	export default {
		props: {
			zh1: {
				type: Object,
				default: () => ({})
			},
			//幢新建填写开发单位、测绘单位和建筑物状态
			isAdd: {
				type: Boolean,
				default: false
			},
			ifEdit: {
				type: Boolean,
				default: false
			},
			class_in: {
				type: String,
				default: "py-0"
			},
			zdzl_edit:{
				type: Boolean,
				default: false
			},
			zdxhItems:{
				type: Array,
				default: function() {
				  return []
				}
			}
		},
		data() {
			return {
				//校验规则
				validateRules: {
					NOEmpty,
					floatRules,
					float3Rules,
					float6Rules,
					intRules,
					mjRules
				},
				qxfItems: [{
						text: '期房',
						value: 2,
					},
					{
						text: '现房',
						value: 3,
					}
				],
			}
		},
		created() {
			console.log("公共幢组件", this.zh1)
		}
	}
</script>
<style lang="scss" scoped>
</style>
