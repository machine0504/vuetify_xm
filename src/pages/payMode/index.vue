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
          <v-col cols="12">
            网银支付（推荐使用）
          </v-col>
          <v-col cols="12">
            微信支付
          </v-col>
          <v-col cols="12">
            支付宝支付
          </v-col>
          <v-col cols="12">
            其他支付方式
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
.text {
  color: #aaa;
}
.title {
  font-weight: bold;
}
.mt-50 {
  margin-top: 50px;
}
.icon {
  font-size: 80px;
  color: aqua;
}
</style>
