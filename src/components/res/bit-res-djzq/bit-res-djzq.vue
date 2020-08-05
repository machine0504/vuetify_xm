<template>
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
                       v-model="djzq.jfcmj"
                       :rules="validateRules.mjRules"
                       suffix="㎡"
                       maxlength="10"
                       :counter="10"
                       :disabled="!ifEdit"
                       clearable></bit-input>
        </v-col>
       <!-- <v-col :class="class_in"
               cols="12"
               sm="6"
               lg="4">
            <bit-input label="界限(要素)代码"
                       v-model="djzq.jfcjxdm"
                       :rules="validateRules.NOEmpty"
                       maxlength="10"
                       :counter="10"
                       :disabled="!ifEdit"
                       clearable></bit-input>
        </v-col> -->

        <!-- <v-col :class="class_in"
               cols="12"
               sm="6"
               lg="4">
            <bit-input label="地籍区图元序号"
                       v-model="djzq.jfctyxh"
                       :rules="validateRules.intMaxLength(10)"
                       maxlength="10"
                       :counter="10"
                       :disabled="!ifEdit"
                       clearable
                       auto-grow></bit-input>
        </v-col> -->
        <!-- <v-col :class="class_in"
               cols="12"
               sm="6"
               lg="4">
            <bit-input label="地籍区图元编码"
                       v-model="djzq.jfctybm"
                       :rules="validateRules.NOEmpty"
                       maxlength="12"
                       :counter="12"
                       :disabled="!ifEdit"
                       clearable
                       auto-grow></bit-input>
        </v-col> -->
        <v-col :class="class_in"
               cols="12"
               sm="6"
               lg="4">
            <bit-input label="说明"
                       v-model="djzq.shm"
                       :rules="validateRules.NOEmpty"
                       auto-grow
                       maxlength="50"
                       :counter="50"
                       :disabled="!ifEdit"
                       clearable></bit-input>
        </v-col>
    </v-row>
</template>

<script>
import validateRules from '@/common/validate-rules'
import {zy_querybycjrdwmc_all} from '@/apis/ctt-yw/zy.js'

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
    },
    data() {
        return {
            //校验规则
            validateRules: {
                ...validateRules
            },
            djqItems: []
        }
    },
    created() {
        console.log("公共宗地组件", this.djzq)
        //初始化地籍子区数据
        zy_querybycjrdwmc_all('djq').then(res => {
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
