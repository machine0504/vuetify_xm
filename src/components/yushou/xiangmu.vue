<template>
    <v-form ref="form1" lazy-validation>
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

                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目编号" v-model="data.jd_f.xmbh"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称编制单位"  v-model="data.jd_f.xmmcbzdw"    clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称" disabled  v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目推广名" v-model="data.jd_f.xmtgm"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目坐落编制单位"   v-model="data.jd_f.xmzlbzdw"  ></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目坐落"  disabled v-model="data.jd_f.xmzl" clearable auto-grow></bit-input></v-col>
                                     <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="项目坐落1编制单位"   v-model="data.jd_f.xmzlbzdw"  ></bit-select></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目坐落1"  disabled v-model="data.jd_f.xmzl" clearable auto-grow></bit-input></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区"   clearable auto-grow></bit-input></v-col> -->
                                    
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="项目-土地计划"></bit-title></div>
                    <div >
                        <v-card outlined >
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设用地规划许可证号码"  v-model="data.jd_f.jsydghxkzh" clearable auto-grow></bit-input></v-col>
                                </v-row>
                            </v-card-text>
                        
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="项目-土地执行"></bit-title></div>
                    <div >
                        <v-card outlined >
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">

                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="国有土地使用证号码"   v-model="data.jd_f.tdsyzh"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目地块数"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地不动产单元号码/宗地代码/宗地编号" v-model="data.jd_f.zddm"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="宗地坐落" v-model="data.jd_f.zl"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="街道办"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" v-model="data.jd_f.ljx"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="东至" v-model="data.jd_f.dz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="西至" v-model="data.jd_f.xz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="南至" v-model="data.jd_f.nz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="北至" v-model="data.jd_f.bz"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地使用权取得方式" v-model="data.jd_f.tdsyqqdfs"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地出让合同编号" v-model="data.jd_f.tdhtgphtbh"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地划拨文件编号" v-model="data.jd_f.gyjsydhbjds"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="占地面积（平米）"   v-model="data.jd_f.zdmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地单价（万元/平米）"  :rules="formRules.moneyRules" suffix="万元"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="取得价格（万元）" v-model="data.jd_f.qdjg"  clearable auto-grow :rules="formRules.moneyRules" suffix="万元"></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地用途"  v-model="data.jd_f.tdyt" clearable :rules="formRules.NOEmpty" auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权起始日期"   v-model="data.jd_f.qsrq" clearable auto-grow :today='false'></bit-date></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="土地使用权结束日期"  v-model="data.jd_f.zzsxrq"  clearable auto-grow :today='false'></bit-date></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="土地挂牌设计要点文件编号"  v-model="data.jd_f.tdgpsjydwjbh" clearable auto-grow></bit-input></v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="项目-幢汇总计划"></bit-title></div>
                    <div >
                        <v-card outlined >
                            <v-card-text class="pa-2 pb-3 pt-1">
                                <v-row class="pa-0 ma-0">
                                    
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号码"  v-model="data.jd_f.jsgcghxkzh"  clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划总幢数"  v-model="data.jd_f.zzs" clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="总建筑面积（平米）"  v-model="data.jd_f.jzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"   clearable auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="容积率" v-model="data.jd_f.rjl"  clearable suffix="%" auto-grow></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="计容总建筑面积"   clearable auto-grow suffix="㎡"></bit-input></v-col>
                                    <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（平米）" v-model="data.jd_f.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）" v-model="data.jd_f.zttlmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅（套数）"  v-model="data.jd_f.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（平米）"  v-model="data.jd_f.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）"  v-model="data.jd_f.sytnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）"  v-model="data.jd_f.syts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（平米）"  v-model="data.jd_f.bgmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）"  v-model="data.jd_f.bgtnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）"  v-model="data.jd_f.bgts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（平米）"  v-model="data.jd_f.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位套内（平米）" v-model="data.jd_f.cwtnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（个）"  v-model="data.jd_f.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（平米）"  v-model="data.jd_f.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）"  v-model="data.jd_f.qttnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）"  v-model="data.jd_f.qtts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中工业（平米）" v-model="data.jd_f.gymj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中工业套内（平米）" v-model="data.jd_f.gytnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中工业（间数）" v-model="data.jd_f.gysl"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中仓储（平米）"  v-model="data.jd_f.ccmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中仓储套内（平米）" v-model="data.jd_f.cctnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中仓储（间数）" v-model="data.jd_f.ccsl"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>	 -->
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>	
                    <div class="bit-title"><bit-title title="幢计划（配套）"></bit-title></div>
                    <div >
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1" >
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="物业服务用房（平米）" v-model="data.jd_f.wyfwyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区用房（平米）" v-model="data.jd_f.sqyfmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其他配套用房（平米）" v-model="data.jd_f.qtptmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="幢计划（环境）"></bit-title></div>
                    <div >
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1" >
                                <v-row class="pa-0 ma-0">
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="片区"  v-model="data.jd_f.pq"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="商圈" v-model="data.jd_f.sq" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海景"   v-model="data.jd_f.hj"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="江景"  v-model="data.jd_f.jj"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="轨道交通"  v-model="data.jd_f.gdjt"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="公园" v-model="data.jd_f.gy"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="CBD"  v-model="data.jd_f.cbd"   clearable></bit-input></v-col>
                                </v-row>
                            </v-card-text>
                        </v-card>
                    </div>
                    <div class="bit-title"><bit-title title="幢计划（绿色）"></bit-title></div>
                    <div  >
                        <v-card outlined>
                            <v-card-text class="pa-2 pb-3 pt-1" >
                                <v-row class="pa-0 ma-0">
                                    
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿地率（%）" suffix="%" v-model="data.jd_f.ldl" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿化率（%）" suffix="%" v-model="data.jd_f.lhl" clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="海绵城市规划条件"    clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="绿色节能等级" v-model="data.jd_f.lsjndj"   clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="智慧小区等级"  v-model="data.jd_f.zhxqdj"  clearable></bit-input></v-col>
                                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配式建筑比例" suffix="%" v-model="data.jd_f.zpsjzbl"  clearable></bit-input></v-col>
                                    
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

import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
import addRess from '@/components/address/index.vue';
export default {
    components: { addRess},
  name:"xiangmu",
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