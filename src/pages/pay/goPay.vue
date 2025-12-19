<template>
<div>
  <div v-show="isShowOnce" class="oncepay" id="oncepay"></div>
  <v-container class="gopay" v-if="isShow">
   
    <div class="timeWrap" v-if="autoTj">
      <div>
        <h5 style="color:rgb(240, 173, 78);dispaly:block">请在规定时间内支付,逾期将自动退件</h5>
      </div>
      <div><span style="color:gray;dispaly:block;font-size:14px">剩余支付时间</span></div>
      <div>
        <span style="font-weight:bold;dispaly:block;font-size:18px">{{ day }}天:{{ hour }}时:{{ min }}分:{{ miao }}秒</span>
      </div>
    </div>
    <v-card class="pa-3" v-if="allList.fei || allList.fksfk || allList.ldgh || allList.shui || allList.wxzj||allList.jyzj">
      <!-- 交易资金 -->
      <v-alert text color="info" v-if="JSON.stringify(allList.jyzj)!='{}'&&allList.jyzj">
        <h4 style="margin-bottom:20px;" class="headline">
          <v-icon color="info">mdi-account-arrow-left</v-icon>
          买方(交易资金)
        </h4>
        <template>
          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
            <v-col cols="7" class="text-left">应缴监管资金金额：</v-col>
            <v-col cols="5" class="text-right">{{allList.jyzj.jgje}}元</v-col>
          </v-row>
          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
            <v-col cols="7" class="text-left">已到账金额：</v-col>
            <v-col cols="5" class="text-right">{{allList.jyzj.dzzje}}元</v-col>
          </v-row>
          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
            <v-col cols="5" class="text-left" style="color:#c0c0c0;">合计：</v-col>
            <v-col cols="7" class="text-right" style="color:#c0c0c0;">{{zfje}}元</v-col>
          </v-row>
          <v-row cols="12">
            <v-col style="color:#F0AD4E;font-size: 14px;" align="left">{{ allList.zjjgxx }}</v-col>
          </v-row>
          <v-col class="pa-8" cols="12" align="center" justify="center">
            <v-btn @click="zxzfShow = true" style="width:100%;margin-bottom: 5px;" outlined color="#3198df">在线支付</v-btn>
            <v-btn @click="posShow = true" style="width:100%;margin-bottom: 5px;" outlined color="#3198df">POS刷卡支付</v-btn>
            <v-btn @click="queryJyzjlsFn" style="width:100%;" outlined color="#3198df">进出账流水</v-btn>
          </v-col>
        </template>
      </v-alert>

      <v-alert text color="info" v-if="chenShouData.length > 0">
        <h4 style="margin-bottom:20px;" class="headline">
          <v-icon color="info">mdi-account-arrow-left</v-icon>
          买方({{ chenShouNames }})
        </h4>
        <template v-if="chenShouData.length > 0">
          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in chenShouData" :key="index">
            <v-col cols="7" class="text-left">{{ item.sfzjlb }}：</v-col>
            <v-col cols="5" class="text-right">{{ item.xzhbqfs }}元</v-col>
          </v-row>
          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
            <v-col cols="5" class="text-left" style="color:#c0c0c0;">合计：</v-col>
            <v-col cols="7" class="text-right" style="color:#c0c0c0;">{{ chenShouZongJi }}元</v-col>
          </v-row>

          <v-col class="pa-8" cols="12" align="center" justify="center">
            <!-- <v-btn v-if="isBaoJi&&!(ifNeedConfirm && !ifAmazon)" @click="oncePay('buy')" style="width:100%;margin-bottom:5px" outlined color="#3198df">一键支付</v-btn> -->
            <v-btn v-if="ifNeedConfirm && !ifAmazon" @click="goTaxDeclaration" style="width:100%" outlined color="#3198df">税款申报</v-btn>
            <v-btn v-else-if="keZhiFuCS" @click="submit1('chengShouFang')" style="width:100%" outlined color="#3198df">支付{{ zhiFuJinErCSF }}元</v-btn>
            <v-chip v-else color="primary" label outlined>已支付</v-chip>
          </v-col>
        </template>
      </v-alert>

      <v-alert text color="green" v-if="zhuanRangData.length > 0">
        <h4 style="margin-bottom:20px;" class="headline">
          <v-icon color="green">mdi-account-arrow-right</v-icon>
          卖方({{ zhuanRangNames }})
        </h4>
        <template v-if="zhuanRangData.length > 0">
          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters v-for="(item, index) in zhuanRangData" :key="index">
            <v-col cols="7" class="text-left">{{ item.sfzjlb }}：</v-col>
            <v-col cols="5" class="text-right">{{ item.xzhbqfs }}元</v-col>
          </v-row>
          <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
            <v-col cols="7" class="text-left" style="color:#c0c0c0;">合计：</v-col>
            <v-col cols="5" class="text-right" style="color:#c0c0c0;">{{ zhuanRangZongJi }}元</v-col>
          </v-row>

          <v-col style="width:100%" cols="12" align="center" justify="center">
            <!-- <v-btn v-if="isBaoJi&&!(ifNeedConfirm && !ifAmazon)" @click="oncePay('sell')" style="width:100%;margin-bottom:5px" outlined color="#3198df">一键支付</v-btn> -->
            <v-btn v-if="ifNeedConfirm && !ifAmazon" @click="goTaxDeclaration" style="width:100%" outlined color="#3198df">税款申报</v-btn>
            <v-btn style="width:100%" v-else-if="keZhiFuZR" @click="submit1('zhuanRangFang')" outlined color="#3198df">支付{{ zhiFuJinErZRF }}元</v-btn>
            <v-chip v-else color="success" label outlined>已支付</v-chip>
          </v-col>
        </template>
      </v-alert>
      <v-row v-if="isBaoJi" cols="12" align="center" justify="center">
        <!-- <v-btn style="width:70%" @click="BJBanShui()" outlined color="#F0AD4E">在线办税</v-btn> -->
        <!-- <v-btn style="width:70%" @click="oncePay()" outlined color="#F0AD4E">一键支付</v-btn> -->
      </v-row>
      <v-row cols="12">
        <v-col style="color:#c0c0c0;" cols="6">总金额</v-col>
        <!-- <v-col cols="6" align="end">{{zje}}元</v-col> -->
        <v-col cols="6" align="end">{{ allList.zfzje }}元</v-col>
      </v-row>
      <v-row cols="12">
        <v-spacer></v-spacer>
        <v-col cols="6" align="end" style="color: #F0AD4E;font-size: 14px;margin-top:-20px;">{{ zjeCN }}</v-col>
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
          <v-row cols="12" align="center" justify="center">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">收款银行</v-col>
            <v-col cols="6" align="end">
              <v-select :items="zfyhData" v-model="selectModel" item-text="dickey" item-value="dicvalue"></v-select>
            </v-col>
          </v-row>

          <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">订单信息</v-col>
            <v-col cols="6" align="end">一体化平台-消费</v-col>
          </v-row>

          <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">付款金额</v-col>
            <v-col cols="6" align="end">{{ zhiFuJinEr }}元</v-col>
          </v-row>

          <v-col style="margin-top:10px;" class="pa-10" cols="12" align="center" justify="center">
            <v-btn @click="pay1(peopleType_tyq)" width="250" dark color="#3198df">立即支付</v-btn>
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
              <v-select :items="zfyhTlData" v-model="selectModel" item-text="dicvalue" item-value="dickey" dense></v-select>
            </v-col>
          </v-row>
          <v-row cols="12" align="center" justify="center" v-if="selectModel == 'nongshang'">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">支付方式</v-col>
            <v-col cols="6" align="end">
              <v-select :items="zfyhTlzffs" v-model="nongshangZffs" item-text="dicvalue" item-value="dickey" dense></v-select>
            </v-col>
          </v-row>
          <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">订单信息</v-col>
            <v-col cols="6" align="end">一体化平台-消费</v-col>
          </v-row>

          <v-row cols="12">
            <v-col style="color:#c0c0c0;text-align: left;" cols="6">付款金额</v-col>
            <v-col cols="6" align="end">{{ zhiFuJinEr }}元</v-col>
          </v-row>

          <v-col style="margin-top:10px;" cols="12" align="center" justify="center">
            <v-btn @click="pay1('all')" width="250" dark color="#3198df">立即支付</v-btn>
          </v-col>
        </v-sheet>
      </v-bottom-sheet>
    </div>
    <div class="reload">
      <v-btn color="blue darken-1" dark @click="showmoney" v-if="isyancheng&&shouQueryInfo" style="margin-right:10px">银行支付额度查询</v-btn>
      <v-btn color="blue darken-1" v-if='shouQueryInfo' dark @click="payReload">支付结果查询</v-btn>
    </div>
    <!-- POS -->
    <template>
      <v-dialog v-model="posShow" persistent max-width="600px">
        <v-card>
          <v-card-title><span class="text-h4">请输入本次要支付的金额</span></v-card-title>
          <v-card-text>
            <v-container>
              <v-form ref="pos" lazy-validation>
                <v-row>
                  <v-col cols="12" sm="12" md="12">
                    <bit-input uppercase auto-grow label="" v-model="zfje" suffix="元" :rules="formRules.moneyRules"></bit-input>
                  </v-col>
                </v-row>
              </v-form>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="red darken-1" dark @click="posShow = false">关闭</v-btn>
            <v-btn color="blue darken-1" dark @click="posOKBtnFn">立即刷卡</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
    <!-- 在线支付 -->
    <template>
      <v-dialog v-model="zxzfShow" persistent max-width="600px">
        <v-card>
          <v-card-title><span class="text-h4">请输入本次要支付的金额</span></v-card-title>
          <v-card-text style="padding-bottom: 0;">
            <v-container>
              <v-form ref="zxzf" lazy-validation>
                <v-row>
                  <v-col cols="12" sm="12" md="12">
                    <bit-input uppercase auto-grow label="" v-model="zfje" suffix="元" :rules="formRules.moneyRules"></bit-input>
                  </v-col>
                </v-row>
              </v-form>
              <div class="radio-div">
                <div style="font-size: 18px;"><span>支付方式:</span></div>
                <v-radio-group v-model="zffs" row class="bit-pay-radio">
                  <v-radio value="zfb">
                    <template v-slot:label>
                      <div style="display: flex;justify-content: center;align-items: center;">
                        <v-img width="35" src="@/assets/zfb.svg"></v-img><span>支付宝支付</span>
                      </div>
                    </template>
                  </v-radio>
                  <v-radio value="ysf">
                    <template v-slot:label>
                      <div style="display: flex;justify-content: center;align-items: center;">
                        <v-img width="33" src="@/assets/ysf.svg"></v-img><span>云闪付支付</span>
                      </div>
                    </template>
                  </v-radio>
                  <v-radio value="wxxcx">
                    <template v-slot:label>
                      <div style="display: flex;justify-content: center;align-items: center;">
                        <v-img width="28" style="margin-right: 2px;" src="@/assets/wxxcx.svg"></v-img><span>微信小程序支付</span>
                      </div>
                    </template>
                  </v-radio>
                </v-radio-group>
              </div>
            </v-container>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="red darken-1" dark @click="zxzfShow = false">关闭</v-btn>
            <v-btn color="blue darken-1" dark @click="yszxzfFn">去支付</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
    <!-- pos二维码 -->
    <template>
      <v-dialog v-model="posCodeShow" persistent max-width="600px">
        <v-card>
          <v-card-title style="display: flex;justify-content: center;"><span class="text-h4">请使用pos机扫描该二维码完成刷卡支付</span></v-card-title>
          <v-card-text style="display: flex;justify-content: center;padding: 0;">
            <v-img class="white--text align-end" :src="posCodeUrl" max-width="300" max-height="300"></v-img>
          </v-card-text>
          <v-card-actions style="display: flex;justify-content: center;">
            
            <v-btn color="red darken-1" large dark @click="posCodeFn"> 关 闭 </v-btn>
            <v-btn v-if='false' color="blue darken-1" large dark > 已支付 </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
    <!-- 云闪付二维码 -->
    <template>
      <v-dialog v-model="ysfCodeShow" persistent max-width="600px">
        <v-card>
          <v-card-title style="display: flex;justify-content: center;"><span class="text-h4">请使用云闪付扫描该二维码完成支付</span></v-card-title>
          <v-card-text style="display: flex;justify-content: center;padding: 0;">
            <v-img class="white--text align-end" :src="ysfCodeUrl" max-width="300" max-height="300"></v-img>
          </v-card-text>
          <v-card-actions style="display: flex;justify-content: center;">
            <v-btn color="red darken-1" large dark @click="bjysfPay"> 关 闭 </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
    <!-- 进出账流水 -->
    <template>
      <v-dialog v-model="lsShow" persistent max-width="800px" ref="lsDialog">
        <v-card>
          <v-card-title></v-card-title>
          <v-card-text style="padding: 0 10px;">
            <div v-for="(ls,index) in jyzjls" :key="index" style="background-color: #e5f3fe !important;color: #2196f3 !important;font-size: 16px;padding: 10px;margin-bottom: 16px;border-radius: 4px;">
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易金额：</v-col>
                <v-col cols="7" class="text-right">{{ls.xzhbqfs}}元</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易时间：</v-col>
                <v-col cols="7" class="text-right">{{ls.jyfqsj}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易类型：</v-col>
                <v-col cols="7" class="text-right">{{ls.jylx}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易状态：</v-col>
                <v-col cols="7" class="text-right">{{ls.jyzt}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">银行流水号：</v-col>
                <v-col cols="7" class="text-right">{{ls.jylsh}}</v-col>
              </v-row>
              <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">资金性质：</v-col>
                <v-col cols="7" class="text-right">{{ls.sfzjlb}}</v-col>
              </v-row>
              
              <v-row v-if="versionType.indexOf('北海') != -1&&ywdy.hddy.sjywmc.indexOf('期房买卖')>=0" style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易渠道：</v-col>
                <v-col cols="7" class="text-right">{{ls.zjly}}</v-col>
              </v-row>
              <v-row v-else  cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">交易渠道：</v-col>
                <v-col cols="7" class="text-right">{{ls.zjly}}</v-col>
              </v-row>
              <v-row v-if="versionType.indexOf('北海') != -1&&ywdy.hddy.sjywmc.indexOf('期房买卖')>=0"  cols="12" align="start" justify="end" no-gutters>
                <v-col cols="5" class="text-left">操作：</v-col>
                <v-col cols="7" class="text-right"><v-btn @click="zjjcz(ls)">资金冲正</v-btn></v-col>
              </v-row>


            </div>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions style="display: flex;justify-content: center;">
            <v-btn color="red darken-1" large dark @click="lsShow = false" style="min-width: 40%;"> 关 闭 </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </template>
  </v-container>
</div>
</template>
<script>
import { formRules } from '@/common/validate-rules.js';
import Vue from 'vue';
// 忽略代码语法检查
/*eslint-disable*/
export default {
  components: {},
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  data() {
    return {
      isShow: false,
      posCodeUrl: '',
      zfje: '',
      formRules,
      lsShow: false,
      posShow: false,
      zxzfShow: false,
      posCodeShow: false,
      // 云闪付二维码弹窗控制与图片链接
      ysfCodeShow: false,
      ysfCodeUrl: '',
      zffs: '',
      jyzjls: [],
			versionType:window.baseConfig.versionType,
      isyancheng: window.baseConfig.versionType.indexOf('盐城') != -1,
      isBaoJi: window.baseConfig.versionType.indexOf('宝鸡') != -1,
      zjeCN: '',
      sheet: false,
      sheet_tl: false,
      allList: [],
      zhuanRangZongJi: 0,
      zhuanRangData: [],
      chenShouZongJi: 0,
      chenShouData: [],
      ifNeedConfirm: false,
      selectModel: '',
      items: ['建设银行', '中国银行', '招商银行', '工商银行'],
      zfyhData: [],
      zfyhTlData: [],
      //仅在支付平台名称为“农商银行”时有效，不传时默认为 noCard
      zfyhTlzffs: [
        {
          dickey: 'noCard',
          dicvalue: '银联在线无卡'
        },
        {
          dickey: 'alipay',
          dicvalue: '支付宝支付'
        }
      ],
      nongshangZffs: '',
      //仅在支付平台名称为“农商银行”时有效，不传时默认为 noCard
      realMoney: null,
      zje: 0,
      zhiFuJinEr: 0,
      zhiFuJinErZRF: 0,
      zhiFuJinErCSF: 0,
      ywxh: '',
      ywbh: '',
      payOrderNo: '',
      orderNo: '',
      ifAmazon: false,
      payItemsId: [],
      keZhiFuZR: false,
      keZhiFuCS: false,
      shengBaoYwbh: null,
      ywdy: {},
      chenShouNames: '', //买方姓名
      zhuanRangNames: '', //卖方姓名,
      //税款申报避免重复点击
      skClick: true,
      //9.7
      timeData: 0, //时间差,
      day: 0,
      hour: 0,
      min: 0,
      miao: 0,
      //是否自动退件
      autoTj: false,
      peopleType_tyq: '',
      sse:null,
      //维修资金 联动过户 税务任意一个有数据则显示 支付额度查询 和 支付结果查询
      shouQueryInfo:false,

      isShowOnce:false,
    };
  },
  filters: {
    getSfzztName(sfzzt) {
      if (sfzzt == -1) {
        //未申报，可发起申报
        return '未支付';
      }
      if (sfzzt == 0) {
        //已申报
        return '已申报';
      }
      if (sfzzt == 1) {
        //已支付成功
        return '已支付';
      }
      if (sfzzt == 2) {
        //已支付、待确认
        return '待确认';
      }
      if (sfzzt == 3) {
        //支付失败
        return '支付失败';
      }
      return '核实中';
    }
  },
  watch: {
    zje(nVal, oVal) {
      this.zjeCN = this.$bit.digitUppercase(this.zje);
    }
  },
  async created() {
    this.nongshangZffs = this.zfyhTlzffs[0].dickey;
    if (JSON.parse(window.localStorage.getItem('tempSelectList'))) {
      this.zfyhData = JSON.parse(window.localStorage.getItem('tempSelectList')).zfyh;
    }
    if (this.zfyhData.length > 0) {
      this.selectModel = this.zfyhData[0].dicvalue;
    }
    if (window.baseConfig.versionType.indexOf('体验区') != -1) {
      //是亚马逊就不需要申报，也不需要拉取建行
      this.ifAmazon = true;
    } else {
      this.ifAmazon = false;
    }
    this.ywxh = this.$route.query.ywxh;
    this.ywbh = this.$route.query.ywbh;
  },
  async mounted() {
    await this.$loading.show();
    await this.$api.getYwdy({ ywmcxh: this.$route.query.ywxh }).then(async res => {
      this.ywdy = res;
      //盐城存量房自动退件
      if (this.isyancheng && this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
        await this.$http
          .post('/v2/business/redis/opt', {
            type: 'get',
            ywbh: this.$route.query.ywbh
          })
          .then(res => {
            //存在才有倒计时
            if (res) {
              this.autoTj = true;
              let time = new Date().getTime() - res.split(':')[0];
              this.timeData = res.split(':')[1] * 1000 - time;
              if (this.timeData < 0) {
                this.$confirm('支付超时,将自动退件!', [
                  {
                    text: '知道了',
                    onPress: () => {
                      this.$router.push('/index');
                    }
                  }
                ]);
              }
              let timer = setInterval(() => {
                if (this.timeData < 0) {
                  clearInterval(timer);
                  this.autoTj = false;
                  this.$confirm('支付超时,将自动退件!', [
                    {
                      text: '知道了',
                      onPress: () => {
                        this.$router.push('/index');
                      }
                    }
                  ]);
                } else {
                  this.timeData = this.timeData - 1000;
                  this.miao = Math.trunc(this.timeData / 1000);
                  if (this.miao > 60) {
                    this.min = Math.trunc(this.miao / 60) > 9 ? Math.trunc(this.miao / 60) : '0' + Math.trunc(this.miao / 60);
                    this.miao = Math.trunc(this.miao % 60) > 9 ? Math.trunc(this.miao % 60) : '0' + Math.trunc(this.miao % 60);
                  }
                  if (this.min > 60) {
                    this.hour = Math.trunc(this.min / 60) > 9 ? Math.trunc(this.min / 60) : '0' + Math.trunc(this.min / 60);
                    this.min = Math.trunc(this.min % 60) > 9 ? Math.trunc(this.min % 60) : '0' + Math.trunc(this.min % 60);
                  }
                  if (this.hour > 24) {
                    this.day = Math.trunc(this.hour / 24) > 9 ? Math.trunc(this.hour / 24) : '0' + Math.trunc(this.hour / 24);
                    this.hour = Math.trunc(this.hour % 24) > 9 ? Math.trunc(this.hour % 24) : '0' + Math.trunc(this.hour % 24);
                  }
                }
              }, 1000);
            }
          });
      }
      if (this.ywdy.hddy.llywmc.indexOf('期房') != -1) {
        let zfyhTlData = [
          {
            dickey: 'jianhang',
            dicvalue: '建设银行'
          },
          {
            dickey: 'gongshang',
            dicvalue: '工商银行'
          },
          {
            dickey: 'nongshang',
            dicvalue: '农商银行'
          }
        ];
        this.zfyhTlData = zfyhTlData;
      } else {
        let zfyhTlData = [
          {
            dickey: 'jianhang',
            dicvalue: '建设银行'
          },
          //20220810 王军 暂时注释
          // {
          //   dickey: 'huishang',
          //   dicvalue: '徽商银行'
          // }
          {
            dickey:'yikaqing',
            dicvalue:'一卡(码)清缴'
          }
        ];
        this.zfyhTlData = zfyhTlData;
      }
      this.getPayList();
    });
  },
  methods: {
    bjysfPay(){
      this.ysfCodeShow=false
      this.getPayList();
    },
    zjjcz(ls){
      this.$loading.show()
      this.$api.queryDetailData({ ywbh: this.ywbh }).then(res=>{
        let data = {
          hd:{
            ywxlxh:18661,
            jylsh:ls.jylsh
          }
        }
        data.ssywbh = this.ywbh
        data.ywxh = '18665'
        data.jd_gr  =  res.jd_gr
        data.jd_f  =  res.jd_f
        data.jd_ql  =  res.jd_ql

        data.yd_gr  =  res.yd_gr
        data.yd_f  =  res.yd_f
        data.yd_ql  =  res.yd_ql
      })
      this.$loading.show()
      this.$api.saveData(data).then(res=>{
        this.$bit.router.push('/detail_zjjgcz', { ywbh: res, ywxh: 18665 });
      })
    },
    oncePay(str){
      let money = 0
      let zrfcsfbz = ''
      if(str == 'chengShouFang') {
        money =  this.zhiFuJinErCSF
        zrfcsfbz ='0'
      }
      if(str == 'zhuanRangFang'){
        money = this.zhuanRangZongJi
        zrfcsfbz ='1'
      }
      this.$loading.show()
      let deviceType=this.$bit.deviceType=='PC'?'pc':'phone'
      this.$http.post('pay/createOrder',{ywbh:this.$route.query.ywbh,amount:money,zrfcsfbz:zrfcsfbz,deviceType:deviceType}).then(res=>{
        // 仅在走 thirdpay_widget 小部件时显示一次性支付容器，避免覆盖弹窗造成白屏
        this.isShowOnce = !res.payUrl
        if(res.payUrl){
          if(window.baseConfig.versionType.indexOf('宝鸡') != -1){
            this.ysfCodeUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent(res.payUrl)}`
            console.log(4555,this.ysfCodeUrl)
            this.$nextTick(()=>{ this.ysfCodeShow = true })
          } else {
            console.log(res.payUrl)
            this.$bit.router.push('/goThreePage', { payUrl: res.payUrl })
          }
        }else{
          thirdpay_widget.init({
            container : 'oncepay',
            merchant_no:res.widget_content.merchant_no,
            merchant_order_no:res.widget_content.merchant_no,
            amount :res.widget_content.amount,
            widget_param:res.widget_content.widget_param,
            device_type: 'phone',
            effective_time : '1h ',
            charge_url:res.widget_content.charge_url
          })
        }
      })
    },
    BJBanShui() {
      //宝鸡办税
      let token = this.$bit.storage.getItem('isToken');
      let url = '';
      if (this.ywdy.hddy.sfsmrz == 1) {
        //正式环境
        url =
          'https://etax.shaanxi.chinatax.gov.cn/app/redirect.do?FxAppId=d16b82ffb98e4d48b83bf884ac09a29a&redirectUrl=https%3A%2F%2Fetax.shaanxi.chinatax.gov.cn%2Fstatic%2Fpages%2Fsxgs%2Ffcjysb.html%3Fgdslxdm%3D1%26zwbz%3DY' +
          '&token=' +
          token;
      }
      if (this.ywdy.hddy.sfsmrz == 0) {
        //测试环境
        url =
          'http://dzswj.shaanxi.chinatax.gov.cn:8002/app/redirect.do?FxAppId=6a996d4f6bf841908956da18640fa1c3&redirectUrl=http%3A%2F%2Fdzswj.shaanxi.chinatax.gov.cn%3A8002%2Fstatic%2Fpages%2Fsxgs%2Ffcjysb.html%3Fgdslxdm%3D1%26zwbz%3DY' +
          '&token=' +
          token;
      }
      this.$bit.router.push('/goThreePage', { payUrl: url });
    },
    goTaxDeclaration() {
      if(this.isyancheng||this.versionType.indexOf('连云港')>=0){
        this.$loading.show()
        this.$router.push({path:'/ycsksb',query:{ywbh:this.shengBaoYwbh,ywxh:this.$route.query.ywxh}})
        return false
      }
      if (this.skClick) {
        this.skClick = false;
        Vue.prototype.$loading.show();
        this.$http.post('/sfzj/taxDeclaration', { ywbh: this.shengBaoYwbh }).then(res => {
          console.log('Confirm');
          console.log(res);
          Vue.prototype.$loading.hide();
          this.getPayList();
          this.skClick = true;
        });
      } else {
        this.$confirm('请不要重复点击!', [
          {
            text: '知道了'
          }
        ]);
      }
    },
    async getPayList() {
      Vue.prototype.$loading.show();
      this.$http.post('/sfzj/list', { ywbh: this.ywbh }).then(res => {
        if((res.shui&&res.shui.length>0)||(res.wxzj&&res.wxzj.length>0)||(res.ldgh&&res.ldgh.length>0)){
          this.shouQueryInfo = true
        }
        Vue.prototype.$loading.hide();
        console.log('获取税费列表');
        console.log(res);
        this.allList = res;
        this.shengBaoYwbh = null;
        this.zhuanRangZongJi = 0;
        this.zhuanRangData = [];
        this.chenShouZongJi = 0;
        this.chenShouData = [];
        this.zje = 0;
        this.zhiFuJinEr = 0;
        this.zhiFuJinErZRF = 0;
        this.zhiFuJinErCSF = 0;
        this.ifNeedConfirm = false;
        this.keZhiFuZR = false;
        this.keZhiFuCS = false;
        this.chenShouNames = '';
        this.zhuanRangNames = '';
        let chenShouNamesA = []; //买方姓名
        let zhuanRangNamesA = []; //卖方姓名
        //税---
        for (let i = 0; this.allList.shui.length > i; i++) {
          if (this.allList.shui[i].sfzzt == '-1' && this.allList.shui[i].sm == '税务系统') {
            //是否需要申报
            this.shengBaoYwbh = this.allList.shui[i].ywbh;
            this.ifNeedConfirm = true;
          }
          if (this.allList.shui[i].sfzjs == '转让方') {
            this.zhuanRangData.push(this.allList.shui[i]);
            this.zhuanRangZongJi = (this.zhuanRangZongJi * 100 + this.allList.shui[i].xzhbqfs * 100) / 100; //包括已支付
            if (this.allList.shui[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErZRF = (this.zhiFuJinErZRF * 100 + this.allList.shui[i].xzhbqfs * 100) / 100;
            }
          }
          if (this.allList.shui[i].sfzjs == '承受方') {
            this.chenShouData.push(this.allList.shui[i]);
            this.chenShouZongJi = (this.chenShouZongJi * 100 + this.allList.shui[i].xzhbqfs * 100) / 100; //包括已支付
            if (this.allList.shui[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErCSF = (this.zhiFuJinErCSF * 100 + this.allList.shui[i].xzhbqfs * 100) / 100;
            }
          }

          if (this.allList.shui[i].sfzzt != 1) {
            //除了已支付的都勾上
            this.zhiFuJinEr = (this.zhiFuJinEr * 100 + this.allList.shui[i].xzhbqfs * 100) / 100; //包括承受+转让方
          }
          this.zje = (this.zje * 100 + this.allList.shui[i].xzhbqfs * 100) / 100; //包括承受+转让方+已支付

          if (this.allList.shui[i].sfzjs == '承受方') {
            chenShouNamesA.push(this.allList.shui[i].grqc);
            if (this.allList.shui[i].sfzzt == '-1' || this.allList.shui[i].sfzzt == '0') {
              this.keZhiFuCS = true;
            }
          }
          if (this.allList.shui[i].sfzjs == '转让方') {
            zhuanRangNamesA.push(this.allList.shui[i].grqc);
            if (this.allList.shui[i].sfzzt == '-1' || this.allList.shui[i].sfzzt == '0') {
              this.keZhiFuZR = true;
            }
          }
        }
        //房款/首付款---
        for (let i = 0; this.allList.fksfk.length > i; i++) {
          if (this.allList.fksfk[i].sfzjs == '转让方') {
            this.zhuanRangData.push(this.allList.fksfk[i]);
            this.zhuanRangZongJi = (this.zhuanRangZongJi * 100 + this.allList.fksfk[i].xzhbqfs * 100) / 100;
            if (this.allList.fksfk[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErZRF = (this.zhiFuJinErZRF * 100 + this.allList.fksfk[i].xzhbqfs * 100) / 100;
            }
          }
          if (this.allList.fksfk[i].sfzjs == '承受方') {
            this.chenShouData.push(this.allList.fksfk[i]);
            this.chenShouZongJi = (this.chenShouZongJi * 100 + this.allList.fksfk[i].xzhbqfs * 100) / 100;
            if (this.allList.fksfk[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErCSF = (this.zhiFuJinErCSF * 100 + this.allList.fksfk[i].xzhbqfs * 100) / 100;
            }
          }

          if (this.allList.fksfk[i].sfzzt != 1) {
            //除了已支付的都勾上
            this.zhiFuJinEr = (this.zhiFuJinEr * 100 + this.allList.fksfk[i].xzhbqfs * 100) / 100;
          }
          this.zje = (this.zje * 100 + this.allList.fksfk[i].xzhbqfs * 100) / 100;

          if (this.allList.fksfk[i].sfzjs == '承受方') {
            chenShouNamesA.push(this.allList.fksfk[i].grqc);
            if (this.allList.fksfk[i].sfzzt == '-1' || this.allList.fksfk[i].sfzzt == '0') {
              this.keZhiFuCS = true;
            }
          }
          if (this.allList.fksfk[i].sfzjs == '转让方') {
            zhuanRangNamesA.push(this.allList.fksfk[i].grqc);
            if (this.allList.fksfk[i].sfzzt == '-1' || this.allList.fksfk[i].sfzzt == '0') {
              this.keZhiFuZR = true;
            }
          }
        }
        //水电气---
        for (let i = 0; this.allList.ldgh.length > i; i++) {
          if (this.allList.ldgh[i].sfzjs == '转让方') {
            this.zhuanRangData.push(this.allList.ldgh[i]);
            this.zhuanRangZongJi = (this.zhuanRangZongJi * 100 + this.allList.ldgh[i].xzhbqfs * 100) / 100;
            if (this.allList.ldgh[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErZRF = (this.zhiFuJinErZRF * 100 + this.allList.ldgh[i].xzhbqfs * 100) / 100;
            }
          }
          if (this.allList.ldgh[i].sfzjs == '承受方') {
            this.chenShouData.push(this.allList.ldgh[i]);
            this.chenShouZongJi = (this.chenShouZongJi * 100 + this.allList.ldgh[i].xzhbqfs * 100) / 100;
            if (this.allList.ldgh[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErCSF = (this.zhiFuJinErCSF * 100 + this.allList.ldgh[i].xzhbqfs * 100) / 100;
            }
          }

          if (this.allList.ldgh[i].sfzzt != 1) {
            //除了已支付的都勾上
            this.zhiFuJinEr = (this.zhiFuJinEr * 100 + this.allList.ldgh[i].xzhbqfs * 100) / 100;
          }
          this.zje = (this.zje * 100 + this.allList.ldgh[i].xzhbqfs * 100) / 100;

          if (this.allList.ldgh[i].sfzjs == '承受方') {
            chenShouNamesA.push(this.allList.ldgh[i].grqc);
            if (this.allList.ldgh[i].sfzzt == '-1' || this.allList.ldgh[i].sfzzt == '0') {
              this.keZhiFuCS = true;
            }
          }
          if (this.allList.ldgh[i].sfzjs == '转让方') {
            zhuanRangNamesA.push(this.allList.ldgh[i].grqc);
            if (this.allList.ldgh[i].sfzzt == '-1' || this.allList.ldgh[i].sfzzt == '0') {
              this.keZhiFuZR = true;
            }
          }
        }
        //维修资金---
        for (let i = 0; this.allList.wxzj.length > i; i++) {
          if (this.allList.wxzj[i].sfzjs == '转让方') {
            this.zhuanRangData.push(this.allList.wxzj[i]);
            this.zhuanRangZongJi = (this.zhuanRangZongJi * 100 + this.allList.wxzj[i].xzhbqfs * 100) / 100;
            if (this.allList.wxzj[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErZRF = (this.zhiFuJinErZRF * 100 + this.allList.wxzj[i].xzhbqfs * 100) / 100;
            }
          }
          if (this.allList.wxzj[i].sfzjs == '承受方') {
            this.chenShouData.push(this.allList.wxzj[i]);
            this.chenShouZongJi = (this.chenShouZongJi * 100 + this.allList.wxzj[i].xzhbqfs * 100) / 100;
            if (this.allList.wxzj[i].sfzzt != 1) {
              //除了已支付的都勾上
              this.zhiFuJinErCSF = (this.zhiFuJinErCSF * 100 + this.allList.wxzj[i].xzhbqfs * 100) / 100;
            }
          }

          if (this.allList.wxzj[i].sfzzt != 1) {
            //除了已支付的都勾上
            this.zhiFuJinEr = (this.zhiFuJinEr * 100 + this.allList.wxzj[i].xzhbqfs * 100) / 100;
          }
          this.zje = (this.zje * 100 + this.allList.wxzj[i].xzhbqfs * 100) / 100;

          if (this.allList.wxzj[i].sfzjs == '承受方') {
            chenShouNamesA.push(this.allList.wxzj[i].grqc);
            if (this.allList.wxzj[i].sfzzt == '-1' || this.allList.wxzj[i].sfzzt == '0') {
              this.keZhiFuCS = true;
            }
          }
          if (this.allList.wxzj[i].sfzjs == '转让方') {
            zhuanRangNamesA.push(this.allList.wxzj[i].grqc);
            if (this.allList.wxzj[i].sfzzt == '-1' || this.allList.wxzj[i].sfzzt == '0') {
              this.keZhiFuZR = true;
            }
          }
        }
        //交易资金
        if (JSON.stringify(this.allList.jyzj) != '{}' && this.allList.jyzj) {
          this.zfje = ((+this.allList.jyzj.jgje) ? (+this.allList.jyzj.jgje) : 0) - ((+this.allList.jyzj.dzzje) ? (+this.allList.jyzj.dzzje) : 0);
        }

        let chenShouNamesB = Array.from(new Set(chenShouNamesA)); //去重
        let zhuanRangNamesB = Array.from(new Set(zhuanRangNamesA)); //去重
        for (let i = 0; chenShouNamesB.length > i; i++) {
          if (chenShouNamesB[i] && chenShouNamesB[i] != '/') {
            if (!this.chenShouNames) {
              this.chenShouNames = chenShouNamesB[i];
            } else {
              this.chenShouNames = this.chenShouNames + ',' + chenShouNamesB[i];
            }
          }
        }
        for (let i = 0; zhuanRangNamesB.length > i; i++) {
          if (zhuanRangNamesB[i] && zhuanRangNamesB[i] != '/') {
            if (!this.zhuanRangNames) {
              this.zhuanRangNames = zhuanRangNamesB[i];
            } else {
              this.zhuanRangNames = this.zhuanRangNames + ',' + zhuanRangNamesB[i];
            }
          }
        }
        this.chenShouZongJi = this.chenShouZongJi.toFixed(2); //保留两位小数
        this.zhuanRangZongJi = this.zhuanRangZongJi.toFixed(2); //保留两位小数
        this.isShow = true;
      }).catch(err => {
        this.isShow = true;
      });
    },
    async submit1(peopleType) {
      if (this.ifAmazon == true) {
        this.sheet = !this.sheet;
        this.peopleType_tyq = peopleType
      } else if (window.baseConfig.versionType.indexOf('铜陵') != -1) {
        //铜陵环境
        this.selectModel = 'jianhang'; //默认选中一个银行
        this.sheet_tl = !this.sheet_tl;
      }else if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
          this.oncePay(peopleType)
      } else {
        this.pay1(peopleType);
      }
    },
    async pay1(peopleType) {
      let data = {};
      data.ywbh = this.ywbh;
      data.payItems = [];
      data.amount = 0;
      if (peopleType == 'all') {
        data.amount = this.zhiFuJinEr; //支付金额
        for (let i = 0; this.zhuanRangData.length > i; i++) {
          if (this.zhuanRangData[i].sfzzt != '1') {
            //除了已支付的都勾上
            data.payItems.push(this.zhuanRangData[i].sfzjxh);
          }
        }
        for (let i = 0; this.chenShouData.length > i; i++) {
          if (this.chenShouData[i].sfzzt != '1') {
            //除了已支付的都勾上
            data.payItems.push(this.chenShouData[i].sfzjxh);
          }
        }
      }
      if (peopleType == 'chengShouFang') {
        data.amount = this.zhiFuJinErCSF;
        for (let i = 0; this.chenShouData.length > i; i++) {
          if (this.chenShouData[i].sfzzt != '1') {
            //除了已支付的都勾上
            data.payItems.push(this.chenShouData[i].sfzjxh);
          }
        }
      }
      if (peopleType == 'zhuanRangFang') {
        data.amount = this.zhiFuJinErZRF;
        for (let i = 0; this.zhuanRangData.length > i; i++) {
          if (this.zhuanRangData[i].sfzzt != '1') {
            //除了已支付的都勾上
            data.payItems.push(this.zhuanRangData[i].sfzjxh);
          }
        }
      }

      if (window.baseConfig.versionType.indexOf('铜陵') != -1) {
        //铜陵环境要传银行
        data.bankType = this.selectModel;
        if (this.selectModel == 'nongshang') {
          data.zffs = this.nongshangZffs;
        }
      }

      if (window.baseConfig.versionType.indexOf('盐城') != -1) {
        //盐城环境可能走APP拉取sdk
        if (sc.isYCSMT()) {
          //我的盐城平台  走APP支付
          data.source = 'yanChengApp';
        } else {
          //其他平台 走H5支付
          data.source = 'yanChengH5';
        }
      }
      //20221224 宝鸡支付加上payUrl
      if(window.baseConfig.versionType.indexOf('宝鸡') != -1){
        data.payUrl='http://debug.epayservice.cn/thirdpay/charge/cashier.do'
        data.deviceType=this.$bit.deviceType=='PC'?'pc':'phone'
      }
      if(window.baseConfig.versionType.indexOf('延安') != -1){
        let zrfcsfbz = ''
        let str=peopleType
        let money = 0
        if (str == 'chengShouFang') {
          money = this.zhiFuJinErCSF
          zrfcsfbz = '0'
        }
        if (str == 'zhuanRangFang') {
          money = this.zhuanRangZongJi
          zrfcsfbz = '1'
        }
        data.zrfcsfbz = zrfcsfbz
      }
      await this.$http.post('/pay/createOrder', data).then(res => {
        console.log(res)
        // console.log('发起下单');
        // console.log(res);
        // window.open(res.payUrl, '_blank');
        if (window.baseConfig.versionType.indexOf('铜陵') != -1) {
          //铜陵生成二维码识别
          if (data.bankType == 'nongshang') {
            window.location.href = res.payUrl;
          } else {
            if (data.bankType == 'gongshang') {
              //张轩凯提供的方法
              console.log(res.payUrl);
              // let url = res.payUrl.split('action="')[1].split('"')[0];
              // let value=res.payUrl.split('biz_content')[1].substring(9).split('\"')[0]
              //  window.location.href=url+'?biz_content='+value
              // this.$http.post('/payConvert/icbcUrlConvert',res.payUrl).then(res1=>{
              //     console.log(res1)
              // })
              document.write(res.payUrl);
              document.forms[0].submit();
            } else {
              this.$bit.router.replace('/shareZf', {
                share: encodeURIComponent(res.payUrl),
                shareType: ''
              });
            }
          }
        } else if (window.baseConfig.versionType.indexOf('盐城') != -1) {
          //盐城环境可能走sdk)
          if (!res.payUrl && data.amount == 0) {
            //当支付金额为0且返回的支付链接为空，则直接提示支付成功并重新获取列表
            this.$message.success('支付成功!');
            this.getPayList();
            return;
          }
          if (sc.isYCSMT()) {
            //我的盐城平台  走APP支付 拉取sdk
            //移动端------
            let u = navigator.userAgent;
            let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
            let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
            // if (isAndroid) {
            //   //这个是安卓操作系统
            //   //调用我的盐城APP  sdk
            //   this.callAndroidnative(res.payUrl);
            // }
            if (isIOS) {
              //这个是ios操作系统
              //调用我的盐城APP  sdk
              this.calliosnative(res.payUrl);
            }else{
              //这个是安卓操作系统
              //调用我的盐城APP  sdk
              this.callAndroidnative(res.payUrl);
            }
          } else {
            //其他平台 走H5支付
            this.$bit.router.push('/goThreePage', { payUrl: res.payUrl });
          }
        } else if (window.baseConfig.versionType.indexOf('体验区') != -1) {
          if (res.isTyq == 1) {
            if (res.payResult == 1) {
              this.$message.success('支付成功!');
							this.sheet = false
              this.getPayList();
            }
          }
        } else if(window.baseConfig.versionType.indexOf('宝鸡') != -1){
          // 必须要存进localstorage，否则会报错，显示不完全
          window.localStorage.removeItem('callbackHTML')
          window.localStorage.setItem('callbackHTML', res.payUrl)
          // 解析返回的 HTML 表单串为 H5 链接
          var action = ''
          var param = ''
          var value = ''
          try {
            action = window.localStorage.getItem('callbackHTML').split('action="')[1].split('"')[0]
            param = window.localStorage.getItem('callbackHTML').split('name="')[1].split('"')[0]
            value = window.localStorage.getItem('callbackHTML').split('value="')[1].split('"')[0]
          } catch(e) {
            action = ''
            param = ''
            value = ''
          }
          let payUrl = res.payUrl
          if (action && param && value) {
            payUrl = action + '?' + param + '=' + encodeURIComponent(value)
          }
          // 生成云闪付二维码供扫码支付
          this.ysfCodeUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent(payUrl)}`
          this.ysfCodeShow = true
        } else if(window.baseConfig.versionType.indexOf('延安') != -1){
            this.ysfCodeUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent(res.payUrl)}`
            this.ysfCodeShow = true
        } 
        else {
          this.$bit.router.push('/goThreePage', { payUrl: res.payUrl });
        }
        this.getPayList();
        // this.$bit.router.back();
      });
    },
    calliosnative(payUrl) {
      //调用我的盐城APP-苹果  sdk
      window.webkit.messageHandlers.calliosnative.postMessage({ url: payUrl });
      // var a=document.createElement('a')
      // a.setAttribute('href',payUrl)
      // document.body.appendChild(a)
      // a.click()
    },
    callAndroidnative(payUrl) {
      //调用我的盐城APP-安卓  sdk
      window.android.callAndroidnative(payUrl);
      // sc.nativeRoute('/main/service/ccbpay')
      // var a=document.createElement('a')
      // a.setAttribute('href',payUrl)
      // document.body.appendChild(a)
      // a.click()
    },
    async submit() {
      let data = {};
      data.hdxh = this.ywxh;
      data.ywbh = this.ywbh;
      data.yijian = '同意';

      this.$http.post('/workflow/submit', data).then(res => {
        console.log('立即支付');
        console.log(res);
        this.$message.success('支付成功!');
        this.$bit.router.back();
      });
    },
    //支付结果状态查询
    payReload() {
      if(window.baseConfig.versionType.indexOf('宝鸡') != -1||window.baseConfig.versionType.indexOf('延安') != -1){
        let data = { ywbh: this.ywbh,serviceName:"sxBaojiPay" };
        this.$http.post('/pay/queryPayResult',data).then(res=>{
          this.$confirm(res.msg, [
            {
              text: '确定',
              onPress: () => { }
            }
          ]);
        })
      }else{
        let data = { ywbh: this.ywbh };
        this.$http.post('/pay/queryPayResultYwbh', data).then(res => {
          this.$confirm(res.msg, [
            {
              text: '确定',
              onPress: () => { }
            }
          ]);
        });
      }
    },
    showmoney() {
      this.$router.push('/moneybank');
    },
    //pos支付
    async posOKBtnFn() {
      if (this.$refs.pos.validate()) {
        await this.$http.post('/pay/createOrder4thirdPartyGet', { bcdzfje: this.zfje, ywbh: this.ywbh }).then(async res => {
          //返回的environment 为test 直接提示支付成功
          //返回的zfddh 生成pos机的二维码
          if (res.environment && res.environment === 'test') {
            await this.$confirm('支付成功!', [
              {
                text: '知道了',
                onPress: () => {
                  this.refreshCurrentPageFn();
                }
              }
            ]);
          } else {
            let zfddh = res.zfddh;
            this.newSse(zfddh)
            this.posCodeUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${zfddh}`;
            this.posShow = false;
            this.posCodeShow = true;
          }
        })
      }
    },
    async posCodeFn() {
      this.posCodeShow = false;
      await this.$loading.show();
      await this.refreshCurrentPageFn();
    },
    //进出账流水
    async queryJyzjlsFn() {
      await this.$loading.show();
      await this.$http.post('/pay/queryJyzjls', { bitload: false, ywbh: this.ywbh }).then(async res => {
        if (res && res.ls && res.ls.length > 0) {
          this.jyzjls = res.ls;
          this.lsShow = true;
          let timerLs = setTimeout(async () => {
            console.log(this.$refs.lsDialog)
          }, 0)
        } else {
          await this.$message.warning('未查到进出账流水信息!')
        }
      })
    },
    //银商在线支付
    async yszxzfFn() {
      if (this.$refs.zxzf.validate()) {
        if (this.zffs) {
          await this.$http.post('/pay/createOrder4postThirdParty', { bcdzfje: this.zfje, ywbh: this.ywbh, zffs: this.zffs, zfptbm: 'yinlian' }).then(async res => {
            if (res.environment && res.environment === 'test') {
              await this.$confirm('支付成功!', [
                {
                  text: '知道了',
                  onPress: () => {
                    this.refreshCurrentPageFn();
                  }
                }
              ]);
            } else {
              this.zxzfShow = false;
              if (window.baseConfig.versionType.indexOf('盐城') != -1 && sc && sc.isYCSMT()) {
                //我的盐城平台  走APP支付 拉取sdk
                //移动端------
                let u = navigator.userAgent;
                let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
                let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
                if (isAndroid) {
                  //这个是安卓操作系统
                  //调用我的盐城APP  sdk
                  window.android.callAndroidnative(res.payurl);
                }
                if (isIOS) {
                  //这个是ios操作系统
                  //调用我的盐城APP  sdk
                  window.webkit.messageHandlers.calliosnative.postMessage({ url: res.payurl });
                }
              } else {
                //其他平台 走H5支付；宝鸡环境改为生成云闪付二维码
                if (window.baseConfig.versionType.indexOf('宝鸡') != -1) {
                  this.ysfCodeUrl = window.baseConfig.baseUrl + `/common/QRCode?content=${encodeURIComponent(res.payurl)}`
                  this.ysfCodeShow = true
                } else {
                  //this.$bit.router.push('/goThreePage', { payUrl: res.payurl });
                  window.location.href = res.payurl;
                }
              }
            }
          })
        } else {
          await this.$message.warning('请选择支付方式!')
        }
      }
    },
    //开启一个双向推送信息方法
    newSse(zfddh){
      let ddh = zfddh
      try{
        let that = this
        if(this.isyancheng){
          let url = `https://yancheng.bit-service.com:30004/message-push/message/sse/connect/${this.$route.query.ywbh}`
          if(window.baseConfig.lb.indexOf('测试')>=0){
            url = `http://yancheng.bit-service.com:8082/message-push/message/sse/connect/${this.$route.query.ywbh}`
          }
          // 监听错误
          this.sse = new EventSource(url)
          // this.sse.onopen = function (event) {
          //    // 与服务器连接成功回调
          //   console.log(event)
          // }
          // this.sse.onerror = function (error) {
          //   console.log(error)
          //  }
          this.sse.onmessage  = function (e) { // 监听消息
            if(e.data&&e.data!=''){
              let info = null
              try{
                info = JSON.parse(e.data)
              }catch(e){
                info = null
              }
              if(that.posCodeShow == false){
                this.sse.close()
                return false
              }
              if(info&&info.status=='1'){
                that.sse.close()
                that.$router.replace(`/paySuccess?zfddH=${ddh}&ywbh=${that.$route.query.ywbh}&ywxh=${that.$route.query.ywxh}`)
              }
            }
          }
			  }
      }catch(e){}
    },
  }
};
</script>
<style lang="scss">
.oncepay{
  height: 100vh;
  width: 100vw;
  position: absolute;
  z-index: 9999;
  background-color: #ffffff;
}
.reload {
  margin-top: 15px;
  text-align: right;
}
.aaa {
  color: #c0c0c0;
  font-weight: bolder;
}
.gopay {
  .v-alert__content {
    width: 100% !important;
  }
  .v-icon.v-icon {
    display: inline !important;
  }
  .v-input__control {
    display: inline !important;
  }
  .v-input__slot {
    display: inline !important;
  }
  .theme--light.v-messages {
    display: none !important;
  }
  .v-chip.v-size--small {
    margin-top: -5px !important;
  }
}
.timeWrap {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  div {
    display: flex;
    justify-content: center;
    margin: 4px 0;
  }
}
</style>
