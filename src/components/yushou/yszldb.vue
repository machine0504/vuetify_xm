<template>
    <v-form ref="form" lazy-validation>
        <div class="modules-div">
            <v-card flat>
            <div class="modules-content">
                <div >
                    <div class="bit-title"><bit-title title="业务"></bit-title></div>
                    <v-card outlined >
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                                </v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </div>
                <div class="bit-title"><bit-title title="项目"></bit-title></div>
                <div >
                    <v-card outlined >
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <add-ress :edit="true" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}"></add-ress>
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称"   v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </div>
                
                <div class="bit-title"><bit-title title="项目-白蚁防治和质量担保情况说明"></bit-title></div>
				<div style="margin-top: 10px;" v-for="(byzl, index) in data.jd_f.zhlist" :key="'byzlIndex_' + index">
					<v-card outlined>
						<v-card-text class="pa-2 pb-3 pt-1">
							<v-row class="pa-0 ma-0">
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" disabled  v-model="byzl.lh" auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" disabled  v-model="byzl.zl" auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="白蚁预防公共服务受理单号/合格证号"   v-model="byzl.byyfggfwdh" auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋质量担保企业全称"   v-model="byzl.zldbqyqc" auto-grow clearable></bit-input></v-col>
								<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋质量担保企业信用代码"   v-model="byzl.zldbqyzjhm" auto-grow clearable></bit-input></v-col>
							</v-row>
						</v-card-text>
					</v-card>
				</div>
				
				
              
            </div>
            </v-card>
        </div>
</v-form>
</template>

<script>
import { formRules } from '@/common/validate-rules.js';
import { nameExit } from '@/pages/apply/name';
import addRess from '@/components/address/index.vue';
export default {
  name:"yszldb",
  props: {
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
	components: {addRess},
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
		};
	}, 
	async created() {
		if(this.data.jd_f.qx){
			this.data.jd_f.sheng = (this.data.jd_f.qx+'').substring(0,2)+'0000';
			this.data.jd_f.shi = (this.data.jd_f.qx+'').substring(0,4)+'00';
		}
		console.log('组件获取的数据:',this.data)
	},
}
</script>

<style lang="scss" scoped>

</style>