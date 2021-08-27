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
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢号编制单位"  v-model="zmx.zhbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢号" :disabled="!canEdit"   v-model="zmx.lh" auto-grow clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="幢坐落编制单位"   v-model="zmx.zzlbzdw" :items="$selectList.xmzlbzdw" item-text="dickey" item-value="dickey"></bit-select></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="幢坐落" :disabled="!canEdit"  v-model="zmx.zl" auto-grow clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="路街巷" disabled v-model="zmx.ljx"  auto-grow clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="社区" disabled    auto-grow clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="楼号"   v-model="zmx.lh"  auto-grow clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本次申请预售的楼盘名称" :disabled="!canEdit" v-model="zmx.jzwmc"   clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="房屋类型"    clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程规划许可证号"  v-model="zmx.ghxkzh" clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="建设工程施工许可证号"  v-model="zmx.sgxkzh"  clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="不动产测量报告编号" :disabled="!canEdit" v-model="zmx.bdcclbgbh"  clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="测绘公司全称" :disabled="!canEdit"  v-model="zmx.chdwmc" auto-grow clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否为成品住房交付"  v-model="zmx.sfcpzfjf" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="交付样板房坐落" :disabled="!canEdit"  v-model="zmx.jfybfzl"  clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="当前工程形象进度"  v-model='zmx.dqgcxxjd'  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否装修交付" :disabled="!canEdit" v-model='zmx.sfcpzfjd' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否列入交房即发证范围" :disabled="!canEdit" v-model="zmx.sfjfjfz" :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"></bit-select></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="建筑结构" :disabled="!canEdit"  v-model="zmx.jzjg1" :items="$selectList.jzjg" item-text="dickey" item-value="dicvalue" clearable auto-grow ></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地上层数" :disabled="!canEdit" v-model="zmx.dscs"  clearable auto-grow ></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划地下层数" :disabled="!canEdit"  v-model="zmx.dxcs" clearable auto-grow ></bit-input></v-col>
                                
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="本幢总套-间-个数"  v-model="zmx.zts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="装配式建筑比例"  ></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select v-model='zmx.wylx' :disabled="!canEdit" :items="cqwylx"  itemText="dickey" itemValue="dicvalue" label="物业类型"  ></bit-select></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="用途" :disabled="!canEdit" v-model='zmx.jzwjbyt'  ></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-select label="是否板式结构" :disabled="!canEdit"  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="规划面积" :disabled="!canEdit"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" v-model="zmx.jzmj"  clearable auto-grow></bit-input></v-col>
                                 <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="测绘建筑面积" :disabled="!canEdit"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable auto-grow></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅面积"  :disabled="!canEdit" v-model="zmx.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅套内（平米）" :disabled="!canEdit"  v-model="zmx.zztnmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10"  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中住宅" suffix="套数" :disabled="!canEdit" v-model="zmx.zzts" :rules="validateRules.mjRulesCanNull"  maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业面积" :disabled="!canEdit" v-model="zmx.symj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业套内（平米）" :disabled="!canEdit" v-model="zmx.sytnmj"  :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中商业（间数）" :disabled="!canEdit"  v-model="zmx.syjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公面积" :disabled="!canEdit"  v-model="zmx.bgmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公套内（平米）" :disabled="!canEdit"  v-model="zmx.bgtnmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中办公（间数）" :disabled="!canEdit" v-model="zmx.bgjs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位面积" :disabled="!canEdit"  v-model="zmx.cwmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）套内（平米）" :disabled="!canEdit" v-model="zmx.cwtnmj"  suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中停车位（汽车）（个）" :disabled="!canEdit"  v-model="zmx.cwgs" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他面积" :disabled="!canEdit"  v-model="zmx.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他套内（平米）" :disabled="!canEdit"  v-model="zmx.qttnmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="其中其他（套-间-个数）" :disabled="!canEdit"  v-model="zmx.qtsl"  :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="≤60（平米）住宅套数"  v-model="zmx.szzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="60-90（平米）住宅套数"  v-model="zmx.mzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="90-120（平米）住宅套数"  v-model="zmx.lzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="120-144（平米）住宅套数"  v-model="zmx.xlzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-input label="≥144（平米）住宅套数"  v-model="zmx.xxlzzts" :rules="validateRules.mjRulesCanNull" maxlength="10"  clearable></bit-input></v-col> -->
                                 <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="开工日期" v-model='zmx.kgrq'  :disabled="!canEdit" :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟上市时间" :disabled="!canEdit" v-model='zmx.kprq' :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟竣工日期" :disabled="!canEdit" v-model="zmx.jgrq" :today="false"></bit-date></v-col>
                                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"><bit-date label="拟交房日期" :disabled="!canEdit" v-model='zmx.jfsj' :today="false"></bit-date></v-col>
                                
                            </v-row>
                        </v-card-text>
                    </v-card>
                </div>
                <div class="modules-content" >
                    <v-card-text class="pa-2 pb-3 pt-1">
                        <span style="color: forestgreen;">
                            <p>*本公司承诺：</p>
                            <p>1.住房为成品交付的，交付样板房装修标准及设备清单在售楼处和交付样板房处同步公示，同时在商品房买卖合同中约定和交付标准一致，如发生纠纷，由我公司按合同约定承担法律责任。</p>
                            <p>2.列入“交房即发证”范围的商品屋，在交房前，该商品房符合办理不动产转移登记条件，即我公司已履行完毕该商品房不动产转移登记应当由我公司履行的义务，买受人可在接收房屋的同时办理申请不动产登记。如我公司在具备不动产登记条件前交付房屋的，买受人可以拒绝接受。</p>
                            <p>我公司已认真阅读并理解，并且严格按上述承诺办事，如有违反承诺，自愿承担相应的法律、经济责任。</p>
                        </span>
                    </v-card-text>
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
            cqwylx:[]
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