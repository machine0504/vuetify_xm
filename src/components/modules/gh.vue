<template>
  <div style="padding:8px 0">
       <v-card outlined>
      <!-- <v-card-title style="color:#F0AD4E">水 电 气 有线电视联动过户</v-card-title> -->
      <bit-title title="水、电、气、有线电视联动过户" style="margin-left:16px"></bit-title>
              <span style="margin-left:28px;color:#ccc">线上过户时需填写,如果不需要线上过户请勿填写</span>
      <v-form>
        <v-container>
          <v-row>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="自来水用户号"></bit-input>
              <bit-input auto-grow label="自来水用户余额" suffix="元"></bit-input>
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
              <bit-input auto-grow label="供电用户余额" suffix="元"></bit-input>
              <div style="display:flex;align-items:center">
                <v-checkbox class="mx-2"></v-checkbox>
                <span style="font-size:16px;">
                  我已确认以上供电用户号及信息无误,同意线上过户
                  <!-- <span style="color:#F0AD4E">《供电用户过户协议》</span>愿意承担截止日期之后的费用。 -->
                </span>
              </div>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="燃气用户号"></bit-input>
              <bit-input auto-grow label="燃气用户余额" suffix="元"></bit-input>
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
              <bit-input auto-grow label="有线电视用户余额" suffix="元"></bit-input>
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
  methods:{
    selectData(){
      alert(565)
      this.$http.post('/form/validate/water',{
        account:'002115118'
      }).then(res=>{
        console.log(res)
      })
    }
  }
};
</script>

