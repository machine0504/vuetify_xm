<template>
	<div>
		<v-row>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-select label="地籍区"
							v-model="djzq.djqxh"
							:disabled="!isAdd"
							item-text="djqmc"
							item-value="djqxh"
							:items="djqItems"
							:rules="validateRules.NOEmpty"></bit-select>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区名称"
						   required
						   v-model="djzq.djzqmc"
						   :rules="validateRules.NOEmpty"
						   maxlength="100"
						   :counter="100"
						   :disabled="!ifEdit"
						   clearable
						   auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区登记单元代码"
						   v-model="djzq.djzqdjdydm"
						   auto-grow
						   disabled></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区代码"
						   required
						   v-model="djzq.jfcdm"
						   :rules="[...validateRules.onlyNum,...validateRules.length(3)]"
						   maxlength="3"
						   :counter="3"
						   :disabled="!ifEdit"
						   clearable
						   auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="社区（街坊）/村组"
						   required
						   v-model="djzq.sq"
						   :rules="validateRules.NOEmpty"
						   maxlength="100"
						   :counter="100"
						   :disabled="!ifEdit"
						   clearable
						   auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区面积"
				           required
						   auto-grow
						   v-model="djzq.jfcmj"
						   :rules="validateRules.mjRules"
						   suffix="㎡"
						   maxlength="10"
						   :counter="10"
						   :disabled="!ifEdit"
						   clearable></bit-input>
			</v-col>
		   <v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区界限(要素)代码"
						   v-model="djzq.jfcjxdm"
						   maxlength="10"
						   :counter="10"
						   :disabled="!ifEdit"
						   auto-grow
						   clearable></bit-input>
			</v-col>
			<!-- <v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区界线类型"
						   v-model="djzq.jfcjxlx"
						   maxlength="10"
						   :counter="10"
						   :disabled="!ifEdit"
						   clearable
						   auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区界线性质"
						   v-model="djzq.jfcjxxz"
						   maxlength="10"
						   :counter="10"
						   :disabled="!ifEdit"
						   clearable
						   auto-grow></bit-input>
			</v-col> -->
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区界线说明"
						   v-model="djzq.jfcjxsm"
						   auto-grow
						   maxlength="50"
						   :counter="50"
						   :disabled="!ifEdit"
						   clearable></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍区图元序号"
						   v-model="djzq.jfctyxh"
						   :rules="validateRules.intMaxLengthNull(10)"
						   maxlength="10"
						   :counter="10"
						   :disabled="!ifEdit"
						   clearable
						   auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍区图元编码"
						   v-model="djzq.jfctybm"
						   maxlength="12"
						   :counter="12"
						   :disabled="!ifEdit"
						   clearable
						   auto-grow></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="地籍子区文件名称"
						   v-model="djzq.jfcwjmc"
						   auto-grow
						   maxlength="50"
						   :counter="50"
						   :disabled="!ifEdit"
						   clearable></bit-input>
			</v-col>
			<v-col :class="class_in"
				   cols="12"
				   sm="6"
				   lg="4">
				<bit-input label="说明"
						   v-model="djzq.shm"
						   auto-grow
						   maxlength="50"
						   :counter="50"
						   :disabled="!ifEdit"
						   clearable></bit-input>
			</v-col>
		</v-row>
		<div v-if="djzq.djzqxh" class="page-apply pa-4">
			<div class="modules-div">
				<div class="modules-content">
					<div class="zj-title"><span>地籍子区矢量图:</span></div>
					<bit-res-upload v-model="djzq.jfcslt" :display="false" :ywbh="ywbh" :wjxh="1626" :wjmc="jfcslt" :zyid="djzq.djzqxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
				<div class="modules-content">
					<div class="zj-title"><span>地籍子区影像图:</span></div>
					<bit-res-upload v-model="djzq.jfcyxt" :display="false" :ywbh="ywbh" :wjxh="1627" :wjmc="jfcyxt" :zyid="djzq.djzqxh" :zylx="zylx" :uploadUnable="ifEdit"></bit-res-upload>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import validateRules from '@/common/validate-rules'
import {zy_querybycjrdwmc_all,zy_query} from '@/apis/ctt-yw/zy.js'

export default {
    props: {
        djzq: {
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
            djqItems: [],
			jfcslt:'地籍子区矢量图',
			jfcyxt:'地籍子区影像图',
			zylx:'djzq'
        }
    },
    created() {
        console.log("公共地籍子区组件", this.djzq)
        //初始化地籍子区数据
        zy_query('djq').then(res => {
            console.log('初始化', res)
            if (res && res.rows && res.rows.length > 0) {
                this.djqItems = res.rows
            }
        })
    }
}
</script>

<style lang="scss"
       scoped>
</style>
