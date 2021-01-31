<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title :title="title"></bit-title>
    </div>
    <template>
      <div class="modules-content">
        <v-card class="pt-6" outlined>
          <v-card-text class="pa-2 pb-3 pt-1">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="自来水用户号" v-model="water.account" disabled></bit-input>
                <bit-input auto-grow label="自来水用户坐落" v-model="water.zl" disabled></bit-input>
                <bit-input auto-grow label="自来水用户余额" suffix="元" disabled v-model="water.ye"></bit-input>
                <div style="display:flex;align-items:center">
                  <v-checkbox class="mx-2"></v-checkbox>
                  <span style="font-size:16px;">
                    已确认信息无误,阅读并同意<span style="color:#007AFF;">《自来水用户过户协议》</span>,愿意承担截止日期之后的费用。
                  </span>
                </div>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="供电用户号" v-model="electricity.account" disabled></bit-input>
                <bit-input auto-grow label="供电用户坐落" v-model="electricity.zl" disabled></bit-input>
                <bit-input auto-grow label="供电用户余额" suffix="元" disabled v-model="electricity.ye"></bit-input>
                <div style="display:flex;align-items:center">
                  <v-checkbox class="mx-2"></v-checkbox>
                  <span style="font-size:16px;">
                   已确认信息无误,阅读并同意<span style="color:#007AFF;">《供电用户过户协议》</span>,愿意承担截止日期之后的费用。
                  </span>
                </div>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="燃气用户号" v-model="gas.account" disabled></bit-input>
                <bit-input auto-grow label="燃气用户坐落" v-model="gas.zl" disabled></bit-input>
                <bit-input auto-grow label="燃气用户余额" suffix="元" disabled v-model="gas.ye"></bit-input>
                <div style="display:flex;align-items:center">
                  <v-checkbox class="mx-2"></v-checkbox>
                  <span style="font-size:16px;">
                    已确认信息无误,阅读并同意<span style="color:#007AFF;">《燃气用户过户协议》</span>,愿意承担截止日期之后的费用。
                  </span>
                </div>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input auto-grow label="有线电视用户号" v-model="tv.account" disabled></bit-input>
                <bit-input auto-grow label="有线电视用户坐落" v-model="tv.zl" disabled></bit-input>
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
        account:"",
        zl:""
      },
      electricity: {
        ye: "",
        account:"",
        zl:""
      },
      gas: {
        ye: "",
        account:"",
        zl:""
      },
      tv: {
        ye: "",
        account:"",
        zl:""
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
       this.grData.forEach((v,i)=>{
      if(v.type==='water'){
        this.water.account=v.accountNo
        this.water.ye=v.ye
        this.water.zl=v.zl
      }else if(v.type==='electricity'){
        this.electricity.account=v.accountNo
        this.electricity.ye=v.ye
        this.electricity.zl=v.zl
      }else if(v.type==='gas'){
        this.gas.account=v.accountNo
        this.gas.ye=v.ye
        this.gas.zl=v.zl
      }else{
        this.tv.account=v.accountNo
        this.tv.ye=v.ye
        this.tv.zl=v.zl
      }
    })
  },
  methods: {

  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
	position: relative;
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

