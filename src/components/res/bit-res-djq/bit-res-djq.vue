<template>
	<v-row>
        <v-col :class="class_in" cols="12" sm="6" lg="4">
            <bit-select label="行政区划" v-model="djq.xzqhxh" :disabled="!isAdd"
                        :items="xzqhItems"  :rules="validateRules.NOEmpty"></bit-select>
        </v-col>
        <v-col :class="class_in" cols="12" sm="6" lg="4">
            <bit-input label="地籍区名称" v-model="djq.djqmc" :rules="validateRules.NOEmpty"
                       maxlength="100" :counter="100" :disabled="!ifEdit" clearable auto-grow></bit-input>
        </v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地籍区登记单元代码" v-model="djq.djqdjdydm" auto-grow disabled></bit-input>
		</v-col>
        <v-col :class="class_in" cols="12" sm="6" lg="4">
            <bit-input label="地籍区代码" v-model="djq.djqdm" :rules="validateRules.NOEmpty"
                       maxlength="20" :counter="20" :disabled="!ifEdit" clearable auto-grow></bit-input>
        </v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="街道办/乡镇" v-model="djq.jdb" :rules="validateRules.NOEmpty"
			maxlength="100" :counter="100" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地籍区面积" v-model="djq.djqmj" :rules="validateRules.mjRules" suffix="㎡"
			maxlength="10" :counter="10" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="界限(要素)代码" v-model="djq.djqjxdm" :rules="validateRules.NOEmpty"
			maxlength="10" :counter="10" :disabled="!ifEdit" clearable></bit-input>
		</v-col>

		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地籍区图元序号" v-model="djq.djqtyxh" :rules="validateRules.intMaxLength(10)"
			maxlength="10" :counter="10"  :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="地籍区图元编码" v-model="djq.djqtybm" :rules="validateRules.NOEmpty"
			maxlength="12" :counter="12" :disabled="!ifEdit" clearable auto-grow></bit-input>
		</v-col>
		<v-col :class="class_in" cols="12" sm="6" lg="4">
			<bit-input label="说明" v-model="djq.shm" :rules="validateRules.NOEmpty" auto-grow
			maxlength="50" :counter="50" :disabled="!ifEdit" clearable></bit-input>
		</v-col>
	</v-row>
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
			},
			data() {
				return {
					//校验规则
					validateRules: {
						...validateRules
					},
                    xzqhItems: []
				}
			},
			created() {
				console.log("公共宗地组件", this.djq)
				//初始化地籍子区数据
                zy_query('xzqh').then(res => {
					// console.log('初始化',res)
					// if(res && res.rows && res.rows.length>0){
					// 	this.xzqhItems = res.rows
					// }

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
			}
		}
</script>

<style lang="scss" scoped>
</style>
