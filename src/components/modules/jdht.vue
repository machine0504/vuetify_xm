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
                <bit-select
                  auto-grow
                  label="付款方姓名"
                  :items="grData"
                  v-model="busiDaTa.zjjg_fkfqc"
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
                  label="付款方银行卡号"
                  v-model="busiDaTa.zjjg_fkfyhkh"
                  :disabled="dis===1?false:true"
                  :rules="needeRequired ? formRules.NOEmpty:formRules.ok"
                  :required="needeRequired"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="付款方开户银行"
                  v-model="busiDaTa.zjjg_fkfkhyh"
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
      grData: [],
      busiData: {},
      needeRequired: false,
      formRules,
    };
  },
  props: {
    title: {
      type: String,
      default: "",
    },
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
    dis: {
      type: Number,
      default: 1,
    },
    editAble: {
      type: Boolean,
      default: true,
    },
  },
  created() {
    this.grData = this.item;
    this.busiDaTa = this.data;
    if (!this.busiDaTa.zjjg_fkfqc || this.busiDaTa.zjjg_fkfqc === "") {
      this.busiDaTa.zjjg_fkfqc = this.grData[0].grqch;
    }
    // this.busiDaTa.zjjg_fkfqc = this.grData[0].grqch;
  },
  watch: {
    data(nVal, oVal) {
      this.busiData = nVal;
    },
    item(nVal, oVal) {
      this.grData = nVal;
    },
    busiData: {
      handler(nVal, oVal) {
        if (nVal.zjjg_fkfyhkh || nVal.zjjg_fkfkhyh) {
          this.needeRequired = true; //如果其中一个有值则都必填，否则非必填
        }
      },
      deep: true,
    },
  },
  methods: {},
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
}
</style>