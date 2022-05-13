<template>
	<div>
		<v-row>
			<!-- <v-col v-show="isAdd" :class="class_in" cols="12" sm="6" lg="4" @click="dia.text = !dia.text">
			   <bit-select required label="行政区划" v-model="zh1.xzqhxh" :items="$CT.xzqhItems"
				tem-text="text" item-value="value" readonly :rules="validateRules.NOEmpty"></bit-select>
			</v-col> -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select v-show="isAdd" label="宗地坐落" v-model="zh1.zdxh" item-text="zl" item-value="zdxh" :rules="validateRules.NOEmpty"
				 :items="zdxhItems"></bit-select>
				<bit-input v-show="!isAdd" label="宗地坐落" v-model="zh1.zdzl" auto-grow disabled></bit-input>
			</v-col> -->
			<!-- 幢和户登记单元代码生成依赖于宗地登记单元代码 -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="宗地登记单元代码" v-model="zh1.zddjdydm" :rules="[...validateRules.NOEmpty,...validateRules.onlyNumberAndLetters,...validateRules.length(19)]" maxlength="19" :counter="19" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4" v-if="(showJsxm && zh1.jsxmxh) || isAdd">
				<!-- 从无到有，首次保存前的状态，前端可以选择项目，一旦保存，项目不能编辑 -->
				<!-- <bit-select required label="建设项目" v-model="zh1.jsxmxh"  :items="jsxmItems" item-text="xmmc" item-value="xh" 
				:disabled="!ifEdit" :rules="validateRules.NOEmpty"></bit-select> -->
				<!-- <div class="input-container" ref="inputRef"> -->
					<v-autocomplete
						no-data-text='暂无匹配数据'
						ref="input"
						class="bit-input-com bit-required input-container"
						prefix="建设项目"
					    v-model="zh1.jsxmxh"
						:items="jsxmItems"
						item-text="xmmc"
						item-value="xh"
						clearable
						placeholder="请输入建设项目名称"
						:rules="validateRules.NOEmpty" 
						auto-grow 
						:disabled="!ifEdit"></v-autocomplete>
				<!-- </div> -->
				
			</v-col>
			<!-- 所有权人新字段 -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<!-- 判断是开发企业的话 -->
				<template v-if="grInfo.dqdwlb == '开发企业'">
					<bit-input required label="所有权人序号" v-model="zh1.syqr" v-show="false" auto-grow disabled></bit-input>
					<bit-input required label="所有权人" v-model="zh1.syqrmc" auto-grow disabled></bit-input>
				</template>
				<template v-else>
					<bit-autocomplete required v-show="isAdd || isChange" label="所有权人" v-model="zh1.syqr" select :items="dwQuery" :text="zh1.syqrmc"
					 item-text="dwqch" item-value="dwxh" :rules="validateRules.NOEmpty" auto-grow></bit-autocomplete>
					<bit-input required v-show="!(isAdd || isChange)" label="所有权人" v-model="zh1.syqrmc" auto-grow disabled></bit-input>
				</template>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<template v-if="grInfo.dqdwlb == '测绘企业' ">
					<bit-input required label="测绘单位全称" v-model="zh1.chdwmc" maxlength="20" :counter="20" clearable
					 auto-grow disabled></bit-input>
				</template>
				<template v-else>
					<bit-input required label="测绘单位全称" v-model="zh1.chdwmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
					 auto-grow :disabled="!ifEdit"></bit-input>
					<!-- <bit-autocomplete label="测绘单位全称" v-model="zh1.chdwmc" :items="dwQuery" :text="zh1.chdwmc"
					item-text="dwqch" item-value="dwqch" clearable :rules="validateRules.NOEmpty" :disabled="!(isAdd || isChange)" auto-grow></bit-autocomplete> -->
				</template>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<!-- <bit-select label="建筑物状态" v-model="zh1.jzhwzht" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				:items="$selectList.jzwzt" :disabled="!ifEdit"></bit-select> -->
				<bit-select required label="建筑物状态" v-model="zh1.jzhwzht" item-text="dicvalue" item-value="dickey" :items="tempSelectList.jzwzt" :disabled="!isAdd"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<!-- 示例：990101101102GA00001F00050000 -->
				<bit-input label="幢登记单元代码" hint="保存后自动回显" v-model="zh1.zhdjdydm" disabled auto-grow></bit-input>
				<!-- <bit-input required label="幢登记单元代码" v-model="zh1.zhdjdydm" :rules="[...validateRules.NOEmpty,...validateRules.length(28)]" maxlength="28" :counter="28" clearable
				 :disabled="!ifEdit" auto-grow></bit-input> -->
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="幢编码" hint="保存后自动回显" v-model="zh1.zhbm" disabled auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="坐落" hint="保存后自动回显" v-model="zh1.zl" maxlength="100" :counter="100" clearable auto-grow :disabled="!isChange || isAdd"></bit-input>
			</v-col>
			<!-- 序号等字段，暂时不对外显示 -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="幢序号" v-model="zh1.zxh" disabled></bit-input>
			</v-col> -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="项目名称" v-model="zh1.xmmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit" auto-grow></bit-input>
			</v-col> -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="建筑物名称" v-model="zh1.jzwmc" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit" auto-grow></bit-input>
			</v-col> -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="楼序号" v-model="zh1.lxh" :rules="validateRules.intMaxLength(4)" maxlength="4" :counter="4" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col> -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="楼编码" v-model="zh1.lbm" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="路街巷" v-model="zh1.ljx" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="小区/院号" v-model="zh1.xqyh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="楼号" v-model="zh1.lh" :rules="validateRules.NOEmpty" maxlength="20" :counter="20" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="面积单位" v-model="zh1.mjdw" :items="$selectList.mjdw" item-text="dickey" item-value="dickey" :rules="validateRules.NOEmpty"
				 disabled></bit-select>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="总层数" v-model="zh1.zcs" :rules="validateRules.intRules" maxlength="3" :counter="3" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="地上层数" v-model="zh1.dscs" :rules="validateRules.intRules" maxlength="3" :counter="3" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="地下层数" v-model="zh1.dxcs" :rules="validateRules.intRules" maxlength="3" :counter="3" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<!-- 建成年代：张老师说不要了 -->
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-date label="建成年代" v-model="zh1.jcnd" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="建筑面积" v-model="zh1.jzmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="地上面积" v-model="zh1.dsmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="地下面积" v-model="zh1.dxmj" :rules="validateRules.mjRules" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="建筑物高度" v-model="zh1.jzwgd" :rules="validateRules.mjRules" suffix="m" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="地下深度" v-model="zh1.dxsd" :rules="validateRules.mjRules" suffix="m" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="其他面积" v-model="zh1.qtmj" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-date required label="竣工日期" v-model="zh1.jgrq" :rules="validateRules.NOEmpty" :disabled="!ifEdit"></bit-date>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="建筑结构" v-model="zh1.jzjg1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
				 :items="$selectList.jzjg" :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<!-- <bit-select required label="规划用途" v-model="zh1.ghyt1" :rules="validateRules.NOEmpty" item-text="dickey" item-value="dickey"
				 :items="$selectList.ghyt" :disabled="!ifEdit"></bit-select> -->
				<bit-input required auto-grow label="规划用途" v-model="zh1.ghyt1" :rules="validateRules.NOEmpty" maxlength="30" :counter="30" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required auto-grow label="总套数" v-model="zh1.zts" :rules="validateRules.intRules" maxlength="6" :counter="6" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="幢占地面积" v-model="zh1.zzdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="幢用地面积" v-model="zh1.zydmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="分摊系数" v-model="zh1.ftxs" :rules="validateRules.mjRulesCanNull" maxlength="10" :counter="10" clearable
				 :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="共有土地面积" v-model="zh1.gytdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input  label="分摊土地面积" v-model="zh1.fttdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input  label="独用土地面积" v-model="zh1.dytdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" :counter="10"
				 clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="要素代码" v-model="zh1.ysdm" maxlength="10" :counter="10" clearable
				:disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="幢图元序号" v-model="zh1.ztyxh" maxlength="10" :counter="10"
				:rules="validateRules.intMaxLengthNull(10)" clearable :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="幢图元编码" v-model="zh1.ztybm" maxlength="50" :counter="50" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="幢文件名称" v-model="zh1.zwjmc" maxlength="50" :counter="50" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-select required label="是否有电梯" v-model="zh1.sfydt" :rules="validateRules.NOEmpty" :items="$selectList.boolean" item-text="dickey"
				 item-value="dicvalue" :disabled="!ifEdit"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="说明" v-model="zh1.shm" maxlength="50" :counter="50" clearable
				 auto-grow :disabled="!ifEdit"></bit-input>
			</v-col>
		</v-row>
		<!-- <div v-if="zh1.zxh" class="page-apply pa-4">
			<div class="modules-div">
				<div class="modules-content">
					<div class="zj-title"><span>幢矢量图:</span></div>
					<bit-res-upload v-model="zh1.zslt" :display="false" :ywbh="ywbh" :wjxh="1628" :wjmc="zslt" :zyid="zh1.zxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
				<div class="modules-content">
					<div class="zj-title"><span>幢影像图:</span></div>
					<bit-res-upload v-model="zh1.zyxt" :display="false" :ywbh="ywbh" :wjxh="1629" :wjmc="zyxt" :zyid="zh1.zxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
			</div>
		</div> -->
		<!-- <bit-res-xzqh :ifEdit="isAdd"  @getXzqh="getXzqhM" :dialog="dia"></bit-res-xzqh> -->
	</div>

