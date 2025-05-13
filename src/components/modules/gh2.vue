<template>
  <!-- 水电气有线电视 -->
  <div class="modules-div">
    <v-form ref="form_gh2" lazy-validation>
      <div v-if="!notitle" class="bit-title">
        <bit-title :title="title"></bit-title>
      </div>
      <div class="modules-content">
        <!-- 水 -->
        <v-card outlined class="mb-2" :style="isShowXieyi&&isBuyer&&versionType.indexOf( '盐城' ) != -1&&!sftyxy? 'padding-bottom:10px;':''">
          <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
            线上过户时需填写,如不需要线上过户请勿填写
          </span>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2 re" cols="12" sm="12" md="6" lg="6">
                <bit-input auto-grow label="自来水用户号" :disabled="!canEdit()" v-model="water.accountNo" @change="changeFn(water)" append-icon="mdi-magnify" @click:append="blurFn(water)" :rules="canEdit()?formRules:[]"></bit-input>
                <span class="ye" v-if="water.showYe">余额：{{water.ye||water.ye==0?water.ye:'查询失败'}}</span>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                <div style="display: flex; align-items: center">
                  <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" :rules="[validateRequired(water)]" @change="checkboxChange(water)" v-model="water.sfyx" value="1" :disabled="water.accountNo==''||(water.ye!==0&&!water.ye)||water.ye=='查询失败'||!canEdit()" :checked="water.accountNo!=''&&water.sfyx=='1'"></v-checkbox>
                  <span style="font-size: 16px">
                    <!-- 我已确认以上自来水用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《自来水用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
                    我已确认以上自来水用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
                  </span>
                </div>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" v-if="isShowXieyi&&isBuyer&&versionType.indexOf( '盐城' ) != -1">
                <div style="display: flex; align-items: center;magin-bottom:10px">
                  <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" label="我已阅读业务须知与合同条款，并同意" @change="checkXieyi()" v-model="sftyxy" :rules="[v => v==true || '请先同意相关协议']"></v-checkbox>
                  <a style="color:bule" href="/ii/居民供水合同.pdf" target="_blank">《居民供水合同》</a>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        <!-- 电 -->
        <v-card outlined class="mb-2">
          <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
            线上过户时需填写,如不需要线上过户请勿填写
          </span>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2 re" cols="12" sm="12" md="6" lg="6">
                <bit-input auto-grow label="供电用户号" :disabled="!canEdit()" v-model="electricity.accountNo" @change="changeFn(electricity)" append-icon="mdi-magnify" @click:append="blurFn(electricity)" :rules="canEdit()?formRules:[]"></bit-input>
                <span class="ye" v-if="electricity.showYe">余额：{{electricity.ye||electricity.ye==0?electricity.ye:'查询失败'}}</span>
              </v-col>

              <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                <div style="display: flex; align-items: center">
                  <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" :rules="[validateRequired(electricity)]" @change="checkboxChange(electricity)" v-model="electricity.sfyx" value="1" :disabled="electricity.accountNo==''||(electricity.ye!==0&&!electricity.ye)||electricity.ye=='查询失败'||!canEdit()" :checked="electricity.accountNo!=''&&electricity.sfyx=='1'"></v-checkbox>
                  <span style="font-size: 16px">
                    <!-- 我已确认以上供电用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《供电用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
                    我已确认以上供电用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
                  </span>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        <!-- 气 -->
        <v-card outlined class="mb-2">
          <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
            线上过户时需填写,如不需要线上过户请勿填写
          </span>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2 re" cols="12" sm="12" md="6" lg="6">
                <bit-input auto-grow label="燃气用户号" :disabled="!canEdit()" v-model="gas.accountNo" @change="changeFn(gas)" append-icon="mdi-magnify" @click:append="blurFn(gas)" :rules="canEdit()?formRules:[]"></bit-input>
                <span class="ye" v-if="gas.showYe">余额：{{gas.ye||gas.ye==0?gas.ye:'查询失败'}}</span>
              </v-col>

              <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                <div style="display: flex; align-items: center">
                  <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" :rules="[validateRequired(gas)]" @change="checkboxChange(gas)" v-model="gas.sfyx" value="1" :disabled="gas.accountNo==''||(gas.ye!==0&&!gas.ye)||gas.ye=='查询失败'||!canEdit()" :checked="gas.accountNo!=''&&gas.sfyx=='1'"></v-checkbox>
                  <span style="font-size: 16px">
                    <!-- 我已确认以上燃气用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《燃气用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
                    我已确认以上燃气用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
                  </span>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        <!-- 供暖 -->
        <v-card outlined class="mb-2" v-if="versionType.indexOf('宝鸡')!=-1||versionType.indexOf('邢台')!=-1||versionType.indexOf('延安')!=-1">
          <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
            线上过户时需填写,如不需要线上过户请勿填写
          </span>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2 re" cols="12" sm="12" md="6" lg="6">
                <bit-input auto-grow label="供暖用户号" :disabled="!canEdit()" v-model="heating.accountNo" @change="changeFn(heating)" append-icon="mdi-magnify" @click:append="blurFn(heating)" :rules="canEdit()?formRules:[]"></bit-input>
                <span class="ye" v-if="heating.showYe">余额：{{heating.ye||heating.ye==0?heating.ye:'查询失败'}}</span>
              </v-col>

              <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                <div style="display: flex; align-items: center">
                  <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" :rules="[validateRequired(heating)]" @change="checkboxChange(heating)" v-model="heating.sfyx" value="1" :disabled="heating.accountNo==''||(heating.ye!==0&&!heating.ye)||heating.ye=='查询失败'||!canEdit()" :checked="heating.accountNo!=''&&heating.sfyx=='1'"></v-checkbox>
                  <span style="font-size: 16px">
                    <!-- 我已确认以上燃气用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《燃气用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
                    我已确认以上供暖用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
                  </span>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        <!-- 有线电视 -->
        <v-card outlined class="mb-2" v-if="versionType.indexOf('宝鸡')==-1&&versionType.indexOf('邢台')==-1&&versionType.indexOf('铜陵')==-1">
          <span class="pt-2" style="margin-left: 16px; color: #aaa; display: inline-block">
            线上过户时需填写,如不需要线上过户请勿填写
          </span>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2 re" cols="12" sm="12" md="6" lg="6">
                <bit-input auto-grow label="有线电视用户号" :disabled="!canEdit()" v-model="tv.accountNo" @change="changeFn(tv)" append-icon="mdi-magnify" @click:append="blurFn(tv)" :rules="canEdit()?formRules:[]"></bit-input>
                <span class="ye" v-if="tv.showYe">余额：{{tv.ye||tv.ye==0?tv.ye:'查询失败'}}</span>
              </v-col>

              <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12">
                <div style="display: flex; align-items: center">
                  <v-checkbox style="margin: 0;height: 32px;margin-right: -2px;" :rules="[validateRequired(tv)]" @change="checkboxChange(tv)" v-model="tv.sfyx" value="1" :disabled="tv.accountNo==''||(tv.ye!==0&&!tv.ye)||tv.ye=='查询失败'" :checked="tv.accountNo!=''&&tv.sfyx=='1'"></v-checkbox>
                  <span style="font-size: 16px">
                    <!-- 我已确认以上有线电视用户号及信息无误,同意<span style="color: #1976d2;cursor: pointer;">《有线电视用户过户协议》</span>及线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span> -->
                    我已确认以上有线电视用户号及信息无误,同意线上过户。<span style="color:#e6091a">如有欠费,请抓紧结清。</span>
                  </span>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </v-form>
    <v-dialog v-model="dialogCompany" max-width="500" persistent>
      <v-card>
        <v-card-text class="pa-2 pb-3 pt-1">
          <div class="bit-title">
            <bit-title title="请选择对应责任公司"></bit-title>
          </div>
          <template v-if="water.dialogCompany">
            <v-radio-group v-model="water.companyIndex">
              <span class="my-1" v-for="(company,index) in water.companyList" :key="index">
                <v-radio :value="index+1" :label="'公司全称：' + company.systemName + ' 证件号码：' + company.systemCode"></v-radio>
              </span>
            </v-radio-group>
          </template>
          <template v-if="electricity.dialogCompany">
            <v-radio-group v-model="electricity.companyIndex">
              <span class="my-1" v-for="(company,index) in electricity.companyList" :key="index">
                <v-radio :value="index+1" :label="'公司全称：' + company.systemName + ' 证件号码：' + company.systemCode"></v-radio>
              </span>
            </v-radio-group>
          </template>
          <template v-if="gas.dialogCompany">
            <v-radio-group v-model="gas.companyIndex">
              <span class="my-1" v-for="(company,index) in gas.companyList" :key="index">
                <v-radio :value="index+1" :label="'公司全称：' + company.systemName + ' 证件号码：' + company.systemCode"></v-radio>
              </span>
            </v-radio-group>
          </template>
          <template v-if="heating.dialogCompany&&(versionType.indexOf('宝鸡')!=-1||versionType.indexOf('邢台')!=-1)">
            <v-radio-group v-model="heating.companyIndex">
              <span class="my-1" v-for="(company,index) in heating.companyList" :key="index">
                <v-radio :value="index+1" :label="'公司全称：' + company.systemName + ' 证件号码：' + company.systemCode"></v-radio>
              </span>
            </v-radio-group>
          </template>
          <template v-if="tv.dialogCompany">
            <v-radio-group v-model="tv.companyIndex">
              <span class="my-1" v-for="(company,index) in tv.companyList" :key="index">
                <v-radio :value="index+1" :label="'公司全称：' + company.systemName + ' 证件号码：' + company.systemCode"></v-radio>
              </span>
            </v-radio-group>
          </template>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="cancelCompany">
            返回
          </v-btn>
          <v-btn v-if="versionType.indexOf('宝鸡')==-1&&versionType.indexOf('邢台')==-1" color="green darken-1" text @click="confirmCompany(water.dialogCompany? 'water':electricity.dialogCompany? 'electricity':gas.dialogCompany? 'gas':'tv')">
            确认
          </v-btn>
          <v-btn v-if="versionType.indexOf('宝鸡')!=-1||versionType.indexOf('邢台')!=-1" color="green darken-1" text @click="confirmCompany(water.dialogCompany? 'water':electricity.dialogCompany? 'electricity':gas.dialogCompany? 'gas':heating.dialogCompany? 'heating':'tv')">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialog1" max-width="500">
      <v-card>
        <v-card-text class="pa-2 pb-3 pt-1">
          <div class="bit-title">
            <bit-title title="请选择原户主"></bit-title><span style="color:red">如无对应原户主，请选择线下过户!</span>
          </div>
          <v-radio-group v-model="currentItem.hzIndex">
            <span class="my-1" v-for="(hz,index) in currentItem.hzList" :key="index">
              <v-radio :value="index+1" :label="'户主全称：' + hz.grqch + ' 证件号码：' + hz.zjhm + ' 联系电话：' + hz.lxdh"></v-radio>
            </span>
          </v-radio-group>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="cancelHz">
            返回
          </v-btn>
          <v-btn color="green darken-1" text @click="confirmHz">
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogMes" max-width="500">
      <v-card>
        <v-card-text class="pa-2 pb-3 pt-1">
          <v-card-title class="headline">
            相关信息
            <v-btn icon color="red" absolute :right="true" @click="dialogMes = !dialogMes">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-card-title>
          <span style="color: forestgreen;" v-if="!MesData.isYXDS">
            <p>坐落：{{MesData.ZL}}</p>
            <p>户主姓名：{{MesData.GRQC}}</p>
            <p>抄表时间：{{MesData.CBSJ}}</p>
            <p>户号：{{MesData.LZH}}</p>
            <p>余额：{{MesData.LZHYE}}</p>
          </span>
          <span style="color: forestgreen;" v-if="MesData.isYXDS">
            <p>坐落：{{MesData.h.ZL}}</p>
            <p>户主姓名：{{MesData.fy.JKFQC}}</p>
            <p>抄表时间：{{MesData.fy.YSFCBSJ}}</p>
            <p>户号：{{MesData.fy.YSFZH}}</p>
            <p>余额：{{MesData.fy.YSFZHYE}}</p>
          </span>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
