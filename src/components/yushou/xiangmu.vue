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
          <div class="bit-title">
            <bit-title title="项目-基本信息"></bit-title>
          </div>
          <div>
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <add-ress key="" :edit="false" :area="{sheng:data.jd_f.sheng,shi:data.jd_f.shi,qx:data.jd_f.qx}" @areaChange="areaChangeFn"></add-ress>
                <v-row class="pa-0 ma-0">
                   <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="预售项目建档通知书项目编号" disabled v-model='data.jd_f.xmbh' clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="用地规划许可证号码" disabled v-model='data.jd_f.jsydghxkzh'  clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="用地规划项目名称" disabled v-model='data.jd_f.jsydghxmmc' clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="项目推广名" disabled v-model="data.jd_f.xmtgm" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="用地规划项目坐落" disabled v-model="data.jd_f.xmzl" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="公安机关项目坐落" disabled v-model="data.jd_f.xmzl1" clearable auto-grow></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="土地出让合同编号" disabled v-model="data.jd_f.tdhtgphtbh" clearable auto-grow></bit-input>
                  </v-col>
                   <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="出让合同约定开工日期" disabled v-model="data.jd_f.crhtydkgrq" clearable auto-grow :today='false'></bit-date>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-date label="出让合同约定竣工日期" disabled v-model="data.jd_f.crhtydjgrq" clearable auto-grow :today='false'></bit-date>
                  </v-col>
                   <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                     <bit-select label="项目总期数" disabled v-model="data.jd_f.xmzqs" :items="qishu" item-text="text" item-value="value"  clearable></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="土地出让金" disabled v-model="data.jd_f.xmtdcrj" clearable auto-grow :rules="formRules.moneyRules" suffix="元"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="计容总建筑面积" v-model="data.jd_f.jzmj" disabled  clearable auto-grow suffix="㎡"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="楼面地价" disabled v-model="data.jd_f.lmdj" clearable auto-grow :rules="formRules.moneyRules" suffix="元/㎡"></bit-input>
                  </v-col>
                  
                </v-row>
              </v-card-text>
            </v-card>
          </div>
         
      
          <div  class="bit-title">
            <bit-title title="项目特征"></bit-title>
          </div>
          <div >
            <v-card outlined>
              <v-card-text class="pa-2 pb-3 pt-1">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="片区" disabled v-model="data.jd_f.fpq" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="子片区" disabled v-model="data.jd_f.zpq" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="商圈" disabled :items="cqsq" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.sq"></bit-input>
                  </v-col>

                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="江景" disabled :items="cqjj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.jj"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="轨道交通" disabled :items="cqgdjt" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.gdjt"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="公园" disabled v-model="data.jd_f.gy" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="CBD" disabled :items="cqcbd" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.cbd"></bit-input>
                  </v-col>
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="绿地率" disabled suffix="%" v-model="data.jd_f.ldl" clearable></bit-input>
                  </v-col>-->
                  <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="绿色节能等级" disabled :items="lsjndj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.lsjndj" clearable></bit-input>
                  </v-col> -->
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="是否为绿色生态小区" v-model="data.jd_f.xmsflsstxq" :noDefault='true' disabled  :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-select label="海绵城市规划条件" disabled v-model='data.jd_f.hmcsghtj' :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"  clearable></bit-select>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="智慧小区等级" disabled :items="zhxqdj" itemText="dickey" itemValue="dicvalue" v-model="data.jd_f.zhxqdj" clearable></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="装配式建筑比例" disabled suffix="%" v-model="data.jd_f.zpsjzbl" clearable></bit-input>
                  </v-col>
                   <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input label="是否为绿色生态小区" disabled    :items="$selectList.boolean" item-text="dickey" item-value="dicvalue"   clearable></bit-input>
                  </v-col> -->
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
import addRess from '@/components/address/index.vue';

export default {
  components: { addRess },
  name: "xiangmu",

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
    this.cqcbd = JSON.parse(localStorage.getItem('tempSelectList')).cqcbd;
    this.zhxqdj = JSON.parse(localStorage.getItem('tempSelectList')).zhxqdj;
    
   if(this.isChongQing){
     this.data.jd_f.sheng = '500000'
   }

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
                   {text:'十期',value:10},
                   {text:'十一期',value:11},
                    {text:'十二期',value:12},
                    {text:'十三期',value:13},
                    {text:'十四期',value:14},
                    {text:'十五期',value:15},
                    {text:'十六期',value:16},
                    {text:'十七期',value:17},
                    {text:'十八期',value:18},
                    {text:'十九期',value:19},
                    {text:'二十期',value:20},
                   
                   ],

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

      jirongmianji: 0,

      qudefangshi: [{ text: '出让', value: '出让' }, { text: '划拨', value: '划拨' }],

      diqu: {
        sheng: '',
        shi: '',
        xian: '',
      }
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