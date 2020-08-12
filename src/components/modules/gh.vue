<template>
  <div>
    <div class="bit-title"><bit-title :title="title"></bit-title></div>
    <v-card outlined>
      <!-- <v-card-title style="color:#F0AD4E">水 电 气 有线电视联动过户</v-card-title> -->
      <!-- <bit-title title="水、电、气、有线电视联动过户" style="margin-left:16px"></bit-title> -->
      <span style="margin-left:14px;color:#ccc">线上过户时需填写,如果不需要线上过户请勿填写</span>
      <v-form>
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="自来水用户号"></bit-input>
              <bit-input auto-grow label="自来水用户余额" suffix="元" disabled></bit-input>
              <div style="display:flex;align-items:center">
                <v-checkbox class="mx-2"></v-checkbox>
                <span style="font-size:16px;">
                  我已确认以上自来水用户号及信息无误,同意线上过户
                  <!-- <span style="color:#F0AD4E">《自来水用户过户协议》</span>愿意承担截止日期之后的费用。 -->
                </span>
              </div>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="供电用户号"></bit-input>
              <bit-input auto-grow label="供电用户余额" suffix="元" disabled></bit-input>
              <div style="display:flex;align-items:center">
                <v-checkbox class="mx-2"></v-checkbox>
                <span style="font-size:16px;">
                  我已确认以上供电用户号及信息无误,同意线上过户
                  <!-- <span style="color:#F0AD4E">《供电用户过户协议》</span>愿意承担截止日期之后的费用。 -->
                </span>
              </div>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="燃气用户号" @change="selectData"></bit-input>
              <bit-input auto-grow label="燃气用户余额" suffix="元" disabled></bit-input>
              <div style="display:flex;align-items:center">
                <v-checkbox class="mx-2"></v-checkbox>
                <span style="font-size:16px;">
                  我已确认以上燃气用户号及信息无误,同意线上过户
                  <!-- <span style="color:#F0AD4E">《燃气用户过户协议》</span>愿意承担截止日期之后的费用。 -->
                </span>
              </div>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="有线电视用户号"></bit-input>
              <bit-input auto-grow label="有线电视用户余额" suffix="元" disabled></bit-input>
              <div style="display:flex;align-items:center">
                <v-checkbox class="mx-2"></v-checkbox>
                <span style="font-size:16px;">
                  我已确认以上有线电视用户号及信息无误,同意线上过户
                  <!-- <span style="color:#F0AD4E">《有线电视用户过户协议》</span>愿意承担截止日期之后的费用。 -->
                </span>
              </div>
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
    return {};
  },
  props: {
    title: {
      type: String,
      default: "",
    },
  },
  methods: {
    selectData() {
      this.$http
        .post("/form/validate/electricity", {
          account: "1000010210",
        })
        .then((res) => {
          console.log(res);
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
    .add-btn{
    	min-width: initial !important;
    	padding: 0 !important;
    }
    .del-btn{
    	position: absolute;
    	right: 5px;
    	top: 2px;
    	z-index: 1;
    	min-width: initial !important;
    	padding: 0 !important;
    }
</style>

