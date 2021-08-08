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
            <!-- <div class="bit-title"><bit-title title="项目"></bit-title></div>
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <add-ress :edit="canEdit" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                        </v-row>
                    </v-card-text>
                </v-card> -->
            <div class="bit-title"><bit-title title="项目-进度"></bit-title></div>
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期" :disabled="!canEdit" v-model="data.jd_f.kgrq" :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目总期数" :disabled="!canEdit" v-model="data.jd_f.xmkfzq" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="目前在建期数" :disabled="!canEdit" v-model="data.jd_f.mqzjqs" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" :disabled="!canEdit" v-model="data.jd_f.jgrq" :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="出让合同约定开工时间" v-model="data.jd_f.crhtydkgrq"  :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="出让合同约定竣工时间" v-model="data.jd_f.crhtydjgrq" :today="false"></bit-date></v-col>
                        
                        </v-row>
                    </v-card-text>
                </v-card>
        </div>
        <div class="modules-div">
            <div class="bit-title"><bit-title title="幢-进度"></bit-title></div>
            <div style="margin-top: 10px;" v-for="(jd, index) in data.jd_f.zhlist" :key="'indexjd_' + index">
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="jd.lh" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="jd.zl" auto-grow clearable></bit-input></v-col>
                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期" v-model='jd.kgrq'  :disabled="!canEdit" :today="false"></bit-date></v-col>
                             <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="当前工程形象进度" v-model='jd.dqgcxxjd' :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="所属项目期数" :disabled="!canEdit" v-model="jd.ssxmqs" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟上市时间" v-model='jd.kprq' :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" :disabled="!canEdit" v-model="jd.jgrq" :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房日期" v-model='jd.jfsj' :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="勘察时间"  :today="false"></bit-date></v-col>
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
//import addRess from '@/components/address/index.vue';
export default {
    components: { },
  name:"jingdu",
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