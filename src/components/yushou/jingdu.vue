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
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程施工许可证号"  @click:append="query" :auto-grow='false'  :append-icon="'mdi-magnify'" :disabled="!canEdit" v-model="data.jd_f.jzgcsgxkzh"   clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="设计单位" :disabled="!canEdit" v-model="data.jd_f.sjdw"   clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="施工单位" :disabled="!canEdit" v-model="data.jd_f.sgdw"   clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监理单位" :disabled="!canEdit" v-model="data.jd_f.jldw"   clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期" :disabled="!canEdit" v-model="data.jd_f.kgrq" :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目总期数" :disabled="!canEdit" v-model="data.jd_f.xmzqs" :items="qishu" item-text="text" item-value="value" clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="目前在建期数" :disabled="!canEdit" v-model="data.jd_f.mqzjqs" :items="qishu" item-text="text" item-value="value"  clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" :disabled="!canEdit" v-model="data.jd_f.jgrq" :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="出让合同约定开工时间" :disabled="!canEdit" v-model="data.jd_f.crhtydkgrq"  :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="出让合同约定竣工时间" :disabled="!canEdit" v-model="data.jd_f.crhtydjgrq" :today="false"></bit-date></v-col>
                            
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
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="所属项目期数" :disabled="!canEdit" v-model="jd.ssxmqs" :items="qishu" item-text="text" item-value="value"  clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期" v-model='jd.kgrq'  :disabled="!canEdit" :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟上市时间" :disabled="!canEdit" v-model='jd.kprq' :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" :disabled="!canEdit" v-model="jd.jgrq" :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房日期" :disabled="!canEdit" v-model='jd.jfsj' :today="false"></bit-date></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="已建层数" v-model='jd.yjcs' :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="现场情况说明" v-model='jd.xcqksm' :disabled="!canEdit"  auto-grow clearable></bit-input></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否达到工程形象进度" v-model='jd.dqgcxxjd' :disabled="!canEdit" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="勘察时间" v-model='jd.kcsj' :disabled="!canEdit"  :today="false"></bit-date></v-col>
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
    mounted(){
        let a  = document.querySelector('.v-input__icon--append')
        a.title = '测试一哈'
        console.log(a)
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
            qishu:[{text:'一期',value:1},
                   {text:'二期',value:2},
                   {text:'三期',value:3},
                   {text:'四期',value:4},
                   {text:'五期',value:5},
                   {text:'六期',value:6},
                   {text:'七期',value:7},
                   {text:'八期',value:8},
                   {text:'九期',value:9},
                   {text:'十期',value:10},]
		};
	},
     methods:{
        query(){
            if(this.data.jzgcsgxkzh!=''&&this.data.jd_f.jzgcsgxkzh!=null){
                 this.$http.post('/adiAllPost/dsj-zj-jzgcsgxkz',{certificatenumber:this.data.jd_f.jzgcsgxkzh}).then(res=>{
                        if(res.jsdw){
                            console.log(res)
                           this.data.jd_f.sjdw = res.sjdw
                           this.data.jd_f.sgdw = res.sgdw
                           this.data.jd_f.jldw = res.jldw
                        }else{
                             this.$message.error('该建设工程施工许可证号未查询到数据')
                        }
                        this.$forceUpdate();
                 })
            }else{
                this.$message.error('请先输入建设工程施工许可证号')
            }
            
        },
    },   
}
</script>

<style lang="scss" scoped>

</style>