<template>
	<v-row>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层序号" v-model="c1.zrzh" disabled></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="幢坐落" v-model="c1.ch" :items="zxhItems" :disabled="!isAdd" 
			item-text="zl" item-value="zxh" :rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="自然起始层" v-model="c1.zrqsc" :rules="validateRules.floorRules"
			maxlength="3" :counter="3" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="自然终止层" v-model="c1.zrzzc" :rules="validateRules.floorRules"
			maxlength="3" :counter="3" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="名义层" v-model="c1.myc" :rules="validateRules.floorRules"
			maxlength="3" :counter="3" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层建筑面积" v-model="c1.cjzmj" :rules="validateRules.floatRules"
			maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层套内建筑面积" v-model="c1.ctnjzmj" :rules="validateRules.floatRules"
			maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层阳台面积" v-model="c1.cytmj" :rules="validateRules.floatRules"
			maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层共有建筑面积" v-model="c1.cgyjzmj" :rules="validateRules.floatRules"
			maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层分摊建筑面积" v-model="c1.cftjzmj" :rules="validateRules.floatRules"
			maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层半墙面积" v-model="c1.cbqmj" :rules="validateRules.floatRules"
			maxlength="5" :counter="5" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="层高" v-model="c1.cg" :rules="validateRules.float2Rules"
			maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="水平投影面积" v-model="c1.sptymj" :rules="validateRules.floatRules"
			maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="说明" v-model="c1.sm" :rules="validateRules.NOEmpty" auto-grow
			maxlength="500" :counter="500" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
	</v-row>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	export default {
		props: {
			c1: {
				type: Object,
				default: () => ({})
			},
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
			zxhItems:{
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
					...validateRules
				},
			}
		},
		created() {
			console.log("公共层组件", this.c1)
		}
	}
</script>
<style lang="scss" scoped>
</style>
