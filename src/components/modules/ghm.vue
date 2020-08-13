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
                <bit-input auto-grow label="自来水用户号" @change="selectWaterData"></bit-input>
                <bit-input auto-grow label="自来水用户余额" suffix="元" disabled v-model="water.ye"></bit-input>
                <div style="display:flex;align-items:center">
                  <v-checkbox class="mx-2"></v-checkbox>
                  <span style="font-size:16px;">
                    已确认信息无误,阅读并同意<span style="color:#007AFF;">《自来水用户过户协议》</span>,愿意承担截止日期之后的费用。
                  </span>
                </div>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="供电用户号" @change="selectElectricityData"></bit-input>
                <bit-input auto-grow label="供电用户余额" suffix="元" disabled v-model="electricity.ye"></bit-input>
                <div style="display:flex;align-items:center">
                  <v-checkbox class="mx-2"></v-checkbox>
                  <span style="font-size:16px;">
                   已确认信息无误,阅读并同意<span style="color:#007AFF;">《供电用户过户协议》</span>,愿意承担截止日期之后的费用。
                  </span>
                </div>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="燃气用户号" @change="selectGasData"></bit-input>
                <bit-input auto-grow label="燃气用户余额" suffix="元" disabled v-model="gas.ye"></bit-input>
                <div style="display:flex;align-items:center">
                  <v-checkbox class="mx-2"></v-checkbox>
                  <span style="font-size:16px;">
                    已确认信息无误,阅读并同意<span style="color:#007AFF;">《燃气用户过户协议》</span>,愿意承担截止日期之后的费用。
                  </span>
                </div>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="有线电视用户号" @change="selectTvData"></bit-input>
                <bit-input auto-grow label="有线电视用户余额" suffix="元" disabled v-model="tv.ye"></bit-input>
                <div style="display:flex;align-items:center">
                  <v-checkbox class="mx-2"></v-checkbox>
                  <span style="font-size:16px;">
                    已确认信息无误,阅读并同意<span style="color:#007AFF;">《有线电视用户过户协议》</span>,愿意承担截止日期之后的费用。
                  </span>
                </div>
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
      water: {
        ye: "",
      },
      electricity: {
        ye: "",
      },
      gas: {
        ye: "",
      },
      tv: {
        ye: "",
      },
      grData: [],
    };
  },
  props: {
    title: {
      type: String,
      default: "",
    },
    data: {
      type: Array,
      default: () => {
        return [];
      },
    },
  },
  created() {
    this.grData = this.data;
  },
  watch: {
    data(nVal, oVal) {
      this.grData = nVal;
    },
  },
  methods: {
    selectWaterData() {
      this.$http
        .post("/form/validate/water", {
          account: "00235793",
        })
        .then((res) => {
          console.log(res);
          this.grData.push({
            type: "water",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
          });
          this.water.ye = res.fy.YSFZHYE;
        });
    },
    selectElectricityData() {
      this.$http
        .post("/form/validate/electricity", {
          account: "1000002955",
        })
        .then((res) => {
          console.log(res);
          this.grData.push({
            type: "electricity",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
          });
          this.electricity.ye = res.fy.YSFZHYE;
        });
    },
    selectGasData() {
      this.$http
        .post("/form/validate/gas", {
          account: "1000002955",
        })
        .then((res) => {
          this.grData.push({
            type: "gas",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
          });
          this.gas.ye = res.fy.YSFZHYE;
        });
    },
    selectTvData() {
      this.$http
        .post("/form/validate/tv", {
          account: "9218767",
        })
        .then((res) => {
          this.grData.push({
            type: "tv",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
          });
          this.tv.ye = res.fy.YSFZHYE;
        });
    },
  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
}
.zj-title {
  padding: 0 10px;
  color: #999;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
}
.del-btn {
  position: absolute;
  right: 5px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
</style>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
}
</style>

