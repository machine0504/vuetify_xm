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

                <!-- <div class="bit-title"><bit-title title="项目"></bit-title></div>
                <div >
                    <v-card outlined >
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <add-ress :edit="true" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}" ></add-ress>
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="项目名称"   v-model="data.jd_f.xmmc" clearable auto-grow></bit-input></v-col>
                            </v-row>
                        </v-card-text>
                    </v-card>
                </div> -->
                
                <div class="bit-title"><bit-title title="项目-幢计划"></bit-title></div>
                <template >
                     <div class="add-btn-div" v-if='showadd'>
                         <v-btn v-if='showadd' title="添加" class="add-btn px-0 " @click='addzhuang' depressed text color="primary" ><v-icon size="36">mdi-plus-circle</v-icon></v-btn>
                     </div>
			    </template> 
                <div style="margin-top: 10px;" v-for="(zmx, index) in data.jd_f.zhlist" :key="'indexBcmx_' + index">
                    <v-card outlined >
                        <div class="del-btn-div" v-if='showadd'>
						   <v-btn  title="移除" class="del-btn" depressed text color="error" @click="delZhuang(index)"><v-icon size="36">mdi-minus-circle</v-icon></v-btn>
					    </div>
                        <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划幢号" disabled  v-model="zmx.lh" auto-grow clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢规划坐落" disabled v-model="zmx.zl" auto-grow clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号" disabled  v-model="zmx.ghxkzh" clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="工程规划项目名称" :rules="validateRules.NOEmpty" :disabled='!canEdit'  v-model="zmx.xmmc" clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑工程施工许可证号" disabled  v-model="zmx.sgxkzh"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="设计单位名称" disabled v-model="zmx.sjdw"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="监理单位名称" disabled v-model="zmx.jldw"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="施工单位名称" disabled v-model="zmx.sgdw	"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配率" disabled suffix ="%" v-model="zmx.zpsjzbl	"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否装修交付" disabled v-model='zmx.sfcpzfjf' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑结构" disabled v-model="zmx.jzwjbjg" :items="$selectList.jzjg" item-text="dickey" item-value="dicvalue" clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建筑物高度" v-model='zmx.jzwgd' disabled suffix ="米" disabledv-model="zmx.jzwgd"  clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地上层数" disabled v-model="zmx.dscs"  clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地下层数" disabled v-model="zmx.dxcs" clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="住宅物业类型" disabled v-model="zmx.wylx" :items="$selectList.cqwylx" item-text="dickey" item-value="dicvalue" clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划用途"   :items="$selectList.cqfwghyt" item-text="dickey" item-value="dicvalue" disabled v-model='zmx.jzwjbyt'  ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总建筑面积"  disabled  suffix="㎡" maxlength="10" v-model="zmx.jzmj"  clearable auto-grow></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅面积"  disabled v-model="zmx.zzmj"  suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅数量" suffix="套数" disabled v-model="zmx.zzts" :rules="validateRules.mjRulesCanNull"  maxlength="10"  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业面积" disabled v-model="zmx.symj"  suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业数量" disabled suffix="套数"  v-model="zmx.syjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>  -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公面积" disabled v-model="zmx.bgmj" suffix="㎡"  maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公数量" suffix="套数" disabled v-model="zmx.bgjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位面积" disabled v-model="zmx.cwmj" suffix="㎡"  maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中普通停车位(汽车)数量" suffix="个" disabled v-model="zmx.cwgs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中人防停车位(汽车)数量" suffix="个" disabled v-model="zmx.rfcwgs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他面积" disabled v-model="zmx.qtmj" suffix="㎡"  maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他数量	" disabled v-model="zmx.qtsl" suffix="个"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>  -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划物业服务用房位置	" disabled v-model="zmx.wyyfzl"  maxlength="10"  clearable></bit-input></v-col> 
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划物业服务用房面积	" disabled v-model="zmx.wyyfmj" suffix="㎡"    maxlength="10"  clearable></bit-input></v-col>  
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select label="是否数字化建造试点" disabled  v-model='zmx.sfszhjzsd'  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   clearable></bit-select>
                                </v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                                    <bit-select label="智慧工地星级" disabled  v-model='zmx.zhgdxj'  :items="$selectList.zhgdxj" item-text="dickey" item-value="dicvalue"   clearable></bit-select>
                                </v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="交付样板房坐落	" disabled v-model="zmx.jfybfzl"   :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>  -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="所属项目期数" :items="suoshuqishu" item-text="dickey" item-value="dicvalue" disabled v-model="zmx.ssxmqs"   clearable></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟开工日期" v-model='zmx.kgrq'  disabled :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟上市时间" disabled v-model='zmx.kprq' :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" disabled v-model="zmx.jgrq" :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房日期" disabled v-model='zmx.jfsj' :today="false"></bit-date></v-col>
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
//import addRess from '@/components/address/index.vue';
export default {
     components: { },
  name:"zhuang",
  props: {
      showadd:{
          type:Boolean,
            default:()=>{
                return false
            }
      },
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
        this.cqwylx = JSON.parse(localStorage.getItem('tempSelectList')).cqwylx;
    },
    methods:{
        addzhuang(){
            this.data.jd_f.zhlist.push({
                hlist:[{zl:'房屋虚拟坐落',hdjdydm:'999999'}]
            })
            this.$forceUpdate();
        },
        delZhuang(index){
            console.log(index)
            this.data.jd_f.zhlist.splice(index,1)
            this.$forceUpdate();
        },
        
        validate() {
			return this.$refs.form.validate();
		},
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
            cqwylx:[],
            suoshuqishu:[
                {dicvalue:'1',dickey:'第一期'},
                {dicvalue:'2',dickey:'第二期'},
                {dicvalue:'3',dickey:'第三期'},
                {dicvalue:'4',dickey:'第四期'},
                {dicvalue:'5',dickey:'第五期'},
                {dicvalue:'6',dickey:'第六期'},
                {dicvalue:'7',dickey:'第七期'},
                {dicvalue:'8',dickey:'第八期'},
                {dicvalue:'9',dickey:'第九期'},
                {dicvalue:'10',dickey:'第十期'},
                {dicvalue:'11',dickey:'第十一期'},
                {dicvalue:'12',dickey:'第十二期'},
                {dicvalue:'13',dickey:'第十三期'},
                {dicvalue:'14',dickey:'第十四期'},
                {dicvalue:'15',dickey:'第十五期'},
                {dicvalue:'16',dickey:'第十六期'},
                {dicvalue:'17',dickey:'第十七期'},
                {dicvalue:'18',dickey:'第十八期'},
                {dicvalue:'19',dickey:'第十九期'},
                {dicvalue:'20',dickey:'第二十期'},
                ]
		};
	},   
}
</script>

<style lang="scss" scoped>
.del-btn-div {
	width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	margin-bottom: -16px;
}
.add-btn-div {
    width: 100%;
	display: flex;
	justify-content: flex-end;
	align-items: center;
}
</style>