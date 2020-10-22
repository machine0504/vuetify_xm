<template>
  <v-container class="gopay">
    <v-card class="pa-3" v-if="allList.fei||allList.fksfk||allList.ldgh||allList.shui||allList.wxzj">
        <v-alert text color="info" v-if="chenShouData.length > 0">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon color="info">mdi-skype</v-icon>税款(买方)</h4>
            <template v-if="chenShouData.length > 0">
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in chenShouData" :key="index">
                    <v-col cols="5" class="text-left">
                    {{ item.sfzjlb }}：
                    </v-col>
                    <v-col cols="7" class="text-right">
                    {{ item.xzhbqfs }}元
                    <v-checkbox v-if="(item.sfzzt=='-1') || ifAmazon || (item.sfzzt=='0')" color="info" @change="checkboxBt(item)" style="display: inline;" v-model="item.choose" label="">
                    </v-checkbox>
                    <div v-else style="display: inline;">
                        <v-chip dark small color="info">{{item.sfzzt | getSfzztName}}</v-chip>
                    </div>
                    </v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                    <v-col cols="5" class="text-left" style="color:#c0c0c0;">
                    合计：
                    </v-col>
                    <v-col cols="7" class="text-right" style="color:#c0c0c0;">
                    {{ chenShou_je }}元
                    </v-col>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="green" v-if="zhuanRangData.length > 0">
            <h4 style="margin-bottom:20px;" class="headline"><v-icon color="green">mdi-skype</v-icon>税款(卖方)</h4>
            <template v-if="zhuanRangData.length > 0">
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in zhuanRangData" :key="index">
                    <v-col cols="5" class="text-left">
                    {{ item.sfzjlb }}：
                    </v-col>
                    <v-col cols="7" class="text-right">
                    {{ item.xzhbqfs }}元
                    <v-checkbox v-if="(item.sfzzt=='-1') || ifAmazon || (item.sfzzt=='0')" color="green" @change="checkboxBt(item)" style="display: inline;" v-model="item.choose" label="">
                    </v-checkbox>
                    <div v-else style="display: inline;">
                        <v-chip dark small color="green">{{item.sfzzt | getSfzztName}}</v-chip>
                    </div>
                    </v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                    <v-col cols="5" class="text-left" style="color:#c0c0c0;">
                    合计：
                    </v-col>
                    <v-col cols="7" class="text-right" style="color:#c0c0c0;">
                    {{ zhuanRang_je }}元
                    </v-col>
                </v-row>
            </template>
        </v-alert>

        <v-alert text color="deep-orange" v-if="allList.ldgh.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="deep-orange">mdi-lightbulb-multiple-outline</v-icon>水电气</h4>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.ldgh" :key="index">
                <v-col cols="5" class="text-left">
                {{ item.sfzjlb }}
                </v-col>
                <v-col cols="7" class="text-right">
                {{ item.xzhbqfs }}元
                <v-checkbox v-if="(item.sfzzt=='-1') || ifAmazon || (item.sfzzt=='0')" color="deep-orange" @change="checkboxBt(item)" style="display: inline;" v-model="item.choose" label="">
                </v-checkbox>
                <div v-else style="display: inline;">
                    <v-chip dark small color="deep-orange">{{item.sfzzt | getSfzztName}}</v-chip>
                </div>
                </v-col>
            </v-row>
            <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                <v-col cols="5" class="text-left" style="color:#c0c0c0;">
                合计：
                </v-col>
                <v-col cols="7" class="text-right" style="color:#c0c0c0;">
                {{ ldgh_je }}元
                </v-col>
            </v-row>
        </v-alert>
            
        <v-alert text color="blue-grey" v-if="allList.fksfk.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="blue-grey">mdi-currency-usd-circle-outline</v-icon>房款/首付款</h4>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.fksfk" :key="index">
                <v-col cols="5" class="text-left">
                {{ item.sfzjlb }}
                </v-col>
                <v-col cols="7" class="text-right">
                {{ item.xzhbqfs }}元
                <v-checkbox v-if="(item.sfzzt=='-1') || ifAmazon || (item.sfzzt=='0')" color="blue-grey" @change="checkboxBt(item)" style="display: inline;" v-model="item.choose" label="">
                </v-checkbox>
                <div v-else style="display: inline;">
                    <v-chip dark small color="blue-grey">{{item.sfzzt | getSfzztName}}</v-chip>
                </div>
                </v-col>
            </v-row>
            <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                <v-col cols="5" class="text-left" style="color:#c0c0c0;">
                合计：
                </v-col>
                <v-col cols="7" class="text-right" style="color:#c0c0c0;">
                {{ fksfk_je }}元
                </v-col>
            </v-row>
        </v-alert>
 
        <v-alert text color="orange" v-if="allList.wxzj.length > 0">
            <h4 style="margin-bottom:15px;" class="headline"><v-icon color="orange">mdi-tools</v-icon>维修资金</h4>
            <v-row style="margin-bottom:10px;" cols="12" align="center" no-gutters v-for="(item, index) in allList.wxzj" :key="index">
                <v-col cols="5" class="text-left">
                {{ item.sfzjlb }}
                </v-col>
                <v-col cols="7" class="text-right">
                {{ item.xzhbqfs }}元
                <v-checkbox v-if="(item.sfzzt=='-1') || ifAmazon || (item.sfzzt=='0')" color="orange" @change="checkboxBt(item)" style="display: inline;" v-model="item.choose" label="">
                </v-checkbox>
                <div v-else style="display: inline;">
                    <v-chip dark small color="orange">{{item.sfzzt | getSfzztName}}</v-chip>
                </div>
                </v-col>
            </v-row>
            <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                <v-col cols="5" class="text-left" style="color:#c0c0c0;">
                合计：
                </v-col>
                <v-col cols="7" class="text-right" style="color:#c0c0c0;">
                {{ wxzj_je }}元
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

  <div class="text-center">
    <v-bottom-sheet v-model="sheet_tl">
      <v-sheet class="text-center pa-4" height="330px">
        <v-row cols="12" align="center" justify="center">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">收款银行</v-col>
            <v-col cols="6" align="end">
                <!-- <v-select :items="items" v-model="selectModel"></v-select> -->
                <v-select :items="zfyhTlData" v-model="selectModel" item-text="dicvalue" item-value="dickey"></v-select>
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
        zjeCN:'',
        sheet: false,
        sheet_tl: false,
        checkedData:[],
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
        zfyhTlData:[
            {
                dickey:"jianhang",
                dicvalue:"建设银行"
            },
            {
                dickey:"huishang",
                dicvalue:"徽商银行"
            }
        ],
        realMoney:null,
        zje:0,
        zhiFuJinEr:0,
        ywxh:"",
        ywbh:"",
        payOrderNo:"",
        orderNo:"",
        ifAmazon:false,
        payItemsId:[],
        keZhiFu:false,
        // allList.fksfk||allList.ldgh||allList.shui||allList.wxzj
        fksfk_je:0,
        ldgh_je:0,
        wxzj_je:0,
        zhuanRang_je:0,
        chenShou_je:0,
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
    if(window.baseConfig.versionType.indexOf('体验区')!=-1){//是亚马逊就不需要申报，也不需要拉取建行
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
    checkboxBt(item){
        if(item.choose == true){
            this.checkedData.push(item);
        }else{
            for(let i = 0;this.checkedData.length > i; i++){
                if(this.checkedData[i].sfzjxh == item.sfzjxh){
                    this.checkedData.splice(i,1);
                }
            }
        }

        //计算已选总金额
        this.zhiFuJinEr = 0;
        for(let i = 0;this.checkedData.length > i; i++){
            this.zhiFuJinEr = (this.zhiFuJinEr*100 + this.checkedData[i].xzhbqfs*100)/100;
        }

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
            this.zhiFuJinEr = 0;
            this.checkedData = [];
            this.ifNeedConfirm = false;
            this.fksfk_je = 0;
            this.ldgh_je = 0;
            this.wxzj_je = 0;
            this.zhuanRang_je = 0;
            this.chenShou_je = 0;
            this.keZhiFu = false;
            for (let i = 0; this.shuiData.length > i; i++) {
                if ((this.shuiData[i].sfzzt == '-1') && (this.shuiData[i].sm == '税务系统')) {//是否需要申报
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
            for(let i = 0; this.zhuanRangData.length > i; i++){
                if(this.zhuanRangData[i].sfzzt != 1){//除了已支付的都勾上
                    this.checkedData.push(this.zhuanRangData[i]);
                    Vue.set(this.zhuanRangData[i],"choose",true);
                }
                this.zhuanRang_je = (this.zhuanRang_je*100 + this.zhuanRangData[i].xzhbqfs*100)/100;
            }

            for(let i = 0; this.chenShouData.length > i; i++){
                if(this.chenShouData[i].sfzzt != 1){
                    this.checkedData.push(this.chenShouData[i]);
                    Vue.set(this.chenShouData[i],"choose",true);
                }
                this.chenShou_je = (this.chenShou_je*100 + this.chenShouData[i].xzhbqfs*100)/100;
            }

            for(let i = 0; this.allList.fksfk.length > i; i++){
                if(this.allList.fksfk[i].sfzzt != 1){
                    this.checkedData.push(this.allList.fksfk[i]);
                    Vue.set(this.allList.fksfk[i],"choose",true);
                    this.zhiFuJinEr = (this.zhiFuJinEr*100 + this.allList.fksfk[i].xzhbqfs*100)/100;//勾选金额
                }
                this.zje = (this.zje*100 + this.allList.fksfk[i].xzhbqfs*100)/100;//总金额
                if(this.allList.fksfk[i].sfzzt == "-1" || this.allList.fksfk[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                this.fksfk_je = (this.fksfk_je*100 + this.allList.fksfk[i].xzhbqfs*100)/100;
            }

            for(let i = 0; this.allList.ldgh.length > i; i++){
                if(this.allList.ldgh[i].sfzzt != 1){
                    this.checkedData.push(this.allList.ldgh[i]);
                    Vue.set(this.allList.ldgh[i],"choose",true);
                    this.zhiFuJinEr = (this.zhiFuJinEr*100 + this.allList.ldgh[i].xzhbqfs*100)/100;
                }
                this.zje = (this.zje*100 + this.allList.ldgh[i].xzhbqfs*100)/100;
                if(this.allList.ldgh[i].sfzzt == "-1" || this.allList.ldgh[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                this.ldgh_je = (this.ldgh_je*100 + this.allList.ldgh[i].xzhbqfs*100)/100;
            }

            for(let i = 0; this.allList.shui.length > i; i++){
                if(this.allList.shui[i].sfzzt != 1){
                    this.zhiFuJinEr = (this.zhiFuJinEr*100 + this.allList.shui[i].xzhbqfs*100)/100;
                }
                this.zje = (this.zje*100 + this.allList.shui[i].xzhbqfs*100)/100;
                if(this.allList.shui[i].sfzzt == "-1" || this.allList.shui[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
            }

            for(let i = 0; this.allList.wxzj.length > i; i++){
                if(this.allList.wxzj[i].sfzzt != 1){
                    this.checkedData.push(this.allList.wxzj[i]);
                    Vue.set(this.allList.wxzj[i],"choose",true);
                    this.zhiFuJinEr = (this.zhiFuJinEr*100 + this.allList.wxzj[i].xzhbqfs*100)/100;
                }
                this.zje = (this.zje*100 + this.allList.wxzj[i].xzhbqfs*100)/100;
                if(this.allList.wxzj[i].sfzzt == "-1" || this.allList.wxzj[i].sfzzt == "0"){
                    this.keZhiFu = true;
                }
                this.wxzj_je = (this.wxzj_je*100 + this.allList.wxzj[i].xzhbqfs*100)/100;
            }
        });
    },
    async submit1(){
        if(this.checkedData.length == 0){
            this.$message.error("请勾选需要支付的费用!");
            return;
        }

        if(this.ifAmazon == true){
            this.sheet = !this.sheet;
        }else if(window.baseConfig.versionType.indexOf('铜陵')!=-1){//铜陵环境
            this.selectModel = "jianhang";//默认选中一个银行
            this.sheet_tl = !this.sheet_tl;
        }else{
            this.pay1();
        }

        
    },
    async pay1(){
        let data = {};
        data.ywbh = this.ywbh;
        data.amount = this.zhiFuJinEr;
        data.payItems = [];
        if(window.baseConfig.versionType.indexOf('铜陵')!=-1){//铜陵环境
            data.bankType = this.selectModel;
        }
        for(let i = 0;this.checkedData.length > i; i++){
            if(this.checkedData[i].sfzzt != "1"){
                data.payItems.push(this.checkedData[i].sfzjxh);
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
    }
  }
};
</script>
<style lang="scss">
.aaa{
    color: #c0c0c0;
    font-weight: bolder;
}
.gopay{
    .v-icon.v-icon{
        display: inline!important;
    }
    .v-input__control {
        display: inline!important;
    }
    .v-input__slot{
        display: inline!important;
    }
    .theme--light.v-messages{
        display: none!important;
    }
    .v-chip.v-size--small{
        margin-top: -5px!important;
    }
}
</style>
 