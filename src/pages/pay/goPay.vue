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
            <v-col style="color:#c0c0c0;" cols="6">收款银行</v-col>
            <v-col cols="6" align="end"><v-select :items="items" v-model="selectModel"></v-select></v-col>
        </v-row>

        <v-row cols="12" style="margin:10px;">
            <v-col style="color:#c0c0c0;" cols="6">应付金额</v-col>
            <v-col cols="6" align="end">{{zje}}元</v-col>
        </v-row>

        <v-row cols="12" style="margin:10px;" align="center" justify="center">
            <v-col style="color:#c0c0c0;" cols="6">本次付款金额</v-col>
            <v-col cols="6" align="end">
                <v-text-field v-model="realMoney">
                    <v-icon small slot="append">元</v-icon>
                </v-text-field>
                <!-- <v-input v-model="realMoney" suffix="元"></v-input> -->
            </v-col>
        </v-row>




        <!-- <v-col style="font-size:34px;font-weight: bolder;" class="pa-3" cols="12" align="start" justify="start">
            元{{zje}}
        </v-col> -->
        <v-row cols="12" style="margin:10px;">
            <v-col style="color:#c0c0c0;" cols="6">订单信息</v-col>
            <v-col cols="6" align="end">一体化平台-消费</v-col>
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
import baseUrl from '@/common/baseurl.js';
import Vue from 'vue'
export default {
  components: {

  },
  data() {
    return {
        selectModel:'建设银行',
        items: ['建设银行', '中国银行', '招商银行', '工商银行'],
        realMoney:null,
        zje:0,
        ywxh:"",
        ywbh:"",
        ids:[],
        payOrderNo:"",
        orderNo:"",
    };
  },
  created() {
    this.ywxh = this.$route.query.ywxh;
    this.ywbh = this.$route.query.ywbh;
    this.zje = this.$route.query.zje;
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
                this.ids.push(this.shuiData[i].sfzjxh);
            }
        });
    },
    async submit(){
        // this.payOrderNo = "";
        // this.orderNo = "";
        // for(let i = 0;8 > i; i++){
        //     this.payOrderNo = this.payOrderNo + "" + Math.floor(Math.random() * 10 + 0);
        // }
        // for(let i = 0;8 > i; i++){
        //     this.orderNo = this.orderNo + "" + Math.floor(Math.random() * 10 + 0);
        // }

        let data = {};
        data.hdxh = this.ywxh;
        data.ywbh = this.ywbh;
        data.yijian = "同意";

        // let data2 = {};
        // data2.ids = this.ids;
        // data2.ywbh = this.ywbh;
        // data2.orderInfo = {};
        // data2.orderInfo.payOrderNo = this.payOrderNo;
        // data2.orderInfo.orderNo = this.orderNo;
        if(!this.realMoney){
            this.$message.error("请填入本次付款金额!");
            return;
        }
        this.$http.post('/workflow/submit', data).then(res => {
            console.log('立即支付');
            console.log(res);
            this.$message.success("支付成功!");
            this.$bit.router.push('/jiaoKuan');
        });
        // if(baseUrl.version == "test"){
        //     //  this.$http2.post('/sfzj/paying', data2).then(res => {
        //     // });

        //     this.$message.success("支付成功!");
        //     console.log("2222");
        //     Vue.prototype.$loading.show();
        //     await setTimeout(()=>{
        //         console.log("3333");
        //         Vue.prototype.$loading.hide();
        //         this.$bit.router.push('/jiaoKuan');
        //         console.log("1111");
        //     },3000);

        // }else{
        //     this.$http.post('/workflow/submit', data).then(res => {
        //         console.log('立即支付');
        //         console.log(res);
        //         this.$message.success("支付成功!");
        //         this.$bit.router.push('/process', { ywbh: this.ywbh, ywxh: this.ywxh });
        //     });
        // }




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
 