<template>
  <v-form ref="form1" lazy-validation>
    <div class="modules-div">
      <v-card flat>
        <div class="modules-content">
          <div>
            <div class="bit-title">
              <bit-title title="业务"></bit-title>
            </div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="业务编号" v-model="ywbh"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="业务名称" :value="nameExit(ywdy.ywdy.hdmc)"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div v-if='showzijin' class="bit-title">
            <bit-title title="项目-宗地信息"></bit-title>
          </div>
          <div v-if='showzijin'>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="国有土地使用证号码" disabled v-model="data.jd_f.tdsyzh" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="宗地不动产单元号码" disabled v-model="zongdidm" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="宗地不动产登记坐落" disabled v-model="data.jd_f.zl" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="街道办" disabled v-model='data.jd_f.jdb' clearable auto-grow></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="路街巷" disabled v-model="data.jd_f.ljx" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="社区" disabled v-model='data.jd_f.sq1' clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="东至" disabled v-model="data.jd_f.dz" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="西至" disabled v-model="data.jd_f.xz" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="南至" disabled v-model="data.jd_f.nz" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="北至" disabled v-model="data.jd_f.bz" clearable auto-grow></bit-input>
                  </v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="土地使用权取得方式" disabled v-model="data.jd_f.qdfs" clearable :items="qudefangshi" itemText="text" itemValue="value"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="宗地面积" disabled v-model="data.jd_f.zdmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                     <bit-input label="土地用途" disabled :items="cqtdyt" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.tdyt" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="土地使用权起始日期" disabled v-model="data.jd_f.qsrq" clearable auto-grow :today='false'></bit-date>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="土地使用权结束日期" disabled v-model="data.jd_f.zzrq" clearable auto-grow :today='false'></bit-date>
                  </v-col>
                
                </v-row>
              </v-card-text>
            </v-card>
          </div>
          <div v-if='false' class="bit-title">
            <bit-title title="宗地规划方案"></bit-title>
          </div>
          <div v-if='false'>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="规划总幢数" disabled v-model="data.jd_f.zzs" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="工程规划项目名称" disabled v-model="data.jd_f.dkmc" clearable auto-grow></bit-input>
                  </v-col>
                 
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="总建筑面积" disabled v-model='data.jd_f.jzzmj' :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中住宅面积" disabled v-model="data.jd_f.zzmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
                 
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中住宅套数" disabled suffix="套数" v-model="data.jd_f.zzts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中停车位面积" disabled v-model="data.jd_f.tcwmj" :rules="validateRules.mjRulesCanNull" suffix="㎡" maxlength="10" clearable></bit-input>
                  </v-col>
          
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中停车位数量" disabled suffix="个" v-model="data.jd_f.tcwts" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="机动车停车位室外不小于" suffix="个" disabled v-model="data.jd_f.jdctcwdmgs" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="机动车停车位室内不小于" suffix="个" disabled v-model="data.jd_f.jdctcwdxgs" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
<!--                 
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="其中其他面积" disabled v-model="data.jd_f.qtmj" suffix="㎡" :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col> -->
                   <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="公共服务设施说明" disabled v-model="data.jd_f.shm"  :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="容积率" disabled v-model="data.jd_f.rjl"  :rules="validateRules.mjRulesCanNull" maxlength="10" clearable></bit-input>
                  </v-col>
                 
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
import { formRules, NOEmpty, mjRulesCanNull } from '@/common/validate-rules.js';


export default {

  name: "zongdi",

  props: {
    data: {
      type: Object,
      default: () => {
        return {};
      }
    },
    canEdit: {
      type: Boolean,
      default: () => {
        return false
      }
    },
    showzijin: {
      type: Boolean,
      default: () => {
        return true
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
  async mounted() {

    this.xmuzlbzdw = JSON.parse(localStorage.getItem('tempSelectList')).xmzlbzdw;
    this.xmuzlbzdw = JSON.parse(localStorage.getItem('tempSelectList')).xmzlbzdw;
    this.cqsq = JSON.parse(localStorage.getItem('tempSelectList')).cqsq;
    this.cqjj = JSON.parse(localStorage.getItem('tempSelectList')).cqjj;
    this.cqgdjt = JSON.parse(localStorage.getItem('tempSelectList')).cqgdjt;
    this.lsjndj = JSON.parse(localStorage.getItem('tempSelectList')).lsjndj;
    this.cqtdyt = JSON.parse(localStorage.getItem('tempSelectList')).cqtdyt;
    this.zhxqdj = JSON.parse(localStorage.getItem('tempSelectList')).zhxqdj;
    this.zongdidm = this.data.jd_f.zddjdydm.substring(0,19)
   

    //暂时兼容其他城市

    //   try{
    //         this.jirongmianji = (this.data.jd_f.rjl * this.data.jd_f.jzmj)/100
    //         if (isNaN(this.jirongmianji)) {
    //                         this.jirongmianji = 0
    //         }
    //   }catch(e){
    //        this.jirongmianji = 0
    //   }


  },
  data() {
    return {
      formRules,
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      jslbOpts: [
        { text: '独建', value: '独建' },
        { text: '联建', value: '联建' },
        { text: '主建', value: '主建' },
        { text: '从建', value: '从建' },
      ],
       qishu:[{text:'一期',value:1},
                   {text:'二期',value:2},
                   {text:'三期',value:3},
                   {text:'四期',value:4},
                   {text:'五期',value:5},
                   {text:'六期',value:6},
                   {text:'七期',value:7},
                   {text:'八期',value:8},
                   {text:'九期',value:9},
                   {text:'十期',value:10},],

      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      validateRules: {
        NOEmpty,
        mjRulesCanNull,
      },
      xmuzlbzdw: [],
      cqsq: [],
      cqjj: [],
      cqgdjt: [],
      cqcbd: [],
      lsjndj: [],
      zhxqdj: [],
      shilist: [],
      shi: '重庆市',
      cqtdyt:[],

      jirongmianji: 0,

      qudefangshi: [{ text: '出让', value: '出让' }, { text: '划拨', value: '划拨' }],

      diqu: {
        sheng: '',
        shi: '',
        xian: '',
      },
      zongdidm:''
    };
  },
  methods: {
    areaChangeFn(data) {

      this.data.jd_f.sheng = data.sheng;
      this.data.jd_f.shi = data.shi;
      this.data.jd_f.qx = data.qx;

    },
    // watchMoneyInput(v, index) {

    // 	this.$nextTick(() => {
    // 		this.jirongmianji = (this.data.jd_f.rjl * this.data.jd_f.jzmj)/100
    //         if (isNaN(this.jirongmianji)) {
    // 			this.jirongmianji = 0
    // 		}
    // 	});
    // },
  },
}
</script>

<style lang="scss" scoped>
</style>