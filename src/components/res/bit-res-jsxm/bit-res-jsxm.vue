<template>
	<div>
		<v-row>
			<!-- 幢和户登记单元代码生成依赖于宗地登记单元代码 -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="项目编号" v-model="jsxm.xmbh" :rules="[...validateRules.NOEmpty,...validateRules.onlyNumberAndLetters,...validateRules.length(19)]" maxlength="19" :counter="19" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<template v-if="grInfo.dqdwlb == '开发企业'">
					<bit-input required label="开发企业" v-model="jsxm.kfqy" auto-grow disabled></bit-input>
				</template>
				<template v-else>
					<bit-autocomplete required v-show="isAdd || isChange" label="开发企业" v-model="jsxm.kfqy" select :items="kfdwQuery" :text="jsxm.kfqy"
					 item-text="dwqch" item-value="dwqch" :rules="validateRules.NOEmpty" auto-grow></bit-autocomplete>
					<bit-input required v-show="!(isAdd || isChange)" label="开发企业" v-model="jsxm.kfqy" auto-grow disabled></bit-input>
				</template>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="项目名称" v-model="jsxm.xmmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="项目推广名" v-model="jsxm.xmtgm" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="项目坐落"  v-model="jsxm.xmzl" :rules="validateRules.NOEmpty" :disabled="!ifEdit" maxlength="100" :counter="100" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="区县" v-model="jsxm.qx" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="板块/区位" v-model="jsxm.bk" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="方位" v-model="jsxm.fw" :items="$selectList.cx" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-date required label="项目开始年度" v-model="jsxm.xmksnd" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="项目开发周期" v-model="jsxm.xmkfzq" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="四至范围" v-model="jsxm.szfw" :rules="validateRules.NOEmpty" maxlength="30" :counter="30" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="建设方式" v-model="jsxm.jsfs" :rules="validateRules.NOEmpty" item-text="text" item-value="value"
				 :items="jsfsItems" :disabled="!ifEdit"></bit-select>
				<!-- <bit-input required auto-grow label="建设方式" v-model="jsxm.jsfs" :rules="validateRules.NOEmpty" maxlength="30" :counter="30" clearable
				 :disabled="!ifEdit"></bit-input> -->
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<!-- <bit-select required label="项目性质" v-model="jsxm.xmxz" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
				 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select> -->
				<bit-input required auto-grow label="项目性质" v-model="jsxm.xmxz" :rules="validateRules.NOEmpty" maxlength="30" :counter="30" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="项目概算" v-model="jsxm.xmgs" :rules="validateRules.moneyRules" maxlength="10" suffix="万元" :counter="10" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="项目立项批文编号" v-model="jsxm.xmlxspwh" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="土地出让合同号" v-model="jsxm.tdcrhth" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="建设用地批准书号" v-model="jsxm.jsydpzsh" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="土地使用权证号/不动产权证号" v-model="jsxm.tdsyqzh" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="建设用地规划许可证号" v-model="jsxm.jsydghxkzh" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="建设工程规划许可证号" v-model="jsxm.jsgcghxkzh" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="建筑工程施工许可证号" v-model="jsxm.jzgcsgxkzh" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="项目开发经营权证号" v-model="jsxm.xmkfjyqzh" :rules="validateRules.NOEmpty" 
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="占地面积" v-model="jsxm.zdmj" :rules="validateRules.mjRules"  suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="建筑面积" v-model="jsxm.jzmj" :rules="validateRules.mjRules"  suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="容积率" v-model="jsxm.rjl" :rules="validateRules.mjRules"  suffix="%" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="绿化率" v-model="jsxm.lhl" :rules="validateRules.mjRules"  suffix="%" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="绿地率" v-model="jsxm.ldl" :rules="validateRules.mjRules"  suffix="%" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="租赁经营单位" v-model="jsxm.zljydw" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="建设单位" v-model="jsxm.jsdw" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="勘察单位" v-model="jsxm.kcdw" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="设计单位" v-model="jsxm.sjdw" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="施工单位" v-model="jsxm.sgdw" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="监理单位" v-model="jsxm.jldw" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="总幢数" v-model="jsxm.zzs" :rules="validateRules.intMaxLength(3)" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="土地使用权取得方式" v-model="jsxm.tdsyqqdfs" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select label="土地用途" v-model="jsxm.tdyt" :items="$selectList.zdyt" item-text="dickey" item-value="dickey" :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="土地使用年限" v-model="jsxm.tdsynx" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-date required label="开工日期" v-model="jsxm.kgrq" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-date required label="竣工交付日期" v-model="jsxm.jgrq" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="绿色节能等级" v-model="jsxm.lsjndj" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="智慧小区等级" v-model="jsxm.zhxqdj" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="装配式建筑比例" v-model="jsxm.zpsjzbl" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="商圈" v-model="jsxm.sq" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="海景" v-model="jsxm.hj" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="江景" v-model="jsxm.jj" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="轨道交通" v-model="jsxm.gdjt" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="CBD" v-model="jsxm.cbd" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="公园" v-model="jsxm.gy" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
		</v-row>
	</div>

</template>
<script>
	import validateRules from '@/common/validate-rules'
	import { zy_query } from '@/apis/ctt-yw/zy.js'
	export default {
		props: {
			jsxm: {
				type: Object,
				default: () => ({})
			},
			//幢新建填写开发单位、测绘单位和建筑物状态
			isAdd: {
				type: Boolean,
				default: false
			},
			isChange: {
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
			zdzl_edit: {
				type: Boolean,
				default: false
			},
			zdxhItems: {
				type: Array,
				default: function() {
					return []
				}
			},
			ywbh:{
				type: String,
				default: ""
			},
		},
		data() {
			return {
				//校验规则
				validateRules: {
					...validateRules
				},
				jsfsItems: [
					{
						text: '独建',
						value: 0,
					},
					{
						text: '联建',
						value: 1,
					}
				],
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
			}
		},
		created() {
			if ((this.grInfo.dqdwlb == '开发企业' || this.grInfo.dqdwlb == '体验用户' || this.grInfo.dqdwlb == '研发人员') && this.isAdd) { //开发企业时，默认所有权人为自己
				if(!this.jsxm.kfqy){
					this.jsxm.kfqy = this.grInfo.dwinfo.dwqch;
				}
			}
		},
		methods: {
			dwQuery(v) {
				return this.$http.post("/organization/query", {
					dwqch: v
				})
			},
			kfdwQuery(v) {
				return this.$http.post("businesszy/queryByDwlb", {
					dwlb: '开发企业',
					dwqch: v
				})
			},
		}
	}
</script>
<style lang="scss" scoped>
</style>
