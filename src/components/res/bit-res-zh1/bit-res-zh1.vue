<template>
	<v-row>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select v-show="isAdd" label="宗地坐落" v-model="zh1.zdxh" item-text="zl" item-value="zdxh" :rules="validateRules.NOEmpty"
			 :items="zdxhItems"></bit-select>
			<bit-input v-show="!isAdd" label="宗地坐落" v-model="zh1.zdzl" auto-grow disabled></bit-input>
		</v-col>
		<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="所有权人" v-model="zh1.kfdwmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			auto-grow :disabled="!ifEdit"></bit-input>
		</v-col> -->
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-autocomplete v-show="isAdd" label="所有权人" v-model="zh1.kfdwmc" select :items="kfdwQuery" :text="zh1.kfdwmc"
			item-text="dwqch" item-value="dwqch" clearable :rules="validateRules.NOEmpty" auto-grow></bit-autocomplete>
			<bit-input v-show="!isAdd" label="所有权人" v-model="zh1.kfdwmc" auto-grow disabled></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="测绘机构" v-model="zh1.chdwmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<!-- <bit-select label="建筑物状态" v-model="zh1.jzhwzht" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
			:items="$selectList.jzwzt" :disabled="!ifEdit"></bit-select> -->
			<bit-select label="建筑物状态" v-model="zh1.jzhwzht" item-text="text" item-value="value" :items="qxfItems" :disabled="!isAdd"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢登记单元代码" v-model="zh1.zhdjdydm" disabled auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢编码" v-model="zh1.zhbm" disabled auto-grow></bit-input>
		</v-col>
		<!-- 序号等字段，暂时不对外显示 -->
		<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢序号" v-model="zh1.zxh" disabled></bit-input>
		</v-col> -->
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="项目名称" v-model="zh1.xmmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			 :disabled="!ifEdit" auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="建筑物名称" v-model="zh1.jzwmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			:disabled="!ifEdit" auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="楼序号" v-model="zh1.lxh" :rules="validateRules.intMaxLength(4)" maxlength="4" :counter="4"
			clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="楼编码" v-model="zh1.lbm" :rules="validateRules.NOEmpty" maxlength="20" :counter="20"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="路街巷" v-model="zh1.ljx" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="小区/院号" v-model="zh1.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="楼号" v-model="zh1.lh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="坐落" v-model="zh1.zl" maxlength="100" :counter="100" clearable auto-grow disabled></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="面积单位" v-model="zh1.mjdw" :items="$selectList.mjdw" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
			 disabled></bit-select>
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
		<!-- 建成年代：张老师说不要了 -->
		<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-date label="建成年代" v-model="zh1.jcnd" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
		</v-col> -->
		<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="面积单位" v-model="zh1.mjdw" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.mjdw" disabled></bit-select>
		</v-col> -->
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="建筑面积" v-model="zh1.jzmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地上面积" v-model="zh1.dsmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地下面积" v-model="zh1.dxmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="建筑物高度" v-model="zh1.jzwgd" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地下深度" v-model="zh1.dxsd" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="其他面积" v-model="zh1.qtmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-date label="竣工日期" v-model="zh1.jgrq" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="建筑结构1" v-model="zh1.jzjg1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="建筑结构2" v-model="zh1.jzjg2" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="建筑结构3" v-model="zh1.jzjg3" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="建筑物基本结构" v-model="zh1.jzwjbjg" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="规划用途1" v-model="zh1.ghyt1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.ghyt" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="规划用途2" v-model="zh1.ghyt2" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.ghyt" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="规划用途3" v-model="zh1.ghyt3" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.ghyt" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="建筑物基本用途" v-model="zh1.jzwjbyt" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
			 :items="$selectList.ghyt" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="总套数" v-model="zh1.zts" :rules="validateRules.intRules" maxlength="6" :counter="6" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢占地面积" v-model="zh1.zzdmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢用地面积" v-model="zh1.zydmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10" clearable
			 :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="分摊系数" v-model="zh1.ftxs" :rules="validateRules.floatRules" maxlength="15" :counter="15" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="共有土地面积" v-model="zh1.gytdmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="分摊土地面积" v-model="zh1.fttdmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="独用土地面积" v-model="zh1.dytdmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="要素代码" v-model="zh1.ysdm" :rules="validateRules.NOEmpty" maxlength="10" :counter="10" clearable 
			:disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢图元序号" v-model="zh1.ztyxh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" type="number"
			 clearable :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="幢图元编码" v-model="zh1.ztybm" :rules="validateRules.NOEmpty" maxlength="50" :counter="50" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-select label="是否有电梯" v-model="zh1.sfydt" :rules="validateRules.NOEmpty" item-text="text" item-value="value" 
			:items="dtItems" :disabled="!ifEdit"></bit-select>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="说明" v-model="zh1.shm" :rules="validateRules.NOEmpty" maxlength="50" :counter="50" clearable
			 auto-grow :disabled="!ifEdit"></bit-input>
		</v-col>
	</v-row>
</template>
<script>
	import validateRules from '@/common/validate-rules'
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
					...validateRules
				},
				dtItems: [{
						text: '有',
						value: 1,
					},
					{
						text: '无',
						value: 0,
					}
				],
				qxfItems: [
					{
						text: '商品期房',
						value: 2,
					},
					{
						text: '商品现房',
						value: 3,
					},
				],
			}
		},
		created() {
			console.log("公共幢组件", this.zh1)
		},
		methods: {
			kfdwQuery(v){
			   //  return this.$http.post("businesszy/queryByDwlb", {
			   //          dwlb:'开发企业'
			   //          dwqch: v
			   //      })
					
				return this.$http.post("/organization/query", {
				        dwqch: v
				    })
			},
			chdwQuery(v){
			    return this.$http.post("businesszy/queryByDwlb", {
						dwlb: '测绘机构',
			            dwqch: v
			        })
			},
		}
	}
</script>
<style lang="scss" scoped>
</style>
