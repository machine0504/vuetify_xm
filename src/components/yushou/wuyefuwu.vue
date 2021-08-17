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
            <div class="bit-title" v-if='false'><bit-title title="项目"></bit-title></div>
                <v-card outlined v-if='false'>
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <add-ress :edit="canEdit" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            <div class="bit-title"><bit-title title="物业服务企业"></bit-title></div>
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否实行前期物业管理" :disabled="!canEdit" v-model="qqwygl" :items="iswuye" item-text="text" item-value="value"></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业全称"  :disabled="!canEdit" v-model="wyfwqy.dwqch" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业信用代码" :disabled="!canEdit"   v-model="wyfwqy.zjhm" auto-grow clearable></bit-input></v-col>
                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业星级" :disabled="!canEdit"   auto-grow clearable></bit-input></v-col>
                              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业费用（元/平米）" suffix="万元" :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业选聘单位" :disabled="!canEdit"  v-model="wyxpqy.dwqch" auto-grow clearable></bit-input></v-col> -->
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案部门" :disabled="!canEdit"  v-model="wybabm.dwqch" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务企业备案编号"  :disabled="!canEdit" v-model="wyfwqy.wyfwqybabh" @change="wybabmChangeFn($event,wyfwqy.wyfwqybabh)" auto-grow clearable></bit-input></v-col>
						</v-row>
                    </v-card-text>
                </v-card>
        </div>
        <div class="modules-div">
            <div class="bit-title"><bit-title title="物业服务坐落"></bit-title></div>
            <div style="margin-top: 10px;" v-for="(wyfw, index) in data.jd_f.zhlist" :key="'indexjd_' + index">
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="wyfw.lh" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="wyfw.zl" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房坐落" :disabled="!canEdit"  v-model="wyfw.wyyfzl" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房面积（平米）" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="wyfw.wyyfmj" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业服务用房坐落" :disabled="!canEdit" v-model="wyfw.lswyyfzl" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="临时物业服务用房面积（平米）" :disabled="!canEdit" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"   v-model="wyfw.lswyyfmj" auto-grow clearable></bit-input></v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
            </div>
        </div>
</v-form>
</template>

<script>

import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import addRess from '@/components/address/index.vue';
export default {
    components: { addRess},
  name:"wuyefuwu",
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
        wyfwqy: {
			type: Object,
			default: () => {
				return {};
			}
		},
        wybabm: {
			type: Object,
			default: () => {
				return {};
			}
		},
        wyxpqy: {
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
            iswuye:[
                { text:'是',value:'是' },
                { text:'否',value:'否' },
            ],
            qqwygl:'是',
            validateRules: {
				NOEmpty,
				mjRulesCanNull,
			},
		};
	},  
    methods:{
        wybabmChangeFn(e, param){
			if(param){
				this.qqwygl='是';
			}else{
				this.qqwygl='否';
			}
		},
    }
}
</script>

<style lang="scss" scoped>

</style>