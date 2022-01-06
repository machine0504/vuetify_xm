<template>
  <v-container>
    <v-card class="pa-3" v-if="allList.fei||allList.fksfk||allList.ldgh||allList.shui||allList.wxzj">
        <v-alert text color="info" v-if="allList.shui.length > 0&&!lb">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon color="info">mdi-skype</v-icon>税款</h4>

			<v-btn v-if="(shui_sfzzt=='-1') || (shui_sfzzt=='0')" color="info" style="position:absolute;top:20px;right:10px;" small outlined @click="toPay('shui')">支付</v-btn>

            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="info">{{shui_sfzzt | getSfzztName}}</v-chip>
            </div>
            <template v-if="allList.shui.length > 0">
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in allList.shui" :key="index">
                    <v-col cols="6" class="text-left">
                    {{ item.sfzjlb }}：
                    </v-col>
                    <v-col cols="6" class="text-right">
                    {{ item.xzhbqfs }}元
                    </v-col>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="deep-orange" v-if="allList.ldgh.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="deep-orange">mdi-lightbulb-multiple-outline</v-icon>水电气</h4>
            
			<v-btn v-if="(ldgh_sfzzt=='-1') || (ldgh_sfzzt=='0')" color="deep-orange" style="position:absolute;top:20px;right:10px;" small outlined @click="toPay('ldgh')">支付</v-btn>

            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="deep-orange">{{ldgh_sfzzt | getSfzztName}}</v-chip>
            </div>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.ldgh" :key="index">
                <v-col cols="6" class="text-left">
                {{ item.sfzjlb }}
                </v-col>
                <v-col cols="6" class="text-right">
                {{ item.xzhbqfs }}元
                </v-col>
            </v-row>
        </v-alert>

        <v-alert text color="green" v-if="allList.fei.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="green">mdi-feather</v-icon>{{lb?'税+登记费':'登记费'}}</h4>

			<v-btn v-if="(fei_sfzzt=='-1') || (fei_sfzzt=='0')" color="green" style="position:absolute;top:20px;right:10px;" small outlined @click="toPay('fei')">支付</v-btn>

            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="green">{{fei_sfzzt | getSfzztName}}</v-chip>
            </div>
            <template v-if="allList.shui.length > 0&&lb">
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in allList.shui" :key="index">
                    <v-col cols="6" class="text-left">
                    {{ item.sfzjlb }}：
                    </v-col>
                    <v-col cols="6" class="text-right">
                    {{ item.xzhbqfs }}元
                    </v-col>
                </v-row>
            </template>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.fei" :key="index+'1'">
                <v-col cols="6" class="text-left">
                {{ item.sfzjlb }}
                </v-col>
                <v-col cols="6" class="text-right">
                {{ item.xzhbqfs }}元
                </v-col>
            </v-row>
        </v-alert>




        <v-row cols="12">
            <v-col style="color:#c0c0c0;" cols="6">总金额</v-col>
            <v-col cols="6" align="end">{{zje}}元</v-col>
        </v-row>


    </v-card>


    <!-- 未获取到或匹配到数据 start -->
    <template v-else>
        <bit-empty tip="未获取到数据">
            <template v-slot:btn>
                <v-btn depressed small @click="getPayList" color="primary">
                    <v-icon size="18">mdi-refresh</v-icon>
                    <span style="line-height: 20px;">刷新</span>
                </v-btn>
            </template>
        </bit-empty>
    </template>
    <!-- 未获取到或匹配到数据 end -->


  <div class="text-center">
    <v-bottom-sheet v-model="sheet">
      <v-sheet class="text-center pa-4" height="330px">
        <!-- <v-btn
          class="mt-0"
          style="position:relative;left:10px;top:10px;"
          text
          color="red"
          @click="sheet = !sheet"
        >close</v-btn> -->
        <v-row cols="12" align="center" justify="center">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">支付方式</v-col>
            <v-col cols="6" align="end">
                <v-select :items="payTypeData" v-model="payType" item-text="name" item-value="value"></v-select>
            </v-col>
        </v-row>

        <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">订单信息</v-col>
            <v-col cols="6" align="end">一体化平台-消费</v-col>
        </v-row>

        <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">付款金额</v-col>
            <v-col cols="6" align="end">{{lb?zje:zhiFuJinEr}}元</v-col>
        </v-row>

        <v-col style="margin-top:10px;" class="pa-10" cols="12" align="center" justify="center">
            <v-btn @click="pay1" width="250" dark color="#3198df">立即支付</v-btn>
        </v-col>
      </v-sheet>
    </v-bottom-sheet>
  </div>

  </v-container>

