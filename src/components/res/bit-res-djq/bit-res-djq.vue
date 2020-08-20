<template>
	<div>
		<v-row>
			<v-col :class="class_in" cols="12" sm="6" lg="4"  @click="dia.text = !dia.text">
				<bit-select required label="行政区划" v-model="djq.xzqhxh" :disabled="!isAdd"
				:items="xzqhItems" readonly :rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="地籍区名称" v-model="djq.djqmc" :rules="validateRules.NOEmpty"
						   maxlength="100" :counter="100" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区登记单元代码" v-model="djq.djqdjdydm" auto-grow disabled></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="地籍区代码" v-model="djq.djqdm" :rules="[...validateRules.onlyNum,...validateRules.length(3)]" 
						   maxlength="3" :counter="3" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="街道办/乡镇" v-model="djq.jdb" :rules="validateRules.NOEmpty"
				maxlength="100" :counter="100" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input required label="地籍区面积" v-model="djq.djqmj" :rules="validateRules.mjRules" suffix="㎡"
				maxlength="10" :counter="10" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区界线(要素)代码" v-model="djq.djqjxdm" auto-grow
				maxlength="10" :counter="10" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<!-- <v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区界线类型" v-model="djq.djqjxlx"
				maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区界线性质" v-model="djq.djqjxxz"
				maxlength="15" :counter="15" :disabled="!ifEdit" clearable></bit-input>
			</v-col> -->
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区界线说明" v-model="djq.djqjxsm" auto-grow
				maxlength="20" :counter="20" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区图元序号" v-model="djq.djqtyxh" :rules="validateRules.intMaxLengthNull(10)"
				maxlength="10" :counter="10"  :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区图元编码" v-model="djq.djqtybm" 
				maxlength="12" :counter="12" :disabled="!ifEdit" clearable auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="地籍区文件名称" v-model="djq.djqwjmc" auto-grow
				maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
			<v-col :class="class_in" cols="12" sm="6" lg="4">
				<bit-input label="说明" v-model="djq.shm" auto-grow
				maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
			</v-col>
		</v-row>
		<div v-if="djq.djqxh" class="page-apply pa-4">
			<div class="modules-div">
				<div class="modules-content">
					<div class="zj-title"><span>地籍区矢量图:</span></div>
					<bit-res-upload v-model="djq.djqslt" :display="false" :ywbh="ywbh" :wjxh="1624" :wjmc="djqslt" :zyid="djq.djqxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
				<div class="modules-content">
					<div class="zj-title"><span>地籍区影像图:</span></div>
					<bit-res-upload v-model="djq.djqyxt" :display="false" :ywbh="ywbh" :wjxh="1625" :wjmc="djqyxt" :zyid="djq.djqxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
			</div>
		</div>
		<bit-res-xzqh :ifEdit="isAdd"  @getXzqh="getXzqhM" :dialog="dia"></bit-res-xzqh>
	</div>
</template>

<script>
	import validateRules from '@/common/validate-rules'
	import { zy_querybycjrdwmc_all,zy_query } from '@/apis/ctt-yw/zy.js'
	export default {
			props: {
				djq: {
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
                    xzqhItems: [],
					djqslt:'地籍区矢量图',
					djqyxt:'地籍区影像图',
					zylx:'djq',
					dia:{
						text:false
					},
					obj: {
						lxs:"",
						lxshi:"",
						lxqx:"",
					},
				}
			},
			created() {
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
				getXzqhM(xzqh) {
				    this.djq.xzqhxh = xzqh.xzqhxh;
				},
			}
		}
</script>

<style lang="scss" scoped>
</style>
