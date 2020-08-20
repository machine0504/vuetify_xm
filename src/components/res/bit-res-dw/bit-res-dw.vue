<template>
	<div>
	<v-row class="pa-0 ma-0">
		<!-- 单位信息 -->
		<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-autocomplete v-show="isAdd" label="父级单位名称" :disabled="!ifEdit" v-model="dw.fjdwxh" select :items="autocompleteQuery" :text="dw.fjdwqch"
							 item-text="dwqch" item-value="dwxh" clearable  auto-grow></bit-autocomplete>
			<bit-input v-show="!isAdd" label="父级单位名称" v-model="dw.fjdwqch" disabled auto-grow></bit-input>				 
		</v-col> -->
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4" @click="dia.text = !dia.text">
			<!-- <bit-input label="行政区划代码" :disabled="!ifEdit" v-model="dw.xzqhxh" 
			 maxlength="6" :counter="6" clearable auto-grow ></bit-input> -->
			 <bit-select required label="行政区划" v-model="dw.xzqhxh" :disabled="!ifEdit"
			 :items="xzqhItems" readonly :rules="validateRules.NOEmpty"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required label="单位类别" :disabled="!ifEdit" v-model="dw.dwlb"   item-text="dickey"
			 item-value="dickey" :rules="validateRules.NOEmpty" :items="$selectList.dwlx"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="单位全称" :disabled="!ifEdit" v-model="dw.dwqch" :rules="validateRules.NOEmpty"
			 maxlength="50" :counter="50" clearable auto-grow ></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select required label="证件类别" :disabled="!ifEdit" v-model="dw.zjlb"   item-text="dickey"
			 item-value="dicvalue" :rules="validateRules.NOEmpty" :items="$selectList.orgzjlb"></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input required label="证件号码" :disabled="!ifEdit" v-model="dw.zjhm" maxlength="50" :rules="validateRules.NOEmpty"
			 :counter="50" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="角色" :disabled="!ifEdit" v-model="dw.js" maxlength="50"
			 :counter="50" clearable auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-select v-model="dw.sshy" :disabled="!ifEdit" item-text="dickey" item-value="dickey" :items="$selectList.sshy" label="所属行业"
			 clearable></bit-select>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="发证机关" :disabled="!ifEdit" v-model="dw.fzjg" maxlength="50" :counter="50"
			 auto-grow></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-model="dw.zzzjqc" maxlength="50" :counter="50" label="资质证件全称" :disabled="!ifEdit" clearable auto-grow ></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input v-model="dw.zzzjhm" maxlength="50" :counter="50" label="资质证件号码" :disabled="!ifEdit" clearable auto-grow ></bit-input>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-date required label="资质生效日期" placeholder="未获取到值" v-model="dw.zzsx1rq" :rules="validateRules.dateIsBefore(dw.zzsx2rq)" :disabled="!ifEdit"></bit-date>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-date required label="资质失效日期" placeholder="未获取到值" v-model="dw.zzsx2rq" :rules="validateRules.dateIsAfter(dw.zzsx1rq)" :disabled="!ifEdit"></bit-date>
		</v-col>
		<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
			<bit-input label="说明" :disabled="!ifEdit" v-model="dw.shm"  maxlength="100" :counter="100" clearable auto-grow ></bit-input>
		</v-col>
		<!-- 联系信息 -->
		<v-row v-for="(lxObj,j) in dw.lx" :key="j" class="pa-0 ma-0">
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.gddhhm" :disabled="!ifEdit" maxlength="15" :counter="15" label="固定电话" clearable  :rules="validateRules.fixedPhoneRules"></bit-input>
			</v-col>
			<v-col class="py-0" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.yddhhm" :disabled="!ifEdit" maxlength="11" :counter="11" label="移动电话" clearable :rules="validateRules.mobileRules"  outlined dense></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.qqh" :disabled="!ifEdit" maxlength="20" :counter="20" label="QQ号" clearable :rules="validateRules.intRules" ></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.wxh" :disabled="!ifEdit" maxlength="50" :counter="50" label="微信号" clearable :rules="validateRules.NOEmpty" ></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.yx" :disabled="!ifEdit" maxlength="50" :counter="50" label="邮箱" clearable :rules="validateRules.emailRules" ></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxs" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxs(lxObj)" label="省"
				 clearable :rules="validateRules.NOEmpty" ></bit-select>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxshi" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxshi(lxObj)" label="市"
				 clearable :rules="validateRules.NOEmpty" ></bit-select>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-select required v-model="lxObj.lxqx" :disabled="!ifEdit" item-text="dickey" item-value="dicvalue" :items="$ctt_computed_lxqx(lxObj)" label="区县"
				 clearable :rules="validateRules.NOEmpty" ></bit-select>
			</v-col>
			<!-- <v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input v-model="lxObj.lxgj" :disabled="!ifEdit" maxlength="20" :counter="20" label="国家" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
			</v-col> -->
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.lxjdb" :disabled="!ifEdit" maxlength="50" :counter="50" label="街道办" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input v-model="lxObj.sq" :disabled="!ifEdit" maxlength="50" :counter="50" label="社区（街坊）" clearable auto-grow></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required v-model="lxObj.lxxxdz" :disabled="!ifEdit" maxlength="100" :counter="100" label="详细地址" clearable :rules="validateRules.NOEmpty" auto-grow></bit-input>
			</v-col>
			<v-col class="pa-0 px-2" cols="12" sm="6" lg="4">
				<bit-input required auto-grow v-model="lxObj.yzbm" :disabled="!ifEdit" maxlength="6" :counter="6" label="邮政编码" clearable :rules="validateRules.postcodeRules"></bit-input>
			</v-col>
		</v-row>
		
	</v-row>
	<bit-res-xzqh :ifEdit="ifEdit" @getXzqh="getXzqhM" :dialog="dia"></bit-res-xzqh>
	</div>
</template>
<script>
	import validateRules from '@/common/validate-rules'
	import { zy_query } from '@/apis/ctt-yw/zy.js'
	export default {
		props: {
			dw: {
				type: Object,
				default: () => ({})
			},
			//单位新建填写开发单位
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
			}
		},
		data() {
			return {
				//校验规则
				validateRules: {
					...validateRules
				},
				ywxh: null,
				xzqhItems: [],
				dia:{
					text:false
				},
			}
		},
		created() {
			console.log("公共户组件", this.dw)
			//初始化地籍子区数据
			zy_query('xzqh').then(res => {
				console.log('查询行政区区划', res)
				let result = []
				for (let item of res.rows) {
					let text = item.qxmc
					if (item.sh2mc) {
						text = item.sh2mc + '-' + text
					}
					if (item.sh1mc) {
						text = item.sh1mc + '-' + text
					}
					result.push({
						value: item.xzqhxh,
						text: text
					})
				}
				this.xzqhItems = result
			})
		},
		methods: {
			autocompleteQuery(v){
			    return this.$http.post("/organization/query", {
			            dwqch: v
			        })
			},
			getXzqhM(xzqh) {
				this.dw.xzqhxh = xzqh.xzqhxh;
			},
		}
	}
</script>
<style lang="scss" scoped>
</style>
