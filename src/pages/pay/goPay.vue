<template>
  <v-container>
      <v-row no-gutters>
          <v-col cols="12" align="center" justify="center">
            <v-btn depressed fab dark color="#3198df">
                <v-icon large dark>mdi-cash-usd-outline</v-icon>
            </v-btn>
          </v-col>
          <v-col style="font-size:22px;" class="pa-3" cols="12" align="center" justify="center">
              一体化平台
          </v-col>
      </v-row>

      <v-card>
        <v-row cols="12" style="margin:10px;" align="center" justify="center">
            <v-col style="color:#c0c0c0;" cols="4">实付金额</v-col>
            <v-col cols="8" align="end">
                <v-text-field v-model="realMoney">
                    <v-icon slot="append">￥</v-icon>
                </v-text-field>
            </v-col>
        </v-row>

        <v-row cols="12" style="margin:10px;" align="center" justify="center">
            <v-col style="color:#c0c0c0;" cols="4">收款银行</v-col>
            <v-col cols="8" align="end"><v-select :items="items" v-model="selectModel"></v-select></v-col>
        </v-row>

        <v-row cols="12" style="margin:10px;">
            <v-col style="color:#c0c0c0;" cols="4">应付金额</v-col>
            <v-col cols="8" align="end">￥{{money}}</v-col>
        </v-row>
        <!-- <v-col style="font-size:34px;font-weight: bolder;" class="pa-3" cols="12" align="start" justify="start">
            ￥{{money}}
        </v-col> -->
        <v-row cols="12" style="margin:10px;">
            <v-col style="color:#c0c0c0;" cols="4">订单信息</v-col>
            <v-col cols="8" align="end">一体化平台-消费</v-col>
        </v-row>
        <v-col style="margin-top:20px;" class="pa-10" cols="12" align="center" justify="center">
            <v-btn @click="submit" style="width:80%;font-size:20px;" dark color="#3198df">
                立即支付
            </v-btn>
        </v-col>
      </v-card>
  </v-container>

</template>
<script>

import Vue from 'vue'
export default {
  components: {

  },
  data() {
    return {
        selectModel:'建设银行',
        items: ['建设银行', '中国银行', '招商银行', '工商银行'],
        realMoney:null,
        money:0,
        ywxh:"",
        ywbh:""
    };
  },
  created() {
    this.ywxh = this.$route.query.ywxh;
    this.ywbh = this.$route.query.ywbh;
    this.getPayList();
  },
  async mounted() { 

  },
  methods: {
    getPayList() {
        this.$http.post('/sfzj/list', { ywbh: this.ywbh }).then(res => {
            console.log('获取税费列表');
            console.log(res);
            this.shuiData = res.shui;
            this.zhuanRangZongJi = 0;
            this.zhuanRangData = [];
            this.chenShouZongJi = 0;
            this.chenShouData = [];
            this.ifNeedConfirm = false;
            for (let i = 0; this.shuiData.length > i; i++) {
                this.money = this.money + this.shuiData[i].xzhbqfs;
            }
            this.money = this.money.toFixed(2);//保留两位小数
        });
    },
    submit(){
        let data = {};
        data.hdxh = this.ywxh;
        data.ywbh = this.ywbh;
        data.yijian = "同意";
        this.$http.post('/workflow/submit', data).then(res => {
            console.log('立即支付');
            console.log(res);
            this.$message.success("支付成功!");
            this.$bit.router.push('/process', { ywbh: this.ywbh, ywxh: this.ywxh });
        });
    }
  }
};
</script>
<style>
.aaa{
    color: #c0c0c0;
    font-weight: bolder;
}
</style>
 