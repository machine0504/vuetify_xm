<template>
	<div>
		<v-row>
			<!-- 先放开测试没有问题了,隐藏 -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="宗地序号" v-model="zd.zdxh" disabled></bit-input>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="地籍子区名称" v-model="zd.djzqxh" :disabled="!isAdd"
				:items="djzqxhItems"  item-text="djzqmc" item-value="djzqxh" :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="宗地登记单元代码" v-model="zd.zddjdydm" auto-grow disabled></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="宗地代码" v-model="zd.zddm" auto-grow disabled></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="宗地特征码1" v-model="zd.zdtzm1" :items="$selectList.zdtzm1" 
				:disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="宗地特征码2" v-model="zd.zdtzm" :items="$selectList.zdtzm" 
				:disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="路街巷" v-model="zd.ljx" :rules="validateRules.NOEmpty"
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="小区/院号" v-model="zd.xqyh" :rules="validateRules.NOEmpty"
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="坐落" v-model="zd.zl" disabled auto-grow></bit-input>
				<!-- <bit-input label="坐落" v-model="zd.zl" :rules="validateRules.NOEmpty"
				maxlength="100" :counter="100" :disabled="!ifEdit" clearable auto-grow></bit-input> -->
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="东至" v-model="zd.dz" :rules="validateRules.NOEmpty" auto-grow
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="西至" v-model="zd.xz" :rules="validateRules.NOEmpty" auto-grow
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="南至" v-model="zd.nz" :rules="validateRules.NOEmpty"
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="北至" v-model="zd.bz" :rules="validateRules.NOEmpty"
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="面积单位" v-model="zd.mjdw" :items="$selectList.mjdw" 
				disabled item-text="dickey" item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="宗地面积" v-model="zd.zdmj" :rules="validateRules.mjRules" suffix="㎡"
				maxlength="10" :counter="10" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="宗地用途" v-model="zd.tdyt" :items="$selectList.zdyt" 
				:disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="土地等级" v-model="zd.tddj" :items="$selectList.tddj" 
				:disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="建筑总面积" v-model="zd.jzzmj" :rules="validateRules.mjRules" suffix="㎡"
				maxlength="10" :counter="10" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="容积率" v-model="zd.rjl" :rules="validateRules.float2Rules"
				maxlength="5" :counter="5" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="建筑密度" v-model="zd.jzmd" :rules="validateRules.floatRules"
				maxlength="5" :counter="5" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="建筑限高" v-model="zd.jzxg" :rules="validateRules.float2Rules"
				maxlength="5" :counter="5" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="要素代码" v-model="zd.ysdm" 
				maxlength="10" :counter="10" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="图幅号" v-model="zd.tfh" 
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="宗地图元序号" v-model="zd.zdtyxh" :rules="validateRules.intMaxLengthNull(10)"
				maxlength="10" :counter="10"  :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="宗地图元编码" v-model="zd.zdtybm" 
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="宗地文件名称" v-model="zd.zdwjmc" auto-grow
				maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="说明" v-model="zd.shm" auto-grow
				maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
		</v-row>
		<div v-if="zd.zdxh" class="page-apply pa-4">
			<div class="modules-div">
				<div class="modules-content">
					<div class="zj-title"><span>宗地矢量图:</span></div>
					<bit-res-upload v-model="zd.zdslt" :display="false" :ywbh="ywbh" :wjxh="1609" :wjmc="zdslt" :zyid="zd.zdxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
				<div class="modules-content">
					<div class="zj-title"><span>宗地影像图:</span></div>
					<bit-res-upload v-model="zd.zdyxt" :display="false" :ywbh="ywbh" :wjxh="1610" :wjmc="zdyxt" :zyid="zd.zdxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
			</div>
		</div>
	</div>
	<!-- 上传资料 -->
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import { zy_querybycjrdwmc_all, zy_query } from '@/apis/ctt-yw/zy.js'
	export default {
			props: {
				zd: {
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
					djzqxhItems: [],
					zdslt:'宗地矢量图',
					zdyxt:'宗地影像图',
					zylx:'zd'
				}
			},
			created() {
				console.log("公共宗地组件", this.zd)
				//初始化地籍子区数据
				zy_query('djzq').then(res => {
					console.log('初始化',res)
					if(res && res.rows && res.rows.length>0){
						this.djzqxhItems = res.rows
					}
				})
			}
		}
</script>

<style lang="scss" scoped>
</style>