// import { formRules } from "@/common/validate-rules.js";
export default {
  name: "hd2",
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      },
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      },
    },
    title: {
      type: String,
      default: "",
    },
    ywbh: {
      type: [String, Number],
      default: "",
    },
    ywdy: {
      type: Object,
      default: () => {
        return {};
      },
    },
    notitle: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    isBuyer: {
      type: Boolean,
      default: false
    },
    isNewApply: {
      type: Boolean,
      default: false
    },
  },
  components: {},
  data() {
    return {
      formRules: [
        v => {
          return !v || (v && v.length && v.length <= 50) || `长度最大为${50}位`
        },
      ],
      versionType: window.baseConfig.versionType,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      isMiddleman: this.$bit.isMiddlemanFn(this.data, this.ywdy.hddy),
      isStaff: this.$bit.isStaffFn(this.data, this.ywdy.hddy),
      isAgent: this.$bit.isAgentFn(this.data, this.ywdy.hddy),
      water: {
        type: 'water',
        accountNo: '',
        zl: "",
        ye: '',
        sfyx: "0",
        yeApi: 'yth-zls-qfxx',
        showYe: false,
        companyList: [],
        companyIndex: '',
        dialogCompany: false,
      },
      isShowXieyi: "",
      sftyxy: '',
      electricity: {
        type: 'electricity',
        accountNo: '',
        zl: "",
        ye: '',
        sfyx: "0",
        yeApi: 'yth-gdgs-qfxx',
        showYe: false,
        companyList: [],
        companyIndex: '',
        dialogCompany: false,
      },
      gas: {
        type: 'gas',
        accountNo: '',
        zl: "",
        ye: '',
        sfyx: "0",
        yeApi: 'yth-trq-qfxx',
        showYe: false,
        companyList: [],
        companyIndex: '',
        dialogCompany: false,
      },
      heating: {
        type: 'heating',
        accountNo: '',
        zl: "",
        ye: '',
        sfyx: "0",
        yeApi: 'yth-gn-qfxx',
        showYe: false,
        companyList: [],
        companyIndex: '',
        dialogCompany: false,
      },
      tv: {
        type: 'tv',
        typeCN: "收视费",
        accountNo: '',
        zl: "",
        ye: '',
        sfyx: "0",
        yeApi: 'yth-yxds-qfxx',
        showYe: false,
        companyList: [],
        companyIndex: '',
        dialogCompany: false,
      },
      typeCN: {
        water: '水费',
        electricity: '电费',
        gas: '气费',
        heating: '暖气费',
        tv: '收视费',
      },
      dialog1: false,
      currentItem: {},
      dialogMes: false,
      MesData: {},
      dialogCompany: false,
    };
  },
  created() {
    //初始赋值（先不修改data中的值）
    let waterExist = false, electricityExist = false, gasExist = false, gnExist = false, tvExist = false;
    this.data.ldgh.forEach(val => {
      if (val.type && val.type === 'water') {
        waterExist = true;
        if (val.accountNo != '' && val.accountNo != null && val.accountNo != undefined) {
          val.sfyx = '1';
        }
        this.water = JSON.parse(JSON.stringify(val));
      }
      if (val.type && val.type === 'electricity') {
        electricityExist = true;
        if (val.accountNo != '' && val.accountNo != null && val.accountNo != undefined) {
          val.sfyx = '1';
        }
        this.electricity = JSON.parse(JSON.stringify(val));
      }
      if (val.type && val.type === 'gas') {
        gasExist = true;
        if (val.accountNo != '' && val.accountNo != null && val.accountNo != undefined) {
          val.sfyx = '1';
        }
        this.gas = JSON.parse(JSON.stringify(val));
      }
      if (val.type && val.type === 'heating') {
        gnExist = true;
        if (val.accountNo != '' && val.accountNo != null && val.accountNo != undefined) {
          val.sfyx = '1';
        }
        this.heating = JSON.parse(JSON.stringify(val));
      }
      if (val.type && val.type === 'tv') {
        tvExist = true;
        if (val.accountNo != '' && val.accountNo != null && val.accountNo != undefined) {
          val.sfyx = '1';
        }
        this.tv = JSON.parse(JSON.stringify(val));
      }
    })
    if (!waterExist) {
      this.data.ldgh.push(JSON.parse(JSON.stringify(this.water)));
    }
    if (!electricityExist) {
      this.data.ldgh.push(JSON.parse(JSON.stringify(this.electricity)));
    }
    if (!gasExist) {
      this.data.ldgh.push(JSON.parse(JSON.stringify(this.gas)));
    }
    if (!gnExist) {
      this.data.ldgh.push(JSON.parse(JSON.stringify(this.heating)));
    }
    if (!tvExist) {
      this.data.ldgh.push(JSON.parse(JSON.stringify(this.tv)))
    }
    if (this.versionType.indexOf('盐城') != -1) {
      this.showXieyi()
    }
  },
  mounted() { },
  methods: {
    reset() {
      this.$refs.form_gh2.reset();
    },
    validate() {
      return this.$refs.form_gh2.validate();
    },
    validateRequired(ldgh) {
      if ((ldgh.accountNo && ldgh.sfyx == '1') || (!ldgh.accountNo && ldgh.sfyx == '0')) {
        return true
      } else {
        return '请同意线上过户'
      }
    },
    showXieyi() {
      this.$http.post(`/adiAllPost/yth-zls-ylht`, { ywbh: this.ywbh }).then(res => {
        this.isShowXieyi = JSON.parse(res.isDisplay)
        this.sftyxy = JSON.parse(res.isAgree)
      })
    },
    checkXieyi() {
      this.$http.post(`/houseInput/saveTyHt`, {
        "ywbh": this.ywbh,
        "grqch": this.grInfo.grqch,
        "zjhm": this.grInfo.zjhm,
        "lxdh": this.grInfo.lxdh,
        "lzh": this.currentItem.accountNo,
        "zt": this.sftyxy
      }).then(res => {
      }).catch(() => {
        this.$message.error("操作失败！")
      })
    },
    //changeFn
    changeFn(ldgh) {
      if (ldgh.accountNo == '' || ldgh.accountNo == null || ldgh.accountNo == undefined) {
        ldgh.sfyx = '0';
        this.data.ldgh.forEach((val, i) => {
          if (val.type && val.type == ldgh.type) {
            this.data.ldgh[i] = JSON.parse(JSON.stringify(ldgh))
          }
        })
      }
    },
    blurFn(ldgh) {
      if (!ldgh.accountNo) {
        this.$message.warning('请输入户号！')
        return false
      }
      this.$http.post(`/adiAllPost/yth-sdq-hqghgsxx`, { sfzjlb: this.typeCN[ldgh.type], ywbh: this.ywbh }).then(res => {
        if (res.dataList) {
          ldgh.companyList = res.dataList
          ldgh.dialogCompany = true
          this.dialogCompany = true
        } else {
          if (!ldgh.yeApi) {
            if (ldgh.type == 'water') {
              ldgh.yeApi = 'yth-zls-qfxx'
            }
            if (ldgh.type == 'electricity') {
              ldgh.yeApi = 'yth-gdgs-qfxx'
            }
            if (ldgh.type == 'gas') {
              ldgh.yeApi = 'yth-trq-qfxx'
            }
            if (ldgh.type == 'heating') {
              ldgh.yeApi = 'yth-gn-qfxx'
            }
            if (ldgh.type == 'tv') {
              ldgh.yeApi = 'yth-yxds-qfxx'
            }
          }
          this.$http.post(`/adiAllPost/${ldgh.yeApi}`, { account: ldgh.accountNo, ywbh: this.ywbh, systemCode: '', systemName: '' }).then(res => {
            console.log(res)
            if (res) {
              if (res.fy) {
                this.dialogMes = true
                this.MesData = res
                this.MesData.isYXDS = true
                ldgh.ye = res.fy.YSFZHYE
                ldgh.showYe = true
                this.$forceUpdate()
              } else if (res.LZH) {
                this.dialogMes = true
                this.MesData = res
                this.MesData.isYXDS = false
                ldgh.ye = res.LZHYE
                ldgh.showYe = true
                this.$forceUpdate()
              } else {
                this.$message.error('未查询到用户号的信息！');
                ldgh.showYe = true
              }
            } else {
              this.$message.error('未查询到用户号的信息！');
              ldgh.showYe = true
            }
          }).catch(() => {
            ldgh.showYe = true
          })
        }
      })
    },
    checkboxChange(ldgh) {
      if (ldgh.sfyx != 1) {
        ldgh.accountNo = null
        this.data.ldgh.forEach((val, i) => {
          if (val.type && val.type == ldgh.type) {
            this.data.ldgh[i] = JSON.parse(JSON.stringify(ldgh))
          }
        })
        return
      }
      if (this.versionType.indexOf('铜陵') != -1) {
        this.tonglingConfirmHz(ldgh)
      } else {
        this.$http.post(`/adiAllPost/yth-sdq-mfxx`, { ywbh: this.ywbh }).then(res => {
          this.currentItem = ldgh
          this.currentItem.hzList = res.arrayList
          this.dialog1 = true
        })
      }
    },
    // 铜陵直接选择第一位户主保存
    tonglingConfirmHz(ldgh) {
      this.$http.post(`/adiAllPost/yth-sdq-mfxx`, { ywbh: this.ywbh }).then(res => {
        console.log(res)
        this.$http.post(`/houseInput/saveSDQUserInfo`, {
          "ywbh": this.ywbh,
          "grqch": res.arrayList[0].grqch,
          "zjhm": res.arrayList[0].zjhm,
          "lxdh": res.arrayList[0].lxdh,
          "lzh": ldgh.accountNo,
          "lzhye": ldgh.ye,
          "sfzjlb": this.typeCN[ldgh.type],
          'systemCode': this.$data[ldgh.type].companyList.length > 0 ? this.$data[ldgh.type].companyList[this.$data[ldgh.type].companyIndex - 1].systemCode : '',
          'systemName': this.$data[ldgh.type].companyList.length > 0 ? this.$data[ldgh.type].companyList[this.$data[ldgh.type].companyIndex - 1].systemName : ''
        }).then(res => {
          // 保存户主之后才修改data中的值
          this.data.ldgh.forEach((val, i) => {
            if (val.type && val.type == ldgh.type) {
              this.data.ldgh[i] = JSON.parse(JSON.stringify(ldgh))
            }
          })
          this.$message.success('保存成功')
        })
      })
    },
    cancelCompany() {
      this.dialogCompany = false
      this.water.dialogCompany = false
      this.electricity.dialogCompany = false
      this.gas.dialogCompany = false
      this.heating.dialogCompany = false
      this.tv.dialogCompany = false
    },
    confirmCompany(str) {
      const ldgh = this.$data[str]
      if (!ldgh.yeApi) {
        if (ldgh.type == 'water') {
          ldgh.yeApi = 'yth-zls-qfxx'
        }
        if (ldgh.type == 'electricity') {
          ldgh.yeApi = 'yth-gdgs-qfxx'
        }
        if (ldgh.type == 'gas') {
          ldgh.yeApi = 'yth-trq-qfxx'
        }
        if (ldgh.type == 'heating') {
          ldgh.yeApi = 'yth-gn-qfxx'
        }
        if (ldgh.type == 'tv') {
          ldgh.yeApi = 'yth-yxds-qfxx'
        }
      }
      this.$http.post(`/adiAllPost/${ldgh.yeApi}`, { account: ldgh.accountNo, ywbh: this.ywbh, systemCode: ldgh.companyList[ldgh.companyIndex - 1].systemCode, systemName: ldgh.companyList[ldgh.companyIndex - 1].systemName }).then(res => {
        console.log(res)
        this.dialogCompany = false
        if (res.fy) {
          this.dialogMes = true
          this.MesData = res
          this.MesData.isYXDS = true
          ldgh.dialogCompany = false
          ldgh.ye = res.fy.YSFZHYE
          ldgh.showYe = true
          this.$forceUpdate()
        } else if (res.LZH == ldgh.accountNo) {
          this.dialogMes = true
          this.MesData = res
          this.MesData.isYXDS = false
          ldgh.dialogCompany = false
          ldgh.ye = res.LZHYE
          ldgh.showYe = true
          this.$forceUpdate()
        } else {
          this.$message.error('未查询到用户号的信息！');
          ldgh.dialogCompany = false
          ldgh.showYe = true
        }
      }).catch(() => {
        this.$message.error('未查询到用户号的信息！');
        this.dialogCompany = false
        ldgh.dialogCompany = false
        ldgh.showYe = true
      })
    },
    cancelHz() {
      this.currentItem.sfyx = 0
      this.currentItem = {}
      this.dialog1 = false
    },
    confirmHz() {
      if (!this.currentItem.hzIndex) {
        this.$message.error('请选择户主！');
        return
      }
      this.$http.post(`/houseInput/saveSDQUserInfo`, {
        "ywbh": this.ywbh,
        "grqch": this.currentItem.hzList[this.currentItem.hzIndex - 1].grqch,
        "zjhm": this.currentItem.hzList[this.currentItem.hzIndex - 1].zjhm,
        "lxdh": this.currentItem.hzList[this.currentItem.hzIndex - 1].lxdh,
        "lzh": this.currentItem.accountNo,
        "lzhye": this.currentItem.ye,
        "sfzjlb": this.typeCN[this.currentItem.type],
        'systemCode': this.$data[this.currentItem.type].companyList.length > 0 ? this.$data[this.currentItem.type].companyList[this.$data[this.currentItem.type].companyIndex - 1].systemCode : '',
        'systemName': this.$data[this.currentItem.type].companyList.length > 0 ? this.$data[this.currentItem.type].companyList[this.$data[this.currentItem.type].companyIndex - 1].systemName : ''
      }).then(res => {
        // 保存户主之后才修改data中的值
        this.data.ldgh.forEach((val, i) => {
          if (val.type && val.type == this.currentItem.type) {
            this.data.ldgh[i] = JSON.parse(JSON.stringify(this.currentItem))
          }
        })
        this.currentItem.sfyx = '1'
        this.currentItem = {}
        this.dialog1 = false
        this.$message.success('保存成功')
      })
    },
    canEdit() {
      //添加北海是否能编辑判断 产生资金监管子账号后不可编辑数据
      if (this.versionType.indexOf('北海') >= 0 && this.data && this.data.zjjg && this.data.zjjg.jgzhmc && this.data.hd.sjywmc == '存量房转移（买卖）') {
        return false
      }
      if (this.data.hd.cxjysfyba && this.data.hd.cxjysfyba === true) {
        return false;
      }
      if (this.isNewApply) {
        console.log('22222')
        return true
      }
      if (this.data.hd.type == 'revoke') {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1 && this.data.hd.jfjfz && this.data.hd.jfjfz == '是') {
        return false;
      } else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        return false;
      } else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
        return false;
      } else {
        if (this.isMiddleman == '是') {
          if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
            return false;
          } else {
            return true;
          }
        } else if (this.isStaff == '是') {
          if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
            return true;
          } else {
            return false;
          }
        } else {
          return this.$bit.canEditYDFn(this.data, this.confirm);
        }
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
  margin-right: 4px;
}
.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -16px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
.re {
  position: relative;
}
.ye {
  position: absolute;
  right: 50px;
  color: red;
  font-size: 16px;
  top: 17px;
}
</style>
