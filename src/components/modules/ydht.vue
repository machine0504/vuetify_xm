<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title :title="title"></bit-title>
    </div>
    <template>
      <div class="modules-content">
        <v-card class="pt-6" outlined :disabled="!editAble">
          <v-card-text class="pa-2 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="资金托管金额"
                  suffix="元"
                  uppercase
                  v-model="busiDaTa.zjjg_jgje"
                  :disabled="dis===1?false:true"
                  :rules="needeRequired ? formRules.NOEmpty:formRules.ok"
                  :required="needeRequired"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select
                  auto-grow
                  label="资金托管银行名称"
                  v-model="busiDaTa.zjjg_khyh"
                  :items="items"
                  item-text="dicvalue"
                  item-value="dicvalue"
                  :disabled="dis===1?false:true"
                  :rules="needeRequired ? formRules.NOEmpty:formRules.ok"
                  :required="needeRequired"
                ></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select
                  auto-grow
                  label="收款方姓名"
                  :items="grData"
                  v-model="busiDaTa.zjjg_skfqc"
                  itemValue="grqch"
                  itemText="grqch"
                  :disabled="dis===1?false:true"
                  :rules="needeRequired ? formRules.NOEmpty:formRules.ok"
                  :required="needeRequired"
                ></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="收款方银行卡号"
                  v-model="busiDaTa.zjjg_skfyhkh"
                  :disabled="dis===1?false:true"
                  :rules="needeRequired ? formRules.NOEmpty:formRules.ok"
                  :required="needeRequired"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="收款方开户银行"
                  v-model="busiDaTa.zjjg_skfkhyh"
                  :disabled="dis===1?false:true"
                  :rules="needeRequired ? formRules.NOEmpty:formRules.ok"
                  :required="needeRequired"
                ></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </template>
  </div>
</template>
<script>
import { formRules } from "@/common/validate-rules.js";
export default {
  data() {
    return {
      items: [
        // "中国银行股份有限公司连云港新浦支行",
        // "中国建设银行股份有限公司连云港城南支行",
        // "中国农业银行股份有限公司连云港分行营业部",
        // "交通银行股份有限公司连云港新浦支行",
        // "中国工商银行股份有限公司连云港分行营业部",
        // "中国邮政储蓄银行股份有限公司连云港分行营业部",
        // "上海浦东发展银行股份有限公司连云港分行",
        // "连云港东方农村商业银行营业部",
        // "南京银行股份有限公司连云港分行",
        // "江苏银行股份有限公司连云港苍梧支行",
        // "华夏银行股份有限公司连云港分行",
        // "苏州银行股份有限公司连云港分行",
        // "兴业银行股份有限公司连云港分行",
        // "江苏张家港农村商业银行股份有限公司连云港新浦支行",
        // "江苏太仓农村商业银行股份有限公司新浦支行",
        // "中国民生银行股份有限公司连云港分行",
        // "中国光大银行股份有限公司连云港分行营业部",
        // "恒丰银行股份有限公司连云港分行",
      ],
      grData: [],
      busiDaTa: {},
      hdjgdata: {},
      needeRequired: false,
      formRules,
    };
  },
  props: {
    item: {
      type: Array,
      default: () => {
        return [];
      },
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    title: {
      type: String,
      default: "",
    },
    hdjg: {
      type: Object,
      default: () => {
        return {};
      },
    },
    dis: {
      type: Number,
      default: 1,
    },
    editAble: {
      type: Boolean,
      default: true,
    },
  },
  async created() {
    await this.$http.get("/dictionary/getDic/zjjgyhmc").then((res) => {
      this.items = res;
    });
    this.grData = this.item;
    this.busiDaTa = this.data;
    this.hdjgdata = this.hdjg;
    if (!this.busiDaTa.zjjg_khyh) {
      this.busiDaTa.zjjg_khyh = this.items[0].dicvalue;
    }
    this.busiDaTa.zjjg_khyh = this.items[0].dicvalue;
    this.busiDaTa.zjjg_skfqc = this.grData[0].grqch;
  },
  watch: {
    item(nVal, oVal) {
      this.grData = nVal;
    },
    data(nVal, oVal) {
      this.busiDaTa = nVal;
    },
    hdjg: {
      deep: true,
      handler(nVal, oVal) {
        this.hdjgdata = nVal;
        this.$set(this.busiDaTa, "zjjg_jgje", this.hdjgdata.jd_cjjg);
      },
    },
    busiDaTa:{
      handler(nVal, oVal){
        if(nVal.zjjg_skfyhkh||nVal.zjjg_skfkhyh){
          this.needeRequired=true
        }
      },
      deep:true
    }
  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
}
</style>