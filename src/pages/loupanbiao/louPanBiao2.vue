<template>
  <div class="page-loupanbiao" ref="loupanbiaoDiv" v-if="!isLoad">
    <!-- 提示信息 -->
    <div class="tip-div" ref="tipDiv">
      <template v-if="isMiddleman && zjrData.userinfo">
        <span>{{ zjrData.userinfo.grqch }}({{ zjrData.dwinfo.dwqch }})邀请您授权!</span>
        <span>{{ nameExit(hddyData.sjywmc) }}</span>
      </template>
    </div>
    <!-- 模式选择 -->
    <div class="model-div" ref="modelDiv">
      <template v-if="hddyData.llywmc == '商品期房限制备案/登记新建' || hddyData.llywmc == '商品期房限制备案/登记注销' || hddyData.llywmc.indexOf('期房抵押') != -1">
        <div style="display: flex;justify-content: flex-end;align-items: center;padding: 1px 16px;">
          <v-btn v-if="isCheckMore && canCheckArr.length == checkedArr.length" @click="cancelAllCheckFn" small color="primary" dark style="min-width: 60px;height: 30px;line-height: 35px;font-size: 14px;margin-bottom: 6px;margin-left: 10px;">
            取消全选
          </v-btn>
          <v-btn v-if="isCheckMore && canCheckArr.length != checkedArr.length" @click="allCheckFn" small color="primary" dark style="min-width: 60px;height: 30px;line-height: 35px;font-size: 14px;margin-bottom: 6px;margin-left: 10px;">
            全选
          </v-btn>
          <v-switch class="bit-list-switch" :ripple="false" v-model="isCheckMore" :label="isCheckMore ? '单选模式' : '多选模式'" @change="btnTypeFn" style="margin-left: 10px;margin-bottom: 12px;"></v-switch>
        </div>
      </template>
    </div>
    <!-- 颜色表 -->
    <div class="color-div" style="display: flex;justify-content: center;align-items: center;flex-wrap: wrap;" ref="colorDiv">
      <v-row class="pa-0 ma-0 px-4">
        <v-col class="pa-0 px-1" cols="6" sm="6" md="2" lg="2">
          <div class="color-card-div" style="margin:3px 0;display: flex;justify-content: center;align-items: center;">
            <span style="display:inline-block;min-width:76px;white-space:nowrap;letter-spacing: -0.5px;">全部({{ allCount }})</span>
            <span style="flex:1;max-width:100px;height:26px;border-radius:5px;display:inline-block;background-color: transparent;"></span>
          </div>
        </v-col>
        <v-col class="pa-0 px-1" cols="6" sm="6" md="2" lg="2">
          <div class="color-card-div" style="margin:3px 0;display: flex;justify-content: center;align-items: center;">
            <span style="display:inline-block;min-width:76px;white-space:nowrap;letter-spacing: -0.5px;">所有权({{ syqCount }})</span>
            <span style="flex:1;max-width:100px;height:26px;border-radius:5px;display:inline-block;background-color: #ABF1CA;"></span>
          </div>
        </v-col>
        <v-col class="pa-0 px-1" cols="6" sm="6" md="2" lg="2">
          <div class="color-card-div" style="margin:3px 0;display: flex;justify-content: center;align-items: center;">
            <span style="display:inline-block;min-width:76px;white-space:nowrap;letter-spacing: -0.5px;">抵押权({{ dyqCount }})</span>
            <span style="flex:1;max-width:100px;height:26px;border-radius:5px;display:inline-block;background-color: #FFE67B;"></span>
          </div>
        </v-col>
        <v-col class="pa-0 px-1" cols="6" sm="6" md="2" lg="2">
          <div class="color-card-div" style="margin:3px 0;display: flex;justify-content: center;align-items: center;">
            <span style="display:inline-block;min-width:76px;white-space:nowrap;letter-spacing: -0.5px;">用益权({{ yyqCount }})</span>
            <span style="flex:1;max-width:100px;height:26px;border-radius:5px;display:inline-block;background-color: #7BB3F7;"></span>
          </div>
        </v-col>
        <v-col class="pa-0 px-1" cols="6" sm="6" md="2" lg="2">
          <div class="color-card-div" style="margin:3px 0;display: flex;justify-content: center;align-items: center;">
            <span style="display:inline-block;min-width:76px;white-space:nowrap;letter-spacing: -0.5px;">限制权({{ xzqCount }})</span>
            <span style="flex:1;max-width:100px;height:26px;border-radius:5px;inline-block;background-color: #FE9680;"></span>
          </div>
        </v-col>
        <v-col class="pa-0 px-1" cols="6" sm="6" md="2" lg="2">
          <div class="color-card-div" style="margin:3px 0;display: flex;justify-content: center;align-items: center;">
            <span style="display:inline-block;min-width:76px;white-space:nowrap;letter-spacing: -0.5px;">无权利({{ wqlCount }})</span>
            <span style="flex:1;max-width:100px;height:26px;border-radius:5px;display:inline-block;background-color: #EAE9E8;"></span>
          </div>
        </v-col>
      </v-row>
    </div>
    <v-container style="text-align: center;padding:0px;">
      <v-container ref="topDiv">
        <v-card>
          <v-row no-gutters class="pa-2" align="center" justify="center" cols="12" style="">
            <span>
              <!-- {{ZXH}}幢 -->
              {{ zlName }}
            </span>
          </v-row>
          <v-touch v-on:swipeleft="add" v-on:swiperight="reduce">
            <v-row cols="12" align="center" justify="center" no-gutters style="background-color: #f1f2f3;margin-bottom:-13px;">
              <v-col @click="chooseFangBt('all')" class="pa-3" cols="3" style="border-right: solid 1px #d1d4d6;border-top: solid 1px #d1d4d6;background-color: #f1f2f3;">
                楼层
                <!-- <v-icon v-if="allChoose" color="#77b5df">mdi-check-circle-outline</v-icon>
                <v-icon v-if="!allChoose" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon> -->
              </v-col>
              <!-- 左右滑動事件 -->
              <!-- <v-col class="pa-3" cols="2">
                  <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                    <v-icon color="#fff">mdi-chevron-left</v-icon>
                  </v-btn>
                </v-col>  -->
              <v-col>
                <v-btn fab @click="reduce" x-small color="#77b5e9" v-if="listData.length > 1">
                  <v-icon color="#fff">mdi-chevron-double-left</v-icon>
                </v-btn>
                <v-btn fab @click="moveLeft" x-small color="#77b5e9">
                  <v-icon color="#fff">mdi-chevron-left</v-icon>
                </v-btn>
              </v-col>
              <v-col @click="chooseFangBt('danyuan')" class="pa-3" cols="4">
                {{ danYuanHao }}
                <!-- <transition 
                    enter-active-class="animate__animated animate__bounceOut" 
                    leave-active-class=""
                  >
                    <span v-if="visible">{{danYuanHao}}</span>
                  </transition> -->
                单元
                <!-- <v-icon v-if="listData[danyuanIndex].chooseDanYuan" color="#77b5df">mdi-check-circle-outline</v-icon>
                  <v-icon v-if="!listData[danyuanIndex].chooseDanYuan" color="#77b5df">mdi-checkbox-blank-circle-outline</v-icon> -->
              </v-col>
              <v-col>
                <v-btn fab @click="moveRight" x-small color="#77b5e9">
                  <v-icon color="#fff">mdi-chevron-right</v-icon>
                </v-btn>
                <v-btn fab @click="add" x-small color="#77b5e9" v-if="listData.length > 1">
                  <v-icon color="#fff">mdi-chevron-double-right</v-icon>
                </v-btn>
              </v-col>
            </v-row>
          </v-touch>
        </v-card>
      </v-container>

      <v-carousel v-model="carouselModel" hide-delimiters :show-arrows="false" light :touch="{}" :touchless="false" :height="carouselHeight">
        <v-carousel-item v-for="(items1, index1) in listData" :key="index1">
          <v-container v-fixed-scroll="test" no-gutters style="height:100%;overflow-y: hidden;">
            <v-row id="waibu_row" cols="12" style="max-height:100%;overflow-y: scroll;border: solid 1px #d1d4d6;margin-top:-15px;" no-gutters>
              <v-col cols="3" style="border: solid 1px #d1d4d6;">
                <v-col @click="chooseFangBt('ceng', index1)" style="border: solid 1px #d1d4d6;" v-for="(items1, index1) in listData[danyuanIndex].c" :key="index1">
                  {{ items1.qsc }}层
                </v-col>
                <!-- 层号 -->
              </v-col>
              <v-col ref="listScrollRef" class="neibu_col" align="start" justify="center" @touchstart="start($event)" @touchmove="move($event)" @touchend="end($event)" @scroll="listScroll($event)" cols="9" style="">
                <v-col id="bbb" align="start" justify="center" v-for="(items1, index1) in listData[danyuanIndex].c" :key="index1" style="border: solid 1px #fff;">
                  <div class="chaoChu_col" cols="3" v-for="(items2, index2) in items1.h" :key="index2">
                    <v-checkbox v-if="isCheckMore && items2.choose && items2.syq == 'true'" class="check-aa" style="right: -12px;top: -24px;" :ripple="false" v-model="items2.isChecked" @change="clickFWXX(items2, index1, index2)"></v-checkbox>
                    <v-card class="classCardWu2" v-if="!items2.choose" justify="center" align="center"></v-card>
                    <v-card class="classCardWu" v-if="items2.choose && items2.syq != 'true'" justify="center" align="center" @click="clickFWXX(items2, index1, index2)">
                      <span class="spanZi">{{ items2.fh }}</span>
                    </v-card>
                    <v-card :color="syqColor(items2)" class="classCard" v-if="items2.choose && items2.syq == 'true'" justify="center" align="center" @click="clickFWXX(items2, index1, index2)">
                      <span class="spanZi">{{ items2.fh }}</span>
                      <!-- syq -->
                      <!-- <span v-if="items2.syq == 'true'" class="spanZuoShang"></span> -->
                      <!-- xzq -->
                      <span v-if="items2.ywxl.indexOf('行政限制') != -1" class="spanZuoXia2"></span>
                      <!-- xzq -->
                      <span v-if="items2.ywxl.indexOf('司法限制') != -1" class="spanZuoXia"></span>
                      <!-- dyq -->
                      <span v-if="items2.ywxl.indexOf('抵押') != -1" class="spanYouShang"></span>
                      <!-- yyq -->
                      <!-- <span v-if="items2.yyq != 'true'" class="spanYouXia"></span> -->
                      <!-- <span v-if="items2.chooseFang == true" class="spanIcon"><v-icon dark >mdi-checkbox-marked-circle</v-icon></span> -->
                    </v-card>
                  </div>
                </v-col>
              </v-col>
            </v-row>
          </v-container>
        </v-carousel-item>
      </v-carousel>

      <v-row justify="center">
        <v-dialog v-model="dialogFWXX" scrollable max-width="90%">
          <v-card>
            <div class="tab-title-content">
              <div :class="{ 'tab-item-hover': !showhistory }" @click="showhistory = !showhistory" class="tab-title-item">房屋信息</div>
              <div :class="{ 'tab-item-hover': showhistory }" @click="showhistory = !showhistory" class="tab-title-item">房屋历史</div>
            </div>
            <v-divider></v-divider>
            <v-card-text v-if="!showhistory" style="height: 300px;">
              <v-radio-group v-model="dialogm1" column>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">房屋状态：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.ywxl }}</v-col>
                </v-row>
                <v-row v-if="fwqyxxData.syqjd.length > 0 && (fwqyxxData.ywxl.indexOf('已备案') != -1 || fwqyxxData.ywxl.indexOf('已认购议定') != -1)" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">合同备案编码：</v-col>
                  <v-col cols="7" class="text-right">
                    <v-btn style="padding: 0 0px!important;" color="blue darken-1" text @click="clickHt(fwqyxxData.syqjd[0].jyywzmhm, fwqyxxData)">
                      {{ fwqyxxData.syqjd[0].jyywzmhm }}
                    </v-btn>
                  </v-col>
                </v-row>
                <v-row v-if="fwqyxxData.syqjd.length > 0 && (fwqyxxData.ywxl.indexOf('已备案') != -1 || fwqyxxData.ywxl.indexOf('已网签') != -1)" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">买方：</v-col>
                  <v-col cols="7" class="text-right">
                    <span v-for="(syqjdItme, index) in fwqyxxData.syqjd" :key="index">{{ syqjdItme.jyzqc }}</span>
                  </v-col>
                </v-row>
                <v-row v-if="fwqyxxData.syqjd.length > 0 && (fwqyxxData.ywxl.indexOf('已备案') != -1 || fwqyxxData.ywxl.indexOf('已网签') != -1)" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">备案时间：</v-col>
                  <v-col cols="7" class="text-right">{{ fwqyxxData.syqjd[0].htsxrq }}</v-col>
                </v-row>
                <v-row v-if="fwqyxxData.xzqjd.length > 0" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">查封类型：</v-col>
                  <v-col cols="7" class="text-right">{{ fwqyxxData.xzqjd[0].ywxl }}</v-col>
                </v-row>
                <v-row v-if="fwqyxxData.xzqjd.length > 0" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">查封原因：</v-col>
                  <v-col cols="7" class="text-right">{{ fwqyxxData.xzqjd[0].wqqk }}</v-col>
                </v-row>
                <v-row v-if="fwqyxxData.xzqjd.length > 0" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">查封时间：</v-col>
                  <v-col cols="7" class="text-right">{{ fwqyxxData.xzqjd[0].htsxrq }}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">建筑面积：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.jzmj }}㎡</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">规划用途：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.ghyt }}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">建筑结构：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.jzjg }}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">不动产单元号：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.hdjdydm }}</v-col>
                </v-row>
                <v-row v-if="nsdjIsappear" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">拟售单价：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.nsdj }}元/㎡</v-col>
                </v-row>
                <v-row v-if="zdxjIsappear" style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">最低限价：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.zdxj }}元/㎡</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">房屋坐落：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.zl }}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">名义层：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.mylc }}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="5" class="text-left">房屋性质：</v-col>
                  <v-col cols="7" class="text-right">{{ itemsFWXX.fwxz }}</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="6" class="text-left">套内建筑面积：</v-col>
                  <v-col cols="6" class="text-right">{{ itemsFWXX.tnjzmj }}㎡</v-col>
                </v-row>
                <v-row style="margin-bottom:10px;" cols="12" align="end" justify="end" no-gutters>
                  <v-col cols="6" class="text-left">分摊建筑面积：</v-col>
                  <v-col cols="6" class="text-right">{{ itemsFWXX.ftjzmj }}㎡</v-col>
                </v-row>
              </v-radio-group>
            </v-card-text>
            <v-card-text v-if="showhistory" style="height: 300px;padding-bottom:10px">
              <v-data-table :headers="headers" :items="historyList" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort class="elevation-1 padding-top-test"></v-data-table>
            </v-card-text>
            <v-divider></v-divider>
            <v-card-actions style="display: flex;justify-content: flex-end;">
              <v-btn v-if="btApply()" color="blue darken-1" text @click="chooseFangHao2(itemsFWXX)">申请</v-btn>
              <v-btn color="red darken-1" text @click="dialogFWXX = false">关闭</v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
      </v-row>
    </v-container>

    <!-- 按钮 -->
    <btn v-if="isMiddleman || isCheckMore" ref="btn" :btnType="btnType"></btn>
  </div>
