<template>
  <v-container>
    <v-container>
          <v-card
            color="#385F73"
            dark
            dense
            v-if="zhuanRangData.length > 0"
          >
            <v-card-title class="headline"><v-icon>mdi-skype</v-icon>卖方</v-card-title>
            <v-col style="margin-left:25px;" cols="12" v-for="(item,index) in zhuanRangData" :key="index">
                <span>{{item.sfzjlb}}：{{item.xzhbqfs}}￥</span>
            </v-col>
            <v-col v-if="!ifNeedConfirm" cols="12" align="center" justify="center">
                <v-btn @click="zhuanRangZhifu" width="250" outlined light color="#fff">支付{{zhuanRangZongJi}}￥</v-btn>
            </v-col>
          </v-card>

          <v-card
            style="margin-top:20px;"
            color="#1F7087"
            dark
            dense
            v-if="chenShouData.length > 0"
          >
            <v-card-title class="headline"><v-icon>mdi-skype</v-icon>买方</v-card-title>
            <v-col style="margin-left:25px;" cols="12" v-for="(item,index) in chenShouData" :key="index">
                <span>{{item.sfzjlb}}：{{item.xzhbqfs}}￥</span>
            </v-col>
            <v-col v-if="!ifNeedConfirm" cols="12" align="center" justify="center">
                <v-btn @click="chenShouZhifu" width="250" outlined light color="#fff">支付{{chenShouZongJi}}￥</v-btn>
            </v-col>
          </v-card>


            <v-col v-if="ifNeedConfirm" cols="12" style="margin-top:25px;" align="center" justify="center">
                <v-btn @click="Confirm" width="100%" style="color:#fff" light color="#385F73">确认无误</v-btn>
            </v-col>
    </v-container>
  </v-container>

</template>
<script>

import Vue from 'vue'
export default {
  components: {

  },
  data() {
    return {
        ywbh:'',
        shuiData:[],
        zhuanRangZongJi:0,
        zhuanRangData:[],
        chenShouZongJi:0,
        chenShouData:[],
        ifNeedConfirm:false,
    };
  },
  created() {
      this.getPayList();
  },
  async mounted() { 

  },
  methods: {
    Confirm(){
        this.$http.post("/sfzj/taxDeclaration", {"ywbh":this.shuiData[0].ywbh}).then(res => {
            console.log("Confirm");
            console.log(res);
            this.getPayList();
        });
    },
    async zhuanRangZhifu(){
        let data = {};
        data.ywbh = this.zhuanRangData[0].ywbh;
        data.amount = this.zhuanRangZongJi;
        data.payItems = [];
        for(let i = 0; this.zhuanRangData.length > i; i++){
            if(this.zhuanRangData[i].sfzzt == "-1"){

            }
        }
        for(let i = 0; this.zhuanRangData.length > i; i++){
            data.payItems.push(this.zhuanRangData[i].sfzjxh);
        }
        await this.$http.post("/pay/createOrder", data).then(res => {
            console.log("发起下单");
            console.log(res);
            window.open(res.payUrl, '_blank');
        });
    },
    async chenShouZhifu(){
        let data = {};
        data.ywbh = this.chenShouData[0].ywbh;
        data.amount = this.chenShouZongJi;
        data.payItems = [];
        for(let i = 0; this.chenShouData.length > i; i++){
            data.payItems.push(this.chenShouData[i].sfzjxh);
        }
        await this.$http.post("/pay/createOrder", data).then(res => {
            console.log("发起下单");
            console.log(res);
            window.open(res.payUrl, '_blank');
        });
    },
    getPayList(){
        this.ywbh = this.$route.query.ywbh;
        // this.ywbh = "2020063000006";
        this.$http.post("/sfzj/list", {"ywbh": this.ywbh}).then(res => {
            console.log("获取税费列表");
            console.log(res);
            this.shuiData = res.shui;
            this.zhuanRangZongJi = 0;
            this.zhuanRangData = [];
            this.chenShouZongJi = 0;
            this.chenShouData = [];
            this.ifNeedConfirm = false;
            for(let i = 0; this.shuiData.length > i; i++){
                if(this.shuiData[i].sfzzt == "-1"){
                    this.ifNeedConfirm = true;
                }
                if(this.shuiData[i].sfzjs == "转让方"){
                    this.zhuanRangData.push(this.shuiData[i]);
                    this.zhuanRangZongJi = this.zhuanRangZongJi + this.shuiData[i].xzhbqfs;
                }
                if(this.shuiData[i].sfzjs == "承受方"){
                    this.chenShouData.push(this.shuiData[i]);
                    this.chenShouZongJi = this.chenShouZongJi + this.shuiData[i].xzhbqfs;
                }
            }
            this.zhuanRangZongJi = this.zhuanRangZongJi.toFixed(2);
            this.chenShouZongJi = this.chenShouZongJi.toFixed(2);

        });
    },
  }
};
</script>
<style>

</style>
 