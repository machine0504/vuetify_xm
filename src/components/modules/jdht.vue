<template>
  <v-container fluid>
    <v-card outlined>
      <!-- <v-card-title style="color:#F0AD4E">合同信息</v-card-title> -->
      <bit-title title="合同信息" style="margin-left:16px"></bit-title>
      <v-form>
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="付款方姓名"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="付款方银行卡号"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="付款方开户银行"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select
                auto-grow
                label="是否并案"
                :items="items"
                v-model="isbin"
                @change="selectData"
              ></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-select auto-grow label="付款方式" :items="daiState" v-model="isdai"></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" v-if="fkje==='付款金额'">
              <bit-date auto-grow label="付款时间"></bit-date>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow :label="fkje" suffix="元"></bit-input>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      items: ["并案", "不并案"],
      isbin: "并案",
      items1: ["商业贷款", "公积金贷款", "组合贷款"],
      items2: ["一次性付款", "分期付款", "其他方式"],
      daiState: [],
      isdai: "商业贷款",
      fkje: "贷款金额",
    };
  },
  created() {
    this.daiState = this.items1;
  },
  methods: {
    selectData(e) {
      if (e === this.items[0]) {
        this.daiState = this.items1;
        this.isdai = this.items1[0];
        this.fkje = "贷款金额";
      } else {
        this.daiState = this.items2;
        this.isdai = this.items2[0];
        this.fkje = "付款金额";
      }
    },
  },
};
</script>