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
            <div class="bit-title"><bit-title title="项目"></bit-title></div>
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <add-ress :edit="canEdit" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" :disabled="!canEdit" v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                        </v-row>
                    </v-card-text>
                </v-card>
        </div>
        <div class="modules-div">
            <div class="bit-title"><bit-title title="物业服务"></bit-title></div>
            <div style="margin-top: 10px;" v-for="(ysjn, index) in data.jd_f.zhlist" :key="'indexjd_' + index">
                <v-card outlined >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="ysjn.lh" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="ysjn.zl" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿色星级目标" :disabled="!canEdit" v-model="ysjn.lsxjmb" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="节能水平" :disabled="!canEdit"  v-model="ysjn.jnsp" auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地污染防治情况" :disabled="!canEdit" v-model="ysjn.tdwrfzqk" auto-grow clearable></bit-input></v-col>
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
  name:"jieneng",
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