</template>
<script>
import Vue from 'vue';
import btn from '@/components/modules/btn';
import { nameExit } from '@/pages/apply/name';
//VueTouch鼠標滑動
import VueTouch from 'vue-touch';
Vue.use(VueTouch, { name: 'v-touch' });

//animate动画
import animate from 'animate.css';
import { inherits } from 'util';
Vue.use(animate);
export default {
  components: { btn },
  data() {
    return {
      itemsFWXX: {
        ywxl: '',
        syq: null,
        xzq: null,
        nsdj: null,
        zdxj: null
      },
      nsdjIsappear: false,
      zdxjIsappear: false,
      dialogm1: '',
      dialogFWXX: false,
      fwqyxxData: {
        syqjd: [],
        ywxl: '',
        xzqjd: []
      },
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      isLoad: true,
      checkboxLouCeng: false,
      colors: ['primary', 'secondary', 'yellow darken-2', 'red', 'orange'],
      carouselModel: 0,
      zlName: '',
      animateIn: '',
      animateOut: '',
      visible: true,
      danyuanIndex: 0,
      danYuanHao: 0,
      chooseHdjdydm: '',
      listData: [
        {
          c: [
            {
              qsc: 0,
              h: []
            }
          ],
          dy: '0'
        }
      ],
      ifChangeDanyuan: true,
      rippleColor: 'primary',
      value: '',
      ZXH: null,
      ywxh: null,
      startPos: {
        x: null,
        y: null,
        time: null
      },
      endPos: {
        x: null,
        y: null,
        timeStemp: null
      },
      allChoose: true,
      queryData: {},
      hddyData: {},
      paramId: '',
      paramData: {},
      toRouter: '',
      ywdy: {},
      carouselHeight: '',
      btnType: {},
      zjrData: {},
      isMiddleman: false,
      dqCity: '',

      showhistory: false,
      historyList: [],
      headers: [
        { text: '序号', align: 'center', value: 'id' },
        { text: '业务编号', align: 'center', value: 'ywbh' },
        { text: '业务类别', align: 'center', value: 'type' },
        { text: '已登人', align: 'center', value: 'owner' },
        { text: '将登人', align: 'center', value: 'futureOwner' },
        { text: '房屋坐落', align: 'center', value: 'houseLocation' },
        { text: '合同金额', align: 'center', value: 'contractAmount' },
        { text: '自付金额', align: 'center', value: 'outOfPocketAmount' },
        { text: '贷款金额', align: 'center', value: 'loanAmount' }
      ],
      isCheckAll: false,
      isCheckMore: false,
      allCount: 0,
      syqCount: 0,
      dyqCount: 0,
      yyqCount: 0,
      xzqCount: 0,
      wqlCount: 0,
      canCheckArr: [],
      checkedArr: []
    };
  },
  created() {
    this.dqCity = window.baseConfig.versionType;
    Vue.prototype.$loading.show();
    console.log('query=====');
    console.log(this.$route.query);
    if (this.$route.query.paramId) {
      this.paramId = this.$route.query.paramId;
      this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));

      this.zlName = this.paramData.zl;
      this.ZXH = this.paramData.zxh;
      this.ywxh = this.paramData.ywxh;
      this.toRouter = this.paramData.toRouter;
      this.queryData = this.paramData;
    } else {
      this.zlName = decodeURIComponent(this.$route.query.zl);
      this.ZXH = this.$route.query.zxh;
      this.ywxh = this.$route.query.ywxh;
      this.queryData = this.$route.query;
    }
    let dwInfo = JSON.parse(this.$bit.storage.getItem('_userinfo')).dwinfo;
    console.log('dwInfo=====');
    console.log(dwInfo);
    if (dwInfo) {
      this.queryData.dwxh = dwInfo.dwxh;
    } else {
      this.queryData.dwxh = '000';
    }
    // this.ZXH = 78166;
    // this.ywxh = 2211;
    //中介判断
    if (this.paramData) {
      if (this.paramData.type == 'middleman') {
        this.isMiddleman = true;
      }
    }
    if (this.isMiddleman) {
      this.getZJRDataFn(() => {
        this.getYwdy();
      });
    } else {
      this.getYwdy();
    }
  },
  async mounted() {
    console.log(9999, this.$vuetify);
  },
  methods: {
    checkAll() {
      this.listData.forEach(dy => {
        dy.c.forEach(c => {
          c.h.forEach(h => {
            h.isChecked = true;
          });
        });
      });
      this.isCheckAll = true;
    },
    checkMore() {
      this.isCheckMore = true;
    },
    cancelCheck() {
      this.listData.forEach(dy => {
        dy.c.forEach(c => {
          c.h.forEach(h => {
            h.isChecked = false;
          });
        });
      });
      this.isCheckAll = false;
      this.isCheckMore = false;
    },
    checkH(h) {
      console.log(h);
      h.isChecked = true;
    },
    checksApply() {
      let hlist = [];
      this.listData.forEach(dy => {
        dy.c.forEach(c => {
          hlist = hlist.concat(c.h.filter(item => item.isChecked));
        });
      });
      //this.$bit.router.push('applyzy_staff', { ywxh: this.ywxh, ...this.paramData, houseArr: hlist }, true);
      //let data = { ...this.paramData, ywxh: this.ywxh, ...hlist, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } };
      // this.$http.post('/businesslpb/getHouseDetail', data, { bitload: false }).then(res=>{
      // 	console.log(741852,res)
      // })
      //console.log(data)
    },
    btApply() {
      if (this.hddyData.hdczqllb == '所有权' || this.hddyData.hdczqllb == '抵押权' || this.hddyData.hdczqllb == '用益权') {
        if (this.fwqyxxData.ywxl.indexOf('限制') != -1) {
          return false;
        }
        if (this.fwqyxxData.ywxl.indexOf('抵押') != -1) {
          return false;
        }
        if (this.hddyData.sjywmc.indexOf('更内容') != -1) {
          if (this.fwqyxxData.ywxl.indexOf('已备案') != -1 || this.fwqyxxData.ywxl.indexOf('已认购') != -1) {
            return true;
          } else {
            return false;
          }
        }
        if (this.hddyData.sjywmc.indexOf('期房买卖') != -1 && this.hddyData.sjywmc.indexOf('注销') != -1) {
          if (this.fwqyxxData.ywxl.indexOf('已备案') != -1) {
            return true;
          } else {
            return false;
          }
        }
        if (this.itemsFWXX.ywxl.indexOf('可售') != -1 && this.itemsFWXX.syq != 'true') {
          this.$message.error('房屋无权利无法申请。015HZJ');
          return false;
        }
        if (this.itemsFWXX.ywxl.indexOf('可售') != -1 && this.itemsFWXX.xzq != 'true') {
          this.$message.error('房屋被限制无法申请。015HZJ');
          return false;
        }
        if (this.dqCity.indexOf('铜陵') != -1 || this.dqCity.indexOf('连云港') != -1 || this.dqCity.indexOf('宝鸡') != -1 || this.dqCity.indexOf('盐城') != -1) {
          if (this.fwqyxxData.ywxl.indexOf('已备案') != -1 || this.fwqyxxData.ywxl.indexOf('已网签') != -1) {
            return true;
          }
        }
        if (this.fwqyxxData.ywxl.indexOf('已认购') != -1 || this.fwqyxxData.ywxl.indexOf('可售') != -1) {
          return true;
        }
        return false;
      } else if (this.hddyData.hdczqllb == '限制权') {
        if (this.grInfo.dwinfo.dwlb.indexOf('资规') != -1 || this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('法院') != -1) {
          if (this.itemsFWXX.syq == 'true') {
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    },
    clickHt(htbabm, fwqyxxData) {
      let htbh = htbabm;
      let htzt = '';
      let htbb = 'l';
      if (fwqyxxData.ywxl.indexOf('已备案') != -1) {
        htzt = 'ba';
      }
      if (fwqyxxData.ywxl.indexOf('已认购议定') != -1) {
        htzt = 'yd';
      }
      if (fwqyxxData.ywxl.indexOf('已认购草签') != -1) {
        htzt = 'cq';
      }

      if (htbabm.indexOf('HTBA2019') != -1 || htbabm.indexOf('HTBA2020') != -1 || htbabm.indexOf('HTBA2021') != -1) {
        htbb = 'n';
      }

      let url = '/ctt/ht/editContract?canedit=false&canbasedata=true&jcqf=zj-sb2020-get-htxx&wdlb=HTMB-MMHT-QFQF-ZX&htbh=' + htbh + '&htzt=' + htzt + '&htbb=' + htbb;

      this.$bit.router.push(url);
    },
    syqColor(items2) {
      return '#ABF1CA';
    },
    chooseWu() {
      this.$message.error('无效房或无权利房。015HZJ');
    },
    getYwdy() {
      this.$http.get('/ywdy/getYwdy?ywmcxh=' + this.queryData.ywxh).then(res => {
        console.log('getYwdy====='); //hdbgdnr  hdczqllb
        console.log(res);
        this.ywdy = res;
        if (this.ywdy.hddy.hdczqllb == '限制权') {
          if (this.grInfo.dwinfo.dwlb.indexOf('法院') != -1) {
            this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '司法限制');
          } else if (this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) {
            this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '行政限制');
          }
        }
        this.hddyData = res.hddy;
        this.getlpb();
      });
    },
    getlpb() {
      console.log(this.queryData);
      this.$http.post('/businesslpb/getlpb', { ...this.queryData, grqch: this.queryData.grqch ? this.queryData.grqch : this.queryData.dwqch }).then(res => {
        console.log('getlpb=====');
        console.log(res);
        this.allCount = 0;
        this.syqCount = 0;
        this.dyqCount = 0;
        this.yyqCount = 0;
        this.xzqCount = 0;
        this.wqlCount = 0;
        this.canCheckArr = [];
        this.allCount = (res.lpb && res.lpb.length) > 0 ? res.lpb.length : 0;
        this.listData = this.$bit.housesGroupFn(res.lpb).dy;
        this.listData.forEach(dy => {
          dy.c.forEach(c => {
            c.h.forEach(h => {
              h.uuid = this.$bit.uuid();
              h.isChecked = false;
              if (h.syq == 'true') {
                this.syqCount++;
                this.canCheckArr.push(h);
                if (h.dyq != 'true') {
                  this.dyqCount++;
                }
                if (h.yyq != 'true') {
                  this.yyqCount++;
                }
                if (h.xzq != 'true') {
                  this.xzqCount++;
                }
              } else {
                this.wqlCount++;
              }
            });
          });
        });
        console.log('listData=====');
        console.log(this.listData, this.canCheckArr);
        // for(let i = 0;this.listData.length > i; i++){
        //       this.listData[i].c = this.listData[i].c.reverse();//倒序
        // }
        this.danYuanHao = this.listData[this.danyuanIndex].dy;
        this.isLoad = false;
        Vue.prototype.$loading.hide();
        this.btnTypeFn();
      });
    },
    chooseFangHao(index0, index1, index2) {
      //多選
      this.listData[index0].c[index1].h[index2].choose = !this.listData[index0].c[index1].h[index2].choose;
    },
    arrSortHistory(obj1, obj2) {
      var val1 = obj1.id;
      var val2 = obj2.id;
      if (val1 > val2) {
        return -1;
      } else if (val1 < val2) {
        return 1;
      } else {
        return 0;
      }
    },
    //全选
    allCheckFn() {
      this.checkedArr = [];
      this.canCheckArr.forEach(val => {
        val.isChecked = true;
        this.checkedArr.push(val);
      });
      this.$forceUpdate();
    },
    //取消全选
    cancelAllCheckFn() {
      this.checkedArr = [];
      this.canCheckArr.forEach(val => {
        val.isChecked = false;
      });
      this.$forceUpdate();
    },
    clickFWXX(items2, index1, index2) {
      console.log(items2);
      if (this.isCheckMore && items2.syq == 'true') {
        if (this.checkedArr.length > 0) {
          let existIndex = this.checkedArr.findIndex(val => val.uuid === items2.uuid);
          if (existIndex > -1) {
            items2.isChecked = false;
            this.checkedArr.splice(existIndex, 1);
          } else {
            items2.isChecked = true;
            this.checkedArr.push(items2);
          }
        } else {
          items2.isChecked = true;
          this.checkedArr.push(items2);
        }
        this.$forceUpdate();
      } else {
        //这里添加查询房源业务信息
        this.historyList = [];
        this.showhistory = false;
        this.$loading.show();
        //this.$http.post('/businesslpb/getlpbfwxx',{fbm:items2.fbm},{ bitload: false })
        this.$http.all([this.$http.post('/v2/business/getTransactionInfo', { hdjdydm: items2.hdjdydm, fbm: items2.fbm }, { bitload: false }), this.$http.post('/businesslpb/getfwqyxx', { fbm: items2.fbm, hdjdydm: items2.hdjdydm, hxh: items2.hxh, ...this.queryData }, { bitload: false })]).then(async res => {
          await this.$loading.hide();
          this.historyList = res[0];
          this.historyList.sort(this.arrSortHistory);
          console.log('最低限价res=========', res);
          this.fwqyxxData = res[1];
          this.dialogFWXX = true;
          this.itemsFWXX = items2;
          if (res[1].nsdj) {
            this.nsdjIsappear = true;
            this.itemsFWXX.nsdj = res[1].nsdj;
          }
          if (res[1].zdxj) {
            this.zdxjIsappear = true;
            this.itemsFWXX.zdxj = res[1].zdxj;
          }
        });
      }
    },
    async chooseFangHao2(item) {
      this.dialogFWXX = false;
      if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        this.checkedArr = [item];
        await this.createZXYWFn();
      } else {
        if (this.hddyData.sjywmc.indexOf('抵(买卖)') != -1) {
          item.sfcjdyyw = '是';
        }
        let Hdjdydm = item.hdjdydm;
        let Fbm = item.fbm;
        let data = {};
        data.ywxh = this.ywxh;
        data.fwxx = [{ ...item }];

        let url = '';
        if (this.hddyData.hdbgdnr.indexOf('转移') != -1) {
          //url = "/applyzy_self";
          if (this.hddyData.llywmc.indexOf('期房') != -1) {
            url = '/applyzy_qf';
          } else {
            url = '/applyzy_self'; //转移 自行成交
          }
        }
        if (this.hddyData.hdbgdnr.indexOf('更名') != -1) {
          url = `/applygrm?ywxh=${this.ywxh}`; //更名
        }
        if (this.hddyData.hdbgdnr.indexOf('更物') != -1) {
          url = `/applygw?ywxh=${this.ywxh}`; //更物
        }
        if (this.hddyData.hdbgdnr.indexOf('更内容') != -1) {
          //url = `/applygnr?ywxh=${this.ywxh}`;//更内容
          url = '/applyzy_qf';
        }
        url = this.toRouter || url;
        let dwInfo = JSON.parse(this.$bit.storage.getItem('_userinfo')).dwinfo;
        await this.$loading.show();
        this.$http.post('/v2/business/validateCanDone', data).then(res => {
          //先校验是否可点
          // this.$router.push({
          //  path: url,
          //  query:{ fbm:Fbm,hxh:item.hxh,...this.queryData}
          // });
          if (this.hddyData.llywmc.indexOf('期房') != 1) {
            if (this.isMiddleman) {
              this.$confirm(`确定授权此套房屋?`, [
                {
                  text: '取消'
                },
                {
                  text: '授权',
                  onPress: () => {
                    this.$loading.show();
                    this.middlemanCreateYWBBHFn([{ ywxh: this.ywxh, ...this.paramData, ...item }]);
                  }
                }
              ]);
            } else {
              this.$bit.router.push(url, { ywxh: this.ywxh, ...this.paramData, houseArr: [item] }, true);
            }
          } else {
            this.$router.push({
              path: url,
              query: { fbm: Fbm, hxh: item.hxh, ...this.queryData }
            });
          }
        });
      }
    },
    chooseFangBt(type, louCengIndex, fangIndex) {
      if (type == 'all') {
        console.log(this.allChoose);
        console.log(this.listData);
        if (this.allChoose) {
          for (let i = 0; this.listData.length > i; i++) {
            for (let j = 0; this.listData[i].c.length > j; j++) {
              for (let k = 0; this.listData[i].c[j].h.length > k; k++) {
                Vue.set(this.listData[i].c[j].h[k], 'chooseFang', false);
              }
              Vue.set(this.listData[i].c[j], 'chooseLouCeng', false);
            }
          }
          this.allChoose = false;
        } else {
          for (let i = 0; this.listData.length > i; i++) {
            for (let j = 0; this.listData[i].c.length > j; j++) {
              for (let k = 0; this.listData[i].c[j].h.length > k; k++) {
                Vue.set(this.listData[i].c[j].h[k], 'chooseFang', true);
              }
              Vue.set(this.listData[i].c[j], 'chooseLouCeng', true);
            }
          }
          this.allChoose = true;
        }
      }
      if (type == 'danyuan') {
        if (this.listData[this.danyuanIndex].chooseDanYuan) {
          for (let i = 0; this.listData[this.danyuanIndex].c.length > i; i++) {
            for (let j = 0; this.listData[this.danyuanIndex].c[i].h.length > j; j++) {
              Vue.set(this.listData[this.danyuanIndex].c[i].h[j], 'chooseFang', false);
            }
            Vue.set(this.listData[this.danyuanIndex].c[i], 'chooseLouCeng', false);
          }
          Vue.set(this.listData[this.danyuanIndex], 'chooseDanYuan', false);
        } else {
          for (let i = 0; this.listData[this.danyuanIndex].c.length > i; i++) {
            for (let j = 0; this.listData[this.danyuanIndex].c[i].h.length > j; j++) {
              Vue.set(this.listData[this.danyuanIndex].c[i].h[j], 'chooseFang', true);
            }
            Vue.set(this.listData[this.danyuanIndex].c[i], 'chooseLouCeng', true);
          }
          Vue.set(this.listData[this.danyuanIndex], 'chooseDanYuan', true);
        }
      }
      if (type == 'ceng') {
        if (this.listData[this.danyuanIndex].c[louCengIndex].chooseLouCeng) {
          for (let i = 0; this.listData[this.danyuanIndex].c[louCengIndex].h.length > i; i++) {
            Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[i], 'chooseFang', false);
          }
          Vue.set(this.listData[this.danyuanIndex].c[louCengIndex], 'chooseLouCeng', false);
        } else {
          for (let i = 0; this.listData[this.danyuanIndex].c[louCengIndex].h.length > i; i++) {
            Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[i], 'chooseFang', true);
          }
          Vue.set(this.listData[this.danyuanIndex].c[louCengIndex], 'chooseLouCeng', true);
        }
      }
      if (type == 'fang') {
        if (this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex].chooseFang) {
          Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex], 'chooseFang', false);
        } else {
          Vue.set(this.listData[this.danyuanIndex].c[louCengIndex].h[fangIndex], 'chooseFang', true);
        }
      }
    },
    moveLeft() {
      this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft - 88;
    },
    moveRight() {
      this.$refs.listScrollRef[this.danyuanIndex].scrollLeft = this.$refs.listScrollRef[this.danyuanIndex].scrollLeft + 88;
    },
    test() {
      // console.log(`scroll bar update`);
    },
    getAngle(angx, angy) {
      return (Math.atan2(angy, angx) * 180) / Math.PI;
    },
    getDirection(startx, starty, endx, endy) {
      var angx = endx - startx;
      var angy = endy - starty;
      var result = 0; //默认标记没有滑动
      //如果滑动距离太短
      if (Math.abs(angx) < 2 && Math.abs(angy) < 2) {
        return result;
      }
      var angle = this.getAngle(angx, angy);
      if (angle >= -135 && angle <= -45) {
        console.log('向上');
        result = 1; //向上
      } else if (angle > 45 && angle < 135) {
        console.log('向下');
        result = 2; //向下
      } else if ((angle >= 135 && angle <= 180) || (angle >= -180 && angle < -135)) {
        console.log('向左');
        // if(this.ifChangeDanyuan == true){//向左滑到底切换单元
        //   this.add();
        // }
      } else if (angle >= -45 && angle <= 45) {
        console.log('向右');
        // if(this.ifChangeDanyuan == true){//向右滑到底切换单元
        //   this.reduce();
        // }
      }
      return result;
    },
    start(event) {
      let tabbarRef = this.$refs.tabbarRef;
      let touchS = event.targetTouches[0]; //touches数组对象获得屏幕上所有的touch，取第一个touch
      this.startPos.x = touchS.pageX; //取第一个touch的坐标值
      this.startPos.y = touchS.pageY; //取第一个touch的坐标值
      this.startPos.time = new Date(); //取第一个touch的坐标值
    },
    move(event) {
      //当屏幕有多个touch或者页面被缩放过，就不执行move操作
      if (event.targetTouches.length > 1 || (event.scale && event.scale !== 1)) return;
    },
    end(event) {
      let touchE = event.changedTouches[0];
      this.endPos.x = touchE.pageX;
      this.endPos.y = touchE.pageY;
      this.endPos.timeStemp = new Date();
      let direction = this.getDirection(this.startPos.x, this.startPos.y, this.endPos.x, this.endPos.y);
    },

    listScroll($event) {
      var _this = this;
      this.ifChangeDanyuan = false;
      if (parseInt($event.target.clientWidth) + parseInt($event.target.scrollLeft) === parseInt($event.target.scrollWidth)) {
        this.ifChangeDanyuan = true;
        // this.add();
      }
      if (parseInt($event.target.scrollLeft) === 0) {
        this.ifChangeDanyuan = true;
        // this.reduce();
      }
    },
    changeDanyuan($event) {
      //按住滑动
      // console.log($event.changedTouches[0].screenX - $event.changedTouches[0].screenY)
      let num = $event.changedTouches[0].screenX - $event.changedTouches[0].screenY;
      if (num > 0 && this.ifChangeDanyuan == true) {
        this.reduce();
      }
      if (num < 0 && this.ifChangeDanyuan == true) {
        this.add();
      }
      this.ifChangeDanyuan = true;
    },
    add2($event) { },
    reduce2() {
      console.log('reduce2');
    },
    add() {
      if (this.listData.length < 2) {
        //单元数量少于2时，不切换
        return;
      }
      this.carouselModel++;

      this.animateIn = '';
      this.animateOut = '';
      if (this.danyuanIndex + 1 == this.listData.length) {
        this.danyuanIndex = 0;
      } else {
        this.danyuanIndex++;
      }
      this.danYuanHao = this.listData[this.danyuanIndex].dy;

      this.animateIn = 'animate__animated animate__rotateInDownRight';
      this.animateOut = 'animate__animated animate__rotateOutDownRight';
      this.visible = !this.visible;
      // this.visible = false;
      // await setTimeout(function(){
      //   this.visible = true;
      //   console.log("setTimeout")
      // },100);
    },
    reduce() {
      if (this.listData.length < 2) {
        //单元数量少于2时，不切换
        return;
      }

      if (this.carouselModel == 0) {
        this.carouselModel = this.listData.length - 1;
      } else {
        this.carouselModel--;
      }

      this.animateIn = '';
      this.animateOut = '';
      if (this.danyuanIndex == 0) {
        this.danyuanIndex = this.listData.length - 1;
      } else {
        this.danyuanIndex--;
      }
      this.danYuanHao = this.listData[this.danyuanIndex].dy;

      this.animateIn = 'animate__animated animate__rotateInDownLeft';
      this.animateOut = 'animate__animated animate__rotateOutDownLeft';
      this.visible = !this.visible;
    },
    submit() {
      let chooseArry = [];
      for (let i = 0; this.listData.length > i; i++) {
        for (let j = 0; this.listData[i].c.length > j; j++) {
          for (let k = 0; this.listData[i].c[j].h.length > k; k++) {
            if (this.listData[i].c[j].h[k].chooseFang) {
              chooseArry.push(this.listData[i].c[j].h[k].hdjdydm);
            }
          }
        }
      }
      console.log('chooseArry');
      console.log(chooseArry);
      this.$message.success('提交成功!');
      this.$bit.router.push('/index');
    },
    //按钮判断
    btnTypeFn() {
      if (this.isMiddleman) {
        this.btnType = {
          backFn: '否',
          tip: '选择房屋直接授权'
        };
      }
      if (this.isCheckMore) {
        this.btnType = {
          backFn: '否',
          tip: '',
          btns: [
            {
              str: '申请',
              fn: async () => {
                //多选
                if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
                  await this.createZXYWFn();
                } else if (this.ywdy.hddy.hdczqllb == '限制权') {
                  await this.createXZYWFn();
                } else if (this.ywdy.hddy.hdczqllb == '抵押权') {
                  await this.createDYYWFn();
                }
              }
            }
          ]
        };
      }
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        this.carouselHeight =
          this.$refs.loupanbiaoDiv.offsetHeight -
          this.$refs.modelDiv.offsetHeight -
          this.$refs.colorDiv.offsetHeight -
          this.$refs.tipDiv.offsetHeight -
          this.$refs.topDiv.offsetHeight -
          (this.$refs.btn ? this.$refs.btn.$el.offsetHeight : 12);
        console.log(this.carouselHeight);
      }, 0);
    },
    //获取经纪人信息
    async getZJRDataFn(callback) {
      if (this.isMiddleman) {
        await this.$http.post('/v2/business/getInfoByToken', { tokenInfo: this.paramData.tokenInfo }, { bitload: false }).then(async res => {
          this.zjrData = res;
          if (callback) {
            callback();
          }
        });
      } else {
        if (callback) {
          callback();
        }
      }
    },
    //中介生成业务
    async middlemanCreateYWBBHFn(selected) {
      let zjrObj = {
        dwlb: this.zjrData.dwinfo.dwlb,
        dwqch: this.zjrData.dwinfo.dwqch,
        dwxh: this.zjrData.dwinfo.dwxh,
        grqch: this.zjrData.userinfo.grqch,
        grxh: this.zjrData.userinfo.grxh,
        zjhm: this.zjrData.userinfo.zjhm,
        zjlb: this.zjrData.userinfo.zjlb,
        zjrlb: '经纪企业'
      };
      for (var index = 0; index < selected.length; index++) {
        let val = selected[index];
        let data = { ywxh: this.ywxh, ...val };
        await this.$loading.hide();
        await this.$bit.inputDataPopFn(this.ywdy.hddy).then(async inputData => {
          await this.$loading.show();
          await this.$http
            .post('/spxf/business/house/info', { ...data, ...inputData }, { bitload: false })
            .then(async res => {
              let indexModulesData = await this.$bit.modulesDataFn(res);
              indexModulesData.ywxh = this.ywxh;
              if (this.$route.query.ywxlxh) {
                indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
                indexModulesData.hd.ywxlxhAbled = false;
              } else {
                indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
              }
              indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
              indexModulesData.sfcjdyyw = val.sfcjdyyw;
              //获取联系信息
              console.log(111231323, indexModulesData);
              await this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async resModulesData => {
                indexModulesData = resModulesData;
                //添加当前人为中间人...
                indexModulesData.zjr.push(zjrObj);
                //添加代理人
                if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
                  indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
                }
                //初始化快递信息
                indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                //获取房屋信息之后先保存一次,即先生成业务编号
                console.log('初次保存的数据:', indexModulesData);
                if (index == 0) {
                  this.modulesData = indexModulesData;
                } else {
                  indexModulesData.glywbh = this.ywbh;
                }
                await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                  if (index == 0) {
                    this.ywbh = res1;
                  }
                  if (index == selected.length - 1) {
                    await this.$loading.hide();
                    await this.$confirm('授权成功', [
                      {
                        text: '知道了',
                        onPress: async () => {
                          await this.$bit.router.replace('/list_history');
                        }
                      }
                    ]);
                  }
                });
              });
            })
            .catch(async err => {
              await this.$loading.hide();
            });
        });
      }
    },
    //注销生成业务
    async createZXYWFn() {
      //多房生成业务
      //取第一个去查相关信息
      if (this.checkedArr.length > 0) {
        await this.$loading.show();
        let data = {
          ...this.paramData,
          ywxh: this.ywxh,
          ...this.checkedArr[0],
          grqch: this.paramData.grqch ? this.paramData.grqch : this.paramData.dwqch,
          zjhm: this.paramData.zjhm ? this.paramData.zjhm : this.paramData.dwzjhm,
          ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc, sjywmc: this.ywdy.hddy.sjywmc }
        };
        let url;
        if (this.ywdy.hddy.llywmc.indexOf('注销') != -1) {
          if (this.ywdy.hddy.hdczqllb == '限制权') {
            url = '/zxyw/business/qfxzzx/info';
          } else {
            url = '/zxyw/business/house/info';
          }
        } else {
          url = '/businesslpb/getHouseDetail';
        }
        await this.$http.post(url, data, { bitload: false }).then(async res => {
          let indexModulesData = await this.$bit.modulesDataFn(res);
          indexModulesData.ywxh = this.ywxh;
          indexModulesData.businessinfo.wqxtywzt = this.checkedArr[0].ywxl ? this.checkedArr[0].ywxl : '';
          if (this.paramData.ywxlxh) {
            indexModulesData.hd.ywxlxh = this.paramData.ywxlxh;
            indexModulesData.hd.ywxlxhAbled = false;
          } else {
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          }
          indexModulesData = this.$bit.addJDGRFn(indexModulesData, this.ywdy.hddy);
          indexModulesData = this.$bit.addJDQLFn(indexModulesData, this.ywdy.hddy, this.grInfo);
          //加入多个房子
          indexModulesData.yd_f.zhlist[0].hlist = this.checkedArr;
          //初始化快递信息
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
          //生成业务
          await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res => {
            await this.$loading.hide();
            await this.$message.success('业务创建成功!');
            await this.$bit.router.replace('/detail_staff', { ywbh: res, ywxh: this.ywxh });
          });
        });
      } else {
        await this.$message.warning('请先选择房屋!');
      }
    },
    //限制生成业务
    async createXZYWFn() {
      //多房生成业务
      //取第一个去查相关信息
      if (this.checkedArr.length > 0) {
        await this.$loading.show();
        let data = {
          ...this.paramData,
          ywxh: this.ywxh,
          ...this.checkedArr[0],
          grqch: this.paramData.grqch ? this.paramData.grqch : this.paramData.dwqch,
          zjhm: this.paramData.zjhm ? this.paramData.zjhm : this.paramData.dwzjhm,
          ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc, sjywmc: this.ywdy.hddy.sjywmc }
        };
        let url;
        if (
          this.checkedArr[0].ywxl &&
          (this.checkedArr[0].ywxl.indexOf('已认购') != -1 || this.checkedArr[0].ywxl.indexOf('已网签') != -1 || this.checkedArr[0].ywxl.indexOf('已备案') != -1)
        ) {
          //半路上车
          url = '/businesslpb/getblscqyxx';
        } else {
          url = '/businesslpb/getHouseDetail';
        }
        await this.$http.post(url, data, { bitload: false }).then(async res => {
          let indexModulesData = await this.$bit.modulesDataFn(res);
          indexModulesData.ywxh = this.ywxh;
          indexModulesData.businessinfo.wqxtywzt = this.checkedArr[0].ywxl ? this.checkedArr[0].ywxl : '';
          if (this.paramData.ywxlxh) {
            indexModulesData.hd.ywxlxh = this.paramData.ywxlxh;
            indexModulesData.hd.ywxlxhAbled = false;
          } else {
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          }
          indexModulesData = this.$bit.addJDGRFn(indexModulesData, this.ywdy.hddy);
          indexModulesData = this.$bit.addJDQLFn(indexModulesData, this.ywdy.hddy, this.grInfo);
          //加入多个房子
          indexModulesData.yd_f.zhlist[0].hlist = this.checkedArr;
          //初始化快递信息
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
          //生成业务
          await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res => {
            await this.$loading.hide();
            await this.$message.success('业务创建成功!');
            await this.$bit.router.replace('/detail_staff', { ywbh: res, ywxh: this.ywxh });
          });
        });
      } else {
        await this.$message.warning('请先选择房屋!');
      }
    },
    //抵押生成业务
    async createDYYWFn() {
      //多房生成业务
      //取第一个去查相关信息
      if (this.checkedArr.length > 0) {
        await this.$loading.show();
        let data = {
          ...this.paramData,
          ywxh: this.ywxh,
          ...this.checkedArr[0],
          grqch: this.paramData.grqch ? this.paramData.grqch : this.paramData.dwqch,
          zjhm: this.paramData.zjhm ? this.paramData.zjhm : this.paramData.dwzjhm,
          ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc, sjywmc: this.ywdy.hddy.sjywmc }
        };
        let url;
        if (
          this.checkedArr[0].ywxl &&
          (this.checkedArr[0].ywxl.indexOf('已认购') != -1 || this.checkedArr[0].ywxl.indexOf('已网签') != -1 || this.checkedArr[0].ywxl.indexOf('已备案') != -1)
        ) {
          //半路上车
          url = '/businesslpb/getblscqyxx';
        } else {
          url = '/businesslpb/getHouseDetail';
        }
        await this.$http.post(url, data, { bitload: false }).then(async res => {
          let indexModulesData = await this.$bit.modulesDataFn(res);
          indexModulesData.ywxh = this.ywxh;
          indexModulesData.businessinfo.wqxtywzt = this.checkedArr[0].ywxl ? this.checkedArr[0].ywxl : '';
          if (this.paramData.ywxlxh) {
            indexModulesData.hd.ywxlxh = this.paramData.ywxlxh;
            indexModulesData.hd.ywxlxhAbled = false;
          } else {
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          }
          indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
          // indexModulesData = this.$bit.addJDGRFn(indexModulesData,this.ywdy.hddy);
          // indexModulesData = this.$bit.addJDQLFn(indexModulesData,this.ywdy.hddy,this.grInfo);
          //加入多个房子
          indexModulesData.yd_f.zhlist[0].hlist = this.checkedArr;
          //初始化快递信息
          indexModulesData = this.$bit.initKDXXFn(indexModulesData);
          //生成业务
          await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res => {
            await this.$loading.hide();
            await this.$message.success('业务创建成功!');
            await this.$bit.router.replace('/detail_qf', { ywbh: res, ywxh: this.ywxh });
          });
        });
      } else {
        await this.$message.warning('请先选择房屋!');
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.ps__rail-x {
  display: block;
  z-index: 99 !important; /*大于fixed table 的z-index*/
}
.aaa {
  color: #3b8347;
  border: solid 1px #d1d4d6;
  text-align: center;
  background-color: #f56839;
  overflow-x: hidden;
}
.chaoChu {
  white-space: nowrap;
  overflow-x: scroll;
}
.chaoChu_col {
  display: inline-block;
  width: 100px;
  margin-right: 10px;
  margin-top: 12px;
  position: relative;
}
.topClass {
  margin-top: -15px;
}
.choosedFang {
  background-color: #f1f2f3;
}
.neibu_col {
  position: relative;
  top: 0;
  height: 100%;
  overflow-x: scroll;
  white-space: nowrap;
  padding: 0;
}

.classCard {
  /* background-color: #007ae1!important;
  color: #000; */
  width: 100px;
  height: 26px;
}
.classCardWu {
  width: 100px;
  height: 26px;
  background-color: #eae9e8 !important;
  border: dashed 1px #abf1ca;
}
.classCardWu2 {
  width: 100px;
  height: 26px;
}
.spanZi {
  position: absolute;
  top: 0;
  bottom: 0%;
  left: 0;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}
.spanZuoShang {
  position: absolute;
  top: 0;
  bottom: 50%;
  left: 0;
  right: 50%;
  background-color: #ffe7cd !important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanZuoXia {
  position: absolute;
  top: 50%;
  bottom: 0;
  left: 0;
  right: 50%;
  background-color: #f67b74 !important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanZuoXia2 {
  position: absolute;
  top: 50%;
  bottom: 0;
  left: 0;
  right: 50%;
  background-color: #fe9680 !important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouShang {
  position: absolute;
  top: 0;
  bottom: 50%;
  left: 50%;
  right: 0;
  background-color: #ffe67b !important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanYouXia {
  position: absolute;
  top: 50%;
  bottom: 0%;
  left: 50%;
  right: 0;
  background-color: #7bb3f7 !important;
  z-index: 1;
  /* opacity:0.8; */
}
.spanIcon {
  position: absolute;
  left: 0%;
  z-index: 5;
}
#bbb {
  padding: 0;
  /* margin-top: 15.9px; */
  margin-left: 10px;
  /*  */
  height: 50px;
}
.v-input__control {
  display: inline;
}
.v-input__slot {
  display: inline;
}
.checkBox {
  display: inline;
}

.page-loupanbiao {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}
.tip-div {
  padding: 0 16px;
  padding-bottom: 12px;
  text-align: center;
  line-height: 20px;
  span {
    display: block;
  }
}
.tab-title-content {
  height: 40px;
  width: 100%;
  .tab-title-item {
    width: 100px;
    text-align: center;
    height: 40px;
    line-height: 40px;
    font-size: 16px;
    float: left;
    cursor: pointer;
  }
  .tab-item-hover {
    background: #1d87d1;
    color: #fff;
  }
}
.info-box-content {
  border-bottom: 1px solid #b3d4fc;
}
.padding-top-test {
  margin-top: 20px;
}
.btn {
  color: #1d87d1;
  margin-left: 10px;
  cursor: pointer;
}
.check-aa {
  position: absolute;
  right: -15px;
  top: -30px;
  z-index: 10;
}
</style>