</template>
<script>
import Vue from 'vue'
export default {
  components: {

  },
  data() {
    return {
        sheet: false,
        checkbox1:false,
        checkbox1_2:false,
        checkbox2:false,
        checkbox3:false,
        checkbox4:false,
        checkbox5:false,
        shuiData: [],
        allList:[],
        zhuanRangZongJi: 0,
        zhuanRangData: [],
        chenShouZongJi: 0,
        chenShouData: [],
        ifNeedConfirm: false,
        payType:'zhifubao',
        items: ['建设银行', '中国银行', '招商银行', '工商银行'],
        payTypeData:[
            {
                "value":"zhifubao",
                "name":"支付宝"
            },
            {
                "value":"yunshanfu",
                "name":"云闪付"
            }
        ],
        realMoney:null,
        zje:0,
        zhiFuJinEr:0,
        ywxh:"",
        ywbh:"",
        ids:[],
        payOrderNo:"",
        orderNo:"",
        payItemsId:[],
        keZhiFu:false,
        // allList.fksfk||allList.ldgh||allList.shui||allList.wxzj
        fksfk_sfzzt:null,
        ldgh_sfzzt:null,
        fei_sfzzt:null,
        wxzj_sfzzt:null,
        shui_sfzzt:null,
        zhuanRang_sfzzt:null,
        chenShou_sfzzt:null,
        payItems:[],
        lb:window.baseConfig.lb.indexOf('测试')!=-1
    };
  },
  filters:{
      getSfzztName(sfzzt){
          if(sfzzt == -1){//未申报，可发起申报
              return "未支付";
          }
          if(sfzzt == 0){//已申报
              return "已申报";
          }
          if(sfzzt == 1){//已支付成功
              return "已支付";
          }
          if(sfzzt == 2){//已支付、待确认
              return "待确认";
          }
          if(sfzzt == 3){//支付失败
              return "支付失败";
          }
          return "核实中";
      }
  },
  created() {
    this.ywxh = this.$route.query.ywxh;
    this.ywbh = this.$route.query.ywbh;
    this.getPayList();
  },
  async mounted() { 

  },
  methods: {
    checkboxBt(item,checkbox){
        console.log('checkboxBt');
        console.log(item);
        console.log(checkbox);
        let money = 0;
        for(let i = 0;item.length > i; i++){
            money = (money*100 + item[i].xzhbqfs*100)/100;
        }
        console.log('money');
        console.log(money);
        if(checkbox == false){
            this.zhiFuJinEr = (this.zhiFuJinEr*100 - money*100)/100;
        }else{
            this.zhiFuJinEr = (this.zhiFuJinEr*100 + money*100)/100;
        }
        console.log('zhiFuJinEr');
        console.log(this.zhiFuJinEr);
        // this.zhiFuJinEr = this.zhiFuJinEr.toFixed(2);

    },
    goTaxDeclaration(){
        Vue.prototype.$loading.show();
        this.$http.post('/sfzj/taxDeclaration', { ywbh: this.shuiData[0].ywbh }).then(res => {
            Vue.prototype.$loading.hide();
            console.log('Confirm');
            console.log(res);
            this.getPayList();
        });
    },
    async getPayList() {
        Vue.prototype.$loading.show();
        this.$http.post('/sfzj/list', { ywbh: this.ywbh }).then(res => {
            Vue.prototype.$loading.hide();
            console.log('获取税费列表');
            console.log(res);
            res.fei = [];
            let shui = [];
            for(let i = 0;res.shui.length > i; i++){//将税和费分开
                if(res.shui[i].sm == "不动产系统"){//费
                    res.fei.push(res.shui[i]);
                }
                if(res.shui[i].sm == "税务系统"){//税
                    shui.push(res.shui[i]);
                }
            }
            res.shui = shui;
            console.log('获取税费列表2');
            console.log(res);
            this.allList = res;
            this.shuiData = res.shui;
            this.zhuanRangZongJi = 0;
            this.zhuanRangData = [];
            this.chenShouZongJi = 0;
            this.chenShouData = [];
            this.zje = 0;
            this.ifNeedConfirm = false;
            this.fksfk_sfzzt = null;
            this.ldgh_sfzzt = null;
            this.fei_sfzzt = null;
            this.wxzj_sfzzt = null;
            this.zhuanRang_sfzzt = null;
            this.chenShou_sfzzt = null;

            //总金额-------
            this.keZhiFu = false;
                //sfzzt获取状态fei
            if(this.allList.fei.length > 0){
                this.fei_sfzzt = this.allList.fei[0].sfzzt;
            }
            for(let i = 0; this.allList.fei.length > i; i++){
                this.zje = (this.zje*100 + this.allList.fei[i].xzhbqfs*100)/100;
                if(this.allList.fei[i].sfzzt == "-1" || this.allList.fei[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                //sfzzt获取状态fei
                if(this.allList.fei[i].xzhbqfs != 0){
                    this.fei_sfzzt = this.allList.fei[i].sfzzt;
                }
            }

                //sfzzt获取状态ldgh
            if(this.allList.ldgh.length > 0){
                this.ldgh_sfzzt = this.allList.ldgh[0].sfzzt;
            }
            for(let i = 0; this.allList.ldgh.length > i; i++){
                this.zje = (this.zje*100 + this.allList.ldgh[i].xzhbqfs*100)/100;
                if(this.allList.ldgh[i].sfzzt == "-1" || this.allList.ldgh[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                //sfzzt获取状态ldgh
                if(this.allList.ldgh[i].xzhbqfs != 0){
                    this.ldgh_sfzzt = this.allList.ldgh[i].sfzzt;
                }
            }

                //sfzzt获取状态shui
            if(this.allList.shui.length > 0){
                this.shui_sfzzt = this.allList.shui[0].sfzzt;
            }
            for(let i = 0; this.allList.shui.length > i; i++){
                this.zje = (this.zje*100 + this.allList.shui[i].xzhbqfs*100)/100;
                if(this.allList.shui[i].sfzzt == "-1" || this.allList.shui[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                //sfzzt获取状态shui
                if(this.allList.shui[i].xzhbqfs != 0){
                    this.shui_sfzzt = this.allList.shui[i].sfzzt;
                }
            }
        });
    },
    async pay1(){
        let data = {};
        data.ywbh = this.ywbh;
        data.amount = this.lb?this.zje:this.zhiFuJinEr;
        data.payItems = this.payItems;
        data.payType = this.payType;
        data.phoneType = "android";//默认安卓端

        //移动端------
        let u = navigator.userAgent;
        let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
        let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        if(isAndroid){//这个是安卓操作系统
            data.phoneType = "android";
        }
        if(isIOS){//这个是ios操作系统
            data.phoneType = "ios";
        }

        await this.$http.post('/pay/createOrder', data).then(res => {
            this.$bit.router.push('/goThreePage',{payUrl: res.payUrl});
            this.getPayList();
        });
    },
    async submit(){
        let data = {};
        data.hdxh = this.ywxh;
        data.ywbh = this.ywbh;
        data.yijian = "同意";

        this.$http.post('/workflow/submit', data).then(res => {
            console.log('立即支付');
            console.log(res);
            this.$message.success("支付成功!");
            this.$bit.router.back();
        });
    },
    toPay(type){
        let userinfo = JSON.parse(this.$bit.storage.getItem('_userinfo'))
        if(type == "shui"){
            // this.allList.shui
            //7.29 赵友加要求 交税 分增量房
            this.$api.queryDetailData({ ywbh: this.ywbh }).then(async (res) => {
                if(res.hd.llywmc.indexOf('现房')!=-1){
                    let url='http://222.189.10.17:54879/zrr/templates/csfw/wdlyg/wdlygzlf/skxx.html?'
                    let parm=`ythywid=${this.ywbh}`
                    // let p=encodeURIComponent(`${parm}`)
                    // window.location.href=url+parm
                    window.bitPlugins.bitWebView(`${url+parm}`)
                    // console.log(url+p);
                }
                else{
                    let url = 'http://222.189.10.17:54879/zrr/templates/csfw/wdlyg/wdlygclf/clfsb.html?';
                    let parm = `token=sfjklsfdjlsf&fcjycjxxuuid=${this.allList.shui[0].swuuid.substring(6)}&sfzjhm=${userinfo.zjhm}&nsrmc=${userinfo.grqch}`;
                    console.log("parm");
                    console.log(parm);
                    let p =  encodeURIComponent(`${parm}`);
                    window.bitPlugins.bitWebView(`${url+p}`)
                    console.log("url+p");
                    console.log(url+p);
                }
            })
        }
        if(type == "fei"){
            this.zhiFuJinEr = 0;
            this.payItems = [];
            for (let i = 0; i < this.allList.fei.length; i++) {
                this.zhiFuJinEr = (this.zhiFuJinEr*100 + this.allList.fei[i].xzhbqfs*100)/100;
                if(this.allList.fei[i].sfzzt != "1"){
                    this.payItems.push(this.allList.fei[i].sfzjxh);
                }
            }
            this.sheet = !this.sheet;
        }
        if(type == "ldgh"){
            this.zhiFuJinEr = 0;
            this.payItems = [];
            for (let i = 0; i < this.allList.ldgh.length; i++) {
                this.zhiFuJinEr = (this.zhiFuJinEr*100 + this.allList.ldgh[i].xzhbqfs*100)/100;
                if(this.allList.ldgh[i].sfzzt != "1"){
                    this.payItems.push(this.allList.ldgh[i].sfzjxh);
                }
            }
            this.sheet = !this.sheet;
        }
    },
  }
};
</script>
<style>
.aaa{
    color: #c0c0c0;
    font-weight: bolder;
}
</style>
 