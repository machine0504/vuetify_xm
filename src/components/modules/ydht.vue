<template>
  <div>
    <bit-title title="收款信息"></bit-title>
    <v-card outlined>
      <v-form>
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="资金监管金额" suffix="元" v-model="busiDaTa.zjjg_jgje"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select auto-grow label="资金监管银行名称" v-model="busiDaTa.zjjg_khyh" :items="items"></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select
                auto-grow
                label="收款方姓名"
                :items="grData"
                v-model="busiDaTa.zjjg_skfqc"
                itemValue="grqch"
                itemText="grqch"
              ></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="收款方银行卡号" v-model="busiDaTa.zjjg_skfyhkh"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="收款方开户银行" v-model="busiDaTa.zjjg_skfkhyh"></bit-input>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
    </v-card>
  </div>
</template>
<script>
export default {
  data() {
    return {
      items: ["建设银行", "工商银行"],
      grData: [],
      busiDaTa:{}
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
  },
  created() {
    this.grData = this.item;
    this.busiDaTa=this.data
    this.busiDaTa.zjjg_khyh='建设银行',
    this.busiDaTa.zjjg_skfqc=this.grData[0].grqch
  },
  watch: {
    item(nVal, oVal) {
      this.grData = nVal;
    },
    data(nVal, oVal){
      this.busiDaTa=nVal
    }
  },
};
</script>