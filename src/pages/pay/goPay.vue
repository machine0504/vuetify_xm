<template>
  <v-container>
    <v-card class="pa-3" v-if="allList.fei||allList.fksfk||allList.ldgh||allList.shui||allList.wxzj">
        <v-alert text color="info" v-if="chenShouData.length > 0">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon color="info">mdi-skype</v-icon>税款(买方)</h4>
            <!-- <v-checkbox  v-if="(chenShou_sfzzt=='-1') || ifAmazon || (chenShou_sfzzt=='0')" color="info" @change="checkboxBt(chenShouData,checkbox1)" style="position:absolute;top:0px;right:0px;" v-model="checkbox1" label="">
            </v-checkbox> -->
            <div v-if="(chenShou_sfzzt=='-1') || ifAmazon || (chenShou_sfzzt=='0')" style="position:absolute;top:20px;right:10px;">
            </div>
            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="info">{{chenShou_sfzzt | getSfzztName}}</v-chip>
            </div>
            <template v-if="chenShouData.length > 0">
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in chenShouData" :key="index">
                    <v-col cols="6" class="text-left">
                    {{ item.sfzjlb }}：
                    </v-col>
                    <v-col cols="6" class="text-right">
                    {{ item.xzhbqfs }}元
                    </v-col>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="info" v-if="zhuanRangData.length > 0">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon color="info">mdi-skype</v-icon>税款(卖方)</h4>
            <!-- <v-checkbox v-if="(zhuanRang_sfzzt=='-1') || ifAmazon || (zhuanRang_sfzzt=='0')" color="info" @change="checkboxBt(zhuanRangData,checkbox1_2)" style="position:absolute;top:0px;right:0px;" v-model="checkbox1_2" label="">
            </v-checkbox> -->
            <div v-if="(chenShou_sfzzt=='-1') || ifAmazon || (chenShou_sfzzt=='0')" style="position:absolute;top:20px;right:10px;">
            </div>
            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="info">{{zhuanRang_sfzzt | getSfzztName}}</v-chip>
            </div>
            <template v-if="zhuanRangData.length > 0">
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in zhuanRangData" :key="index">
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
            <!-- <v-checkbox v-if="(ldgh_sfzzt=='-1') || ifAmazon || (ldgh_sfzzt=='0')" @change="checkboxBt(allList.ldgh,checkbox2)" color="deep-orange" style="position:absolute;top:0px;right:0px;" v-model="checkbox2" label="">
            </v-checkbox> -->
            <div v-if="(chenShou_sfzzt=='-1') || ifAmazon || (chenShou_sfzzt=='0')" style="position:absolute;top:20px;right:10px;">
            </div>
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

        <!-- <v-alert text color="green" v-if="allList.fei.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="green">mdi-feather</v-icon>登记费</h4>
            <v-checkbox v-if="(fei_sfzzt=='-1') || ifAmazon || (fei_sfzzt=='0')" @change="checkboxBt(allList.fei,checkbox3)" color="green" style="position:absolute;top:0px;right:0px;" v-model="checkbox3" label="">
            </v-checkbox>
            <div v-if="(chenShou_sfzzt=='-1') || ifAmazon || (chenShou_sfzzt=='0')" style="position:absolute;top:20px;right:10px;">
            </div>
            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="green">{{fei_sfzzt | getSfzztName}}</v-chip>
            </div>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.fei" :key="index">
                <v-col cols="6" class="text-left">
                {{ item.sfzjlb }}
                </v-col>
                <v-col cols="6" class="text-right">
                {{ item.xzhbqfs }}元
                </v-col>
            </v-row>
        </v-alert> -->
            
        <v-alert text color="blue-grey" v-if="allList.fksfk.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="blue-grey">mdi-currency-usd-circle-outline</v-icon>房款/首付款</h4>
            <!-- <v-checkbox v-if="(fksfk_sfzzt=='-1') || ifAmazon || (fksfk_sfzzt=='0')" @change="checkboxBt(allList.fksfk,checkbox4)" color="blue-grey" style="position:absolute;top:0px;right:0px;" v-model="checkbox4" label="">
            </v-checkbox> -->
            <div v-if="(chenShou_sfzzt=='-1') || ifAmazon || (chenShou_sfzzt=='0')" style="position:absolute;top:20px;right:10px;">
            </div>
            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="blue-grey">{{fksfk_sfzzt | getSfzztName}}</v-chip>
            </div>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.fksfk" :key="index">
                <v-col cols="6" class="text-left">
                {{ item.sfzjlb }}
                </v-col>
                <v-col cols="6" class="text-right">
                {{ item.xzhbqfs }}元
                </v-col>
            </v-row>
        </v-alert>
 
        <v-alert text color="orange" v-if="allList.wxzj.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="orange">mdi-tools</v-icon>维修资金</h4>
            <!-- <v-checkbox v-if="(wxzj_sfzzt=='-1') || ifAmazon || (wxzj_sfzzt=='0')" @change="checkboxBt(allList.wxzj,checkbox5)" color="orange" style="position:absolute;top:0px;right:0px;" v-model="checkbox5" label="">
            </v-checkbox> -->
            <div v-if="(chenShou_sfzzt=='-1') || ifAmazon || (chenShou_sfzzt=='0')" style="position:absolute;top:20px;right:10px;">
            </div>
            <div v-else style="position:absolute;top:20px;right:10px;">
                <v-chip dark small color="orange">{{wxzj_sfzzt | getSfzztName}}</v-chip>
            </div>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.wxzj" :key="index">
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
        <v-row cols="12">
            <v-spacer></v-spacer>
            <v-col cols="6" align="end" style="color: #F0AD4E;font-size: 14px;margin-top:-20px;">{{zjeCN}}</v-col>
        </v-row>

        <v-col style="margin-top:20px;" class="pa-8" cols="12" align="center" justify="center">
            <v-btn v-if="ifNeedConfirm && !ifAmazon" @click="goTaxDeclaration" width="160" outlined color="#3198df">税款申报</v-btn>
            <v-btn v-else-if="keZhiFu" @click="submit1" width="250" outlined color="#3198df">支付{{zhiFuJinEr}}元</v-btn>
        </v-col>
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
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">收款银行</v-col>
            <v-col cols="6" align="end">
                <!-- <v-select :items="items" v-model="selectModel"></v-select> -->
                <v-select :items="zfyhData" v-model="selectModel" item-text="dickey" item-value="dicvalue"></v-select>
            </v-col>
        </v-row>

        <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">订单信息</v-col>
            <v-col cols="6" align="end">一体化平台-消费</v-col>
        </v-row>

        <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">付款金额</v-col>
            <v-col cols="6" align="end">{{zhiFuJinEr}}元</v-col>
        </v-row>

        <v-col style="margin-top:10px;" class="pa-10" cols="12" align="center" justify="center">
            <!-- <v-btn @click="submit" style="width:80%;font-size:20px;" dark color="#3198df">
                立即支付
            </v-btn> -->
            <v-btn @click="submit" width="250" dark color="#3198df">立即支付</v-btn>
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
        zjeCN:'',
        sheet: false,
        checkbox1:true,
        checkbox1_2:true,
        checkbox2:true,
        checkbox3:true,
        checkbox4:true,
        checkbox5:true,
        shuiData: [],
        allList:[],
        zhuanRangZongJi: 0,
        zhuanRangData: [],
        chenShouZongJi: 0,
        chenShouData: [],
        ifNeedConfirm: false,
        selectModel:'',
        items: ['建设银行', '中国银行', '招商银行', '工商银行'],
        zfyhData:[],
        realMoney:null,
        zje:0,
        zhiFuJinEr:0,
        ywxh:"",
        ywbh:"",
        ids:[],
        payOrderNo:"",
        orderNo:"",
        ifAmazon:false,
        payItemsId:[],
        keZhiFu:false,
        // allList.fksfk||allList.ldgh||allList.shui||allList.wxzj
        fksfk_sfzzt:null,
        ldgh_sfzzt:null,
        fei_sfzzt:null,
        wxzj_sfzzt:null,
        zhuanRang_sfzzt:null,
        chenShou_sfzzt:null,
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
watch: {
    zje(nVal, oVal) {
        this.zjeCN = this.$bit.digitUppercase(this.zje)
    }
},
  created() {
      if(JSON.parse(window.localStorage.getItem('tempSelectList'))){
          this.zfyhData = JSON.parse(window.localStorage.getItem('tempSelectList')).zfyh;
      }
      if(this.zfyhData.length > 0){
          this.selectModel = this.zfyhData[0].dicvalue;
      }
    if(window.baseConfig.versionType=='体验区'){//是亚马逊就不需要申报，也不需要拉取建行
        this.ifAmazon = true;
    }else{
        this.ifAmazon = false;
    }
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
        this.$http.post('/sfzj/taxDeclaration', { ywbh: this.shuiData[0].ywbh }).then(res => {
            console.log('Confirm');
            console.log(res);
            this.getPayList();
        });
    },
    async getPayList() {
        this.$http.post('/sfzj/list', { ywbh: this.ywbh }).then(res => {
            console.log('获取税费列表');
            console.log(res);
            this.allList = res;
            this.shuiData = res.shui;
            this.zhuanRangZongJi = 0;
            this.zhuanRangData = [];
            this.chenShouZongJi = 0;
            this.chenShouData = [];
            this.zje = 0;
            this.ids = [];
            this.ifNeedConfirm = false;
            this.fksfk_sfzzt = null;
            this.ldgh_sfzzt = null;
            this.fei_sfzzt = null;
            this.wxzj_sfzzt = null;
            this.zhuanRang_sfzzt = null;
            this.chenShou_sfzzt = null;
            for (let i = 0; this.shuiData.length > i; i++) {
                if (this.shuiData[i].sfzzt == '-1') {
                    this.ifNeedConfirm = true;
                }
                if (this.shuiData[i].sfzjs == '转让方') {
                    this.zhuanRangData.push(this.shuiData[i]);
                    this.zhuanRangZongJi = (this.zhuanRangZongJi*100 + this.shuiData[i].xzhbqfs*100)/100;
                }
                if (this.shuiData[i].sfzjs == '承受方') {
                    this.chenShouData.push(this.shuiData[i]);
                    this.chenShouZongJi = (this.chenShouZongJi*100 + this.shuiData[i].xzhbqfs*100)/100;
                }
            }
            for (let i = 0; this.shuiData.length > i; i++) {
                this.ids.push(this.shuiData[i].sfzjxh);
            }
            //sfzzt获取状态zhuanRang
            if(this.zhuanRangData.length > 0){
                this.checkboxBt(this.zhuanRangData,this.checkbox1_2);
                this.zhuanRang_sfzzt = this.zhuanRangData[0].sfzzt;
            }
            for(let i = 0; this.zhuanRangData.length > i; i++){
                if(this.zhuanRangData[i].xzhbqfs != 0){
                    this.zhuanRang_sfzzt = this.zhuanRangData[i].sfzzt;
                }
            }
            //sfzzt获取状态chenShou
            if(this.chenShouData.length > 0){
                this.checkboxBt(this.chenShouData,this.checkbox1);
                this.chenShou_sfzzt = this.chenShouData[0].sfzzt;
            }
            for(let i = 0; this.chenShouData.length > i; i++){
                if(this.chenShouData[i].xzhbqfs != 0){
                    this.chenShou_sfzzt = this.chenShouData[i].sfzzt;
                }
            }
            //总金额-------
            this.keZhiFu = false;
                //sfzzt获取状态fei
            // if(this.allList.fei.length > 0){
            //     this.fei_sfzzt = this.allList.fei[0].sfzzt;
            // }

            // for(let i = 0; this.allList.fei.length > i; i++){
            //     this.zje = (this.zje*100 + this.allList.fei[i].xzhbqfs*100)/100;
            //     if(this.allList.fei[i].sfzzt == "-1" || this.allList.fei[i].sfzzt == "0"){
            //         this.keZhiFu = true;
            //     }
            //     //sfzzt获取状态fei
            //     if(this.allList.fei[i].xzhbqfs != 0){
            //         this.fei_sfzzt = this.allList.fei[i].sfzzt;
            //     }
            // }

                //sfzzt获取状态fksfk
            if(this.allList.fksfk.length > 0){
                this.checkboxBt(this.allList.fksfk,this.checkbox4);
                this.fksfk_sfzzt = this.allList.fksfk[0].sfzzt;
            }
            for(let i = 0; this.allList.fksfk.length > i; i++){
                this.zje = (this.zje*100 + this.allList.fksfk[i].xzhbqfs*100)/100;
                if(this.allList.fksfk[i].sfzzt == "-1" || this.allList.fksfk[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                //sfzzt获取状态fksfk
                if(this.allList.fksfk[i].xzhbqfs != 0){
                    this.fksfk_sfzzt = this.allList.fksfk[i].sfzzt;
                }
            }

                //sfzzt获取状态ldgh
            if(this.allList.ldgh.length > 0){
                this.checkboxBt(this.allList.ldgh,this.checkbox2);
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

            for(let i = 0; this.allList.shui.length > i; i++){
                this.zje = (this.zje*100 + this.allList.shui[i].xzhbqfs*100)/100;
                if(this.allList.shui[i].sfzzt == "-1" || this.allList.shui[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
            }

                //sfzzt获取状态wxzj
            if(this.allList.wxzj.length > 0){
                this.checkboxBt(this.allList.wxzj,this.checkbox5);
                this.wxzj_sfzzt = this.allList.wxzj[0].sfzzt;
            }
            for(let i = 0; this.allList.wxzj.length > i; i++){
                this.zje = (this.zje*100 + this.allList.wxzj[i].xzhbqfs*100)/100;
                if(this.allList.wxzj[i].sfzzt == "-1" || this.allList.wxzj[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                //sfzzt获取状态wxzj
                if(this.allList.wxzj[i].xzhbqfs != 0){
                    this.wxzj_sfzzt = this.allList.wxzj[i].sfzzt;
                }
            }
            console.log("keZhiFu");
            console.log(this.keZhiFu);
        });
    },
    async submit1(){
        if(!this.allList.fei&&!this.allList.fksfk&&!this.allList.ldgh&&!this.allList.shui&&!this.allList.wxzj){
            this.sheet = !this.sheet;
        }

        if((this.checkbox1 == false)&&(this.checkbox1_2 == false)&&(this.checkbox2 == false)&&(this.checkbox3 == false)&&(this.checkbox4 == false)&&(this.checkbox5 == false)){
            this.$message.error("请勾选需要支付的费用!");
            return;
        }

        if(this.ifAmazon == true){
            this.sheet = !this.sheet;
        }else{
            this.pay1();
        }

        
    },
    async pay1(){
        let data = {};
        data.ywbh = this.ywbh;
        data.amount = this.zhiFuJinEr;
        data.payItems = [];
        if(this.checkbox1 == true){
            for(let i = 0; this.chenShouData.length > i; i++){
                if(this.chenShouData[i].sfzzt != "1"){
                    data.payItems.push(this.chenShouData[i].sfzjxh);
                }
            }
        }
        if(this.checkbox1_2 == true){
            for(let i = 0; this.zhuanRangData.length > i; i++){
                if(this.zhuanRangData[i].sfzzt != "1"){
                    data.payItems.push(this.zhuanRangData[i].sfzjxh);
                }
            }
        }
        if(this.checkbox2 == true){
            for(let i = 0; this.allList.ldgh.length > i; i++){
                if(this.allList.ldgh[i].sfzzt != "1"){
                    data.payItems.push(this.allList.ldgh[i].sfzjxh);
                }
            }
        }
        // if(this.checkbox3 == true){
        //     for(let i = 0; this.allList.fei.length > i; i++){
        //         if(this.allList.fei[i].sfzzt != "1"){
        //             data.payItems.push(this.allList.fei[i].sfzjxh);
        //         }
        //     }
        // }
        if(this.checkbox4 == true){
            for(let i = 0; this.allList.fksfk.length > i; i++){
                if(this.allList.fksfk[i].sfzzt != "1"){
                    data.payItems.push(this.allList.fksfk[i].sfzjxh);
                }
            }
        }
        if(this.checkbox5 == true){
            for(let i = 0; this.allList.wxzj.length > i; i++){
                if(this.allList.wxzj[i].sfzzt != "1"){
                    data.payItems.push(this.allList.wxzj[i].sfzjxh);
                }
            }
        }
        await this.$http.post('/pay/createOrder', data).then(res => {
            // console.log('发起下单');
            // console.log(res);
            // window.open(res.payUrl, '_blank');
            this.$bit.router.push('/goThreePage',{payUrl: res.payUrl});
            this.getPayList();
            // this.$bit.router.back();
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

        // if((this.checkbox1 == false)&&(this.checkbox1_2 == false)&&(this.checkbox2 == false)&&(this.checkbox3 == false)&&(this.checkbox4 == false)&&(this.checkbox5 == false)){
        //     this.$message.error("请勾选需要支付的费用!");
        //     return;
        // }
        this.$http.post('/workflow/submit', data).then(res => {
            console.log('立即支付');
            console.log(res);
            this.$message.success("支付成功!");
            this.$bit.router.back();
        });
        // if(window.baseConfig.version == "test"){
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
 