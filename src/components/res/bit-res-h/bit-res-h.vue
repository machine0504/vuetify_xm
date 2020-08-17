<template>
	<div>
		<v-row>
			<!-- <v-col v-if="hideCols.indexOf('hxh') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="户序号" v-model="h.hxh" disabled></bit-input>
			</v-col> -->
			<v-col v-if="hideCols.indexOf('zhzl') == -1" :class="class_in" cols="12" sm="6" lg="4">
				<!-- 户从无到有，首次保存前的状态，前端可以编辑幢坐落，一旦保存，幢坐落不能编辑 -->
				<bit-select v-show="isFristSave" label="幢坐落" v-model="h.zxh" hint="必填" :items="zxhItems" item-text="zl" item-value="zxh"
				 :rules="validateRules.NOEmpty" @change="getQxf(h.zxh)"></bit-select>
				<bit-input v-show="!isFristSave" label="幢坐落" v-model="h.zhzl" hint="必填" auto-grow disabled></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('hdjdydm') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="户登记单元代码" v-model="h.hdjdydm" auto-grow disabled></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('fbm') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="房编码" v-model="h.fbm" auto-grow disabled></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('hh') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="户号" v-model="h.hh" hint="必填" :rules="validateRules.intMaxLength(4)" maxlength="4" :counter="4"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('qsc') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="起始层" v-model="h.qsc" hint="必填" :rules="validateRules.floorRules" maxlength="3" :counter="3"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('zhzhc') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="终止层" v-model="h.zhzhc" hint="必填" :rules="validateRules.floorRules" maxlength="3" :counter="3"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('mylc') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="名义层" v-model="h.mylc" hint="必填" :rules="validateRules.floorRules" maxlength="3" :counter="3"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('dy') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="单元" v-model="h.dy" hint="必填" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('fh') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="室号/部位" v-model="h.fh" hint="必填" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf(',zl') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="坐落" v-model="h.zl" auto-grow disabled></bit-input>
			</v-col>
			<!-- <v-col v-if="hideCols.indexOf('qxfmc') == -1" class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input label="建筑物状态" v-model="h.qxfmc" disabled></bit-input>
			</v-col> -->
			<v-col v-if="hideCols.indexOf('jzjg') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="建筑结构" v-model="h.jzjg" hint="必填" :items="$selectList.jzjg" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('ghyt') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="规划用途" v-model="h.ghyt" hint="必填" :items="$selectList.ghyt" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('fwlx') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="房屋类型" v-model="h.fwlx" hint="必填" :items="$selectList.fwlx" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('fwxz') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="房屋性质" v-model="h.fwxz" hint="必填" :items="$selectList.fwxz" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('hx') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="户型" v-model="h.hx" hint="必填" :items="$selectList.hx" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('hxjg') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="户型结构" hint="必填" v-model="h.hxjg" :items="$selectList.hxjg" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('mjdw') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="面积单位" v-model="h.mjdw" :items="$selectList.mjdw" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 disabled></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('jzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="建筑面积" v-model="h.jzmj" hint="必填" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('tnjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="套内建筑面积" v-model="h.tnjzmj" hint="必填" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('ftjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="分摊建筑面积" v-model="h.ftjzmj" hint="必填" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('dxbfjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="地下部分建筑面积" v-model="h.dxbfjzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"
				 :counter="10" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('qtjzmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="其他建筑面积" v-model="h.qtjzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"
				 :counter="10" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('ftxs') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="分摊系数" v-model="h.ftxs" hint="必填" :rules="validateRules.mjRules" maxlength="10" :counter="10" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('gytdmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="共有土地面积" v-model="h.gytdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"
				 :counter="10" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('fttdmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="分摊土地面积" v-model="h.fttdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"
				 :counter="10" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('dytdmj') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="独用土地面积" v-model="h.dytdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"
				 :counter="10" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<!-- 张老师说不要种类字段了 -->
			<!-- <v-col v-if="hideCols.indexOf('zhl') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="种类" v-model="h.zhl" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col> -->
			<v-col v-if="hideCols.indexOf('chx') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-select label="朝向" v-model="h.chx" :items="$selectList.cx" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col v-if="hideCols.indexOf('jsh') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="间数" v-model="h.jsh" hint="必填" :rules="validateRules.intRules" maxlength="6" :counter="6" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col v-if="hideCols.indexOf('shm') == -1" class="py-0" cols="12" sm="6" lg="4">
				<bit-input label="说明" v-model="h.shm" auto-grow maxlength="50" :counter="50"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
		</v-row>
		<div v-if="h.hxh" class="page-apply pa-4">
			<div class="modules-div">
				<div class="modules-content">
					<div class="zj-title"><span>房产分户图:</span></div>
					<bit-res-upload :display="false" :ywbh="ywbh" :wjxh="1630" :wjmc="fcfht" :zyid="h.hxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
			</div>
		</div>
	</div>
	
</template>
<script>
	import validateRules from '@/common/validate-rules.js'
	export default {
		props: {
			h: {
				type: Object,
				default: () => ({})
			},
			//户从无到有，首次保存前的状态可以，一旦保存，幢坐落不能改变
			isFristSave: {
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
			hideCols: {
				type: String,
				default: ""
			},
			zxhItems: {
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
				fcfht:'房产分户图',
				zylx:'h'
			}
		},
		created() {
			// console.log("公共户组件", this.h)
		},
		methods: {
			getQxf(zxh) {
				for (let i = 0; i < this.zxhItems.length; i++) {
					if (zxh == this.zxhItems[i].zxh) {
						this.h.qxfmc = this.zxhItems[i].qxfmc
						break;
					}
				}
			},
		}
	}
</script>
<style lang="scss" scoped>
</style>
