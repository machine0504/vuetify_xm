<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title :title="title"></bit-title>
    </div>
    <template>
      <div class="modules-content">
        <v-card class="pt-6" outlined>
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
                ></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select
                  auto-grow
                  label="付款方开户银行"
                  v-model="busiDaTa.zjjg_fkfkhyh"
                  :items="items"
                ></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="付款方银行卡号" v-model="busiDaTa.zjjg_fkfyhkh"></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </template>
  </div>
</template>
<script>
export default {
  data() {
    return {
      grData: [],
      busiData: {},
      items: ["建设银行", "工商银行"],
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
  },
  created() {
    this.grData = this.item;
    console.log(898, this.grData);
    this.busiDaTa = this.data;
    this.busiDaTa.zjjg_fkfkhyh = "建设银行";
    this.busiDaTa.zjjg_fkfqc = this.grData[0].grqch;
  },
  watch: {
    data(nVal, oVal) {
      this.busiData = nVal;
    },
    item(nVal, oVal) {
      this.grData = nVal;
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