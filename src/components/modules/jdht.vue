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
            <template v-if="isbinan">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="并案方式"
                  v-model="isbin"
                  disabled
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select auto-grow label="付款方式" :items="items1" v-model="isdai"></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="贷款金额" suffix="元"></bit-input>
              </v-col>
            </template>
            <template v-else>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="并案方式"
                  v-model="isnobin"
                  disabled
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select auto-grow label="付款方式" :items="items2" v-model="isnodai"></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-date auto-grow label="付款时间"></bit-date>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="付款金额" suffix="元"></bit-input>
              </v-col>
            </template>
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
      isbinan:true,
      isbin: "并案",
      isnobin:'不并案',
      items1: ["商业贷款", "公积金贷款", "组合贷款"],
      items2: ["一次性付款", "分期付款", "其他方式"],
      isdai: "商业贷款",
      isnodai:"一次性付款",
    };
  },
  created() {
    
  },
  methods: {

  },
};
</script>