</template>
<script>
	import validateRules from '@/common/validate-rules'
	import { zy_query } from '@/apis/ctt-yw/zy.js'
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
			isChange: {
				type: Boolean,
				default: false
			},
			ifEdit: {
				type: Boolean,
				default: false
			},
			showJsxm: {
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
			jsxmItems: {
				type: Array,
				default: function() {
					return []
				}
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
				dtItems: [{
						text: '有',
						value: 1,
					},
					{
						text: '无',
						value: 0,
					}
				],
				grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
				zslt:'幢矢量图',
				zyxt:'幢影像图',
				zylx:'zh',
				dia:{
					text:false
				},
				tempSelectList:JSON.parse(this.$bit.storage.getItem('tempSelectList')),
			}
		},
		created() {
			console.log("公共幢组件", this.zh1)
			if ((this.grInfo.dqdwlb == '开发企业' || this.grInfo.dqdwlb == '体验用户' || this.grInfo.dqdwlb == '研发人员') && this.isAdd) { //开发企业时，默认所有权人为自己
				if(!this.zh1.syqr && !this.zh1.syqrmc){
					this.zh1.syqr = this.grInfo.dwinfo.dwxh;
					this.zh1.syqrmc = this.grInfo.dwinfo.dwqch;
				}
			}
			if (this.grInfo.dqdwlb == '测绘企业' && this.isAdd) { //测绘企业时，默认测绘机构为自己
				this.zh1.chdwmc = this.grInfo.dwinfo.dwqch;
			}
			console.log(this.jsxmItems)
		},
		methods: {
			dwQuery(v) {
				return this.$http.post("/organization/query", {
					dwqch: v
				})
			},
			// jsxmItems(v) {
			// 	return this.$http.post("/businesszy/jsxm/querybycjrdwmc", {
			// 		query: {
			// 			issfyx: "1",
			// 			xmmc: v,
			// 		}
			// 	}).then(res=>{
			// 		return res.rows
			// 	})
			// },
			kfdwQuery(v) {
				return this.$http.post("businesszy/queryByDwlb", {
					dwlb: '开发企业',
					dwqch: v
				})
			},
			chdwQuery(v) {
				return this.$http.post("businesszy/queryByDwlb", {
					dwlb: '测绘机构',
					dwqch: v
				})
			},
			getXzqhM(xzqh) {
			    this.zh1.xzqhxh = xzqh.xzqhxh;
			},
		}
	}
</script>
<style lang="scss" scoped>
.input-container {
	position: relative;
	padding: 0;
	margin-bottom: 2px;
}
</style>