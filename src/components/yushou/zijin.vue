<template>
 <v-form ref="form" lazy-validation>
    <div class="modules-div">
            <v-card flat>
            <div class="bit-title"><bit-title title="业务"></bit-title></div>
                <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                            </v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </v-card>
        </div>
    <div class="modules-div">
        <v-card flat>
        <div class="bit-title"><bit-title title="项目"></bit-title></div>
       <v-card outlined >
            <v-card-text class="pa-2 pb-3 pt-1">
                <add-ress :edit="canEdit" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
                <v-row class="pa-0 ma-0">
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                </v-row>
            </v-card-text>
        </v-card>
        </v-card >
    </div>
    <div class="modules-div">
        <v-card flat>
        <div class="bit-title"><bit-title title="资金监管"></bit-title></div>
        <div class="modules-content" style="margin-bottom: 10px;">
                <v-card outlined>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行名称" v-model="data.jd_f.zjjgyhqch" auto-grow clearable disabled></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管银行账号" v-model="data.jd_f.jgzjzh" auto-grow clearable disabled></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监管协议编号" v-model="data.jd_f.jgxybh" auto-grow clearable disabled></bit-input></v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            <v-card-text class="pa-2 pb-3 pt-1">
                <span style="color: forestgreen;">
                    <p>*我公司承诺：与公积金中心、商业银行等机构合作按揭贷款业务时，购房人的按揭款由金融机构直接划到预售款缴款账户（托管账户）；承诺将购房人交纳的转为房款的定金、首付款、首期款、分期付款等各阶段购房款全部存入缴款账户（托管账户）；
                    承诺严格执行商品房预售资金监管各项规定，在本项目相应楼栋撤销预售资金监管前，依法依规使用预售资金。</p>
                </span>
            </v-card-text>
        </div>
        </v-card>
    </div>
</v-form>
</template>

<script>

import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import addRess from '@/components/address/index.vue';
export default {
    components: { addRess},
  name:"zijin",
  props: {
        canEdit:{
            type:Boolean,
            default:()=>{
                return false
            }
        },
		data: {
			type: Object,
			default: () => {
				return {};
			}
		},
		ywbh: {
			type: [String, Number],
			default: ''
		},
		ywdy: {
			type: Object,
			default: () => {
				return {};
			}
		}
	},
    data() {
		return {
			formRules,
			nameExit,
			grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
            jslbOpts:[
				{ text:'独建',value:'独建' },
				{ text:'联建',value:'联建' },
				{ text:'主建',value:'主建' },
				{ text:'从建',value:'从建' },
			],
            validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
		};
	},   
}
</script>

<style lang="scss" scoped>

</style>