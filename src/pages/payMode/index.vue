<template>
  <v-container>
    <v-card>
      <v-card-text class="box">
        <v-row>
          <v-col cols="12" class="flex">
            <div style="margin-right:20px;padding-top:12px;">
              <v-icon class="icon">mdi-checkbox-marked-circle</v-icon>
              <!-- <v-icon class="icon"  style="color:red">mdi-alpha-x-circle</v-icon> -->
            </div>
            <v-row>
              <v-col cols="12" class="title">
                订单提交成功，应付金额 <span style="color:red">￥8000.00</span>
              </v-col>
              <v-col cols="12" class="text">
                请您在提交订单后的 <span style="color:red">30分00秒</span> 内完成支付，否则订单会自动取消
              </v-col>
              <v-col cols="12" class="text mt-50">
                商品：iPhoneXS 256G
              </v-col>
              <v-col cols="12" class="text">
                订单号：2023153186186135
              </v-col>
              <v-col cols="12" class="text">
                收货地址：上海市XXXXXXXXX
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    <v-card style="margin-top:20px;padding-left:112px;">
      <v-card-title>
        <v-col cols="12" class="title">
          请选择支付方式
        </v-col>
      </v-card-title>
      <v-card-text class="box">
        <v-row>
          <v-radio-group v-model="mode">
            <v-radio value="yl" class="mt-20">
              <template v-slot:label>
                <div class="flex center">
                  <img width="50" src="./yl-pay.png" /> <span class="ml-20 mode-text">网银支付（推荐使用）</span>
                </div>
              </template>
            </v-radio>
            <v-radio value="wx" class="mt-20">
              <template v-slot:label>
                <div class="flex center">
                  <img width="50" src="./wx-pay.png" /> <span class="ml-20 mode-text">微信支付</span>
                </div>
              </template>
            </v-radio>
            <v-radio value="zfb" class="mt-20">
              <template v-slot:label>
                <div class="flex center">
                  <img width="50" src="./zfb-pay.png" /> <span class="ml-20 mode-text">支付宝</span>
                </div>
              </template>
            </v-radio>
          </v-radio-group>
          <v-col cols="12">
            <div class="button">其他支付方式</div>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-container>
</template>
<script>
import Vue from 'vue';
export default {
  components: {},
  data() {
    return {
      mode: ''
    };
  },
  created() {

  },
  async mounted() { },
  methods: {

  }
};
</script>
<style scoped>
.box {
  padding: 30px 0 20px 40px;
}
.flex {
  display: flex;
}
.center {
  align-items: center;
}
.text {
  color: #aaa;
}
.title {
  font-weight: bold;
}
.mt-50 {
  margin-top: 50px;
}
.ml-20 {
  margin-left: 20px;
}
.mt-20 {
  margin-top: 20px;
}
.mode-text {
  font-size: 20px;
  font-weight: bold;
}

.icon {
  font-size: 80px;
  color: #009fe8;
}
.button {
  padding: 20px;
  box-sizing: border-box;
  text-align: center;
  width: 230px;
  margin-left: -10px;
  border: 1px solid #009fe8;
  font-size: 18px;
  color: #009fe8;
  cursor: pointer;
}
</style>
