<template>
  <div class="page-loupanbiao" ref="loupanbiaoDiv" v-if="!isLoad">
    <!-- 提示信息 -->
    <div class="tip-div" ref="tipDiv">
      <template v-if="isMiddleman&&zjrData.userinfo">
        <span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
        <span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
      </template>
    </div>
    <!-- 楼盘表 -->
    <div class="lpb-div" ref="resultRef">
      <template v-if="lpbShow">
        <lpb :multipleChoice="multipleChoice" bitemit :hddy="ywdy.hddy" :data="listData" :zl="zl" :height="hei" :width="wid" ref="lpb" @hClick="hClickFn"></lpb>
      </template>
    </div>

    <!-- 按钮 -->
    <btn ref="btn" :btnType="btnType"></btn>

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
          <v-btn v-if="btApply()&&ywdy.hddy.sjywmc != '现房买卖'&&ywdy.hddy.sjywmc != '现房买卖抵(买卖)'" color="blue darken-1" text @click="chooseFangHao2(itemsFWXX)">申请</v-btn>
          <v-btn v-if="btApply()&&(ywdy.hddy.sjywmc == '现房买卖'||ywdy.hddy.sjywmc == '现房买卖抵(买卖)')" color="blue darken-1" text @click="xfmmApply(itemsFWXX)">申请</v-btn>
          <v-btn color="red darken-1" text @click="dialogFWXX = false">关闭</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </div>
</template>
<script>
import lpb from '@/components/modules/lpb.vue';
import btn from '@/components/modules/btn';
import Vue from 'vue';
import { nameExit } from '@/pages/apply/name';
export default {
  components: { lpb, btn },
  data() {
    return {
      nameExit,
      multipleChoice: false,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      dqCity: window.baseConfig.versionType,
      isLoad: true,
      lpbShow: false,
      ywxh: null,
      paramId: '',
      paramData: {},
      isMiddleman: false,
      isAgent:false,
      jfjfz: false,
      zjrData: {},
      ywdy: {},
      btnType: {},
      hei: 0,
      wid: 0,
      zl: '',
      dialogFWXX: false,
      showhistory: false,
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
      fwqyxxData: {
        syqjd: [],
        ywxl: '',
        xzqjd: []
      },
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
      checkedArr: []
    };
  },
  async mounted() {
    if (this.$route.query.paramId) {
      this.paramId = this.$route.query.paramId;
      this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
      console.log(this.paramData)
      this.queryData = this.paramData;
      this.zl = this.queryData.zl;
      this.ywxh = this.paramData.ywxh;
    } else {
      this.ywxh = this.$route.query.ywxh;
      this.queryData = this.$route.query;
    }
    //中介判断
    if (this.paramData) {
      if (this.paramData.type == 'middleman') {
        this.isMiddleman = true;
      }
      if (this.paramData.type == 'agent') {
        this.isAgent = true;
      }
      if (+this.paramData.jfjfz == 1) {
        this.jfjfz = true;
      }
    }
    if (this.isMiddleman) {
      await this.getZJRDataFn(async () => {
        await this.getYwdy();
      })
    } else {
      await this.getYwdy();
    }
  },
  methods: {
    //获取业务定义
    async getYwdy() {
      await this.$loading.show();
      await this.$http.get("/ywdy/getYwdy?ywmcxh=" + this.queryData.ywxh, { bitload: false }).then(async res => {
        this.ywdy = res;
        //是否楼盘表多选
        if (this.ywdy.hddy.llywmc == '商品期房限制备案/登记新建' || this.ywdy.hddy.llywmc == '商品期房限制备案/登记注销' || this.ywdy.hddy.llywmc.indexOf('期房抵押') != -1) {
          this.multipleChoice = true;
        }
        if (this.ywdy.hddy.hdczqllb == '限制权') {
          if (this.grInfo.dwinfo.dwlb.indexOf('法院') != -1) {
            this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '司法限制');
          } else if (this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('资规') != -1) {
            this.ywdy.ywxl = this.ywdy.ywxl.filter(val => val.hdmc === '行政限制' || val.hdmc === '限制冻结');
          }
        }
        await this.getlpb();
      });
    },
    //获取数据
    async getlpb() {
      await this.$http.post("/businesslpb/getlpb", { ...this.queryData, grqch: this.queryData.grqch ? this.queryData.grqch : this.queryData.dwqch }, { bitload: false }).then(async res => {
        this.listData = this.$bit.housesGroupFn(res.lpb);
        this.isLoad = false;
        this.btnTypeFn();
        await this.$loading.hide();
      });
    },
    //按钮判断
    btnTypeFn() {
      if (this.isMiddleman) {
        this.btnType = {
          backFn: '否',
          tip: '选择房屋直接授权'
        };
      }
      if (this.multipleChoice) {
        this.btnType = {
          backFn: '否',
          tip: '请先选择房屋',
          btns: [
            {
              str: '申请',
              fn: async () => {
                this.checkedArr = this.$refs.lpb.dealHDataFn();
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
        this.hei = this.$refs.loupanbiaoDiv.offsetHeight - this.$refs.tipDiv.offsetHeight - ((this.$refs.btn && this.$refs.btn.$el && this.$refs.btn.$el.offsetHeight) ? this.$refs.btn.$el.offsetHeight : 0) - 21;
        this.wid = this.$refs.resultRef.offsetWidth;
        this.$refs.resultRef.style.height = this.hei + 'px';
        this.lpbShow = true;
      }, 0)

    },
    //获取经纪人信息
    async getZJRDataFn(callback) {
      if (this.isMiddleman) {
        await this.$loading.show();
        await this.$http.post('/v2/business/getInfoByToken', { tokenInfo: this.paramData.tokenInfo }, { bitload: false }).then(async res => {
          this.zjrData = res;
          if (callback) {
            callback();
          }
        })
      } else {
        if (callback) {
          callback();
        }
      }
    },
    btApply() {
      if(this.ywdy.hddy.sjywmc == '期房限制备案新建'){
        return false
      }
      if (this.ywdy.hddy.hdczqllb == '所有权抵押权' || this.ywdy.hddy.hdczqllb == '所有权' || this.ywdy.hddy.hdczqllb == '抵押权' || this.ywdy.hddy.hdczqllb == '用益权') {
        if (this.ywdy.hddy.hdczqllb == '抵押权' && this.itemsFWXX.syq === 'true') {
          return true;
        }
        if (this.fwqyxxData.ywxl.indexOf('限制') != -1) {
          return false;
        }
        if (this.fwqyxxData.ywxl.indexOf('抵押') != -1) {
          return false;
        }
        if (this.ywdy.hddy.sjywmc.indexOf('更内容') != -1) {
          if (this.fwqyxxData.ywxl.indexOf('已备案') != -1 || this.fwqyxxData.ywxl.indexOf('已认购') != -1) {
            return true;
          } else {
            return false;
          }
        }
          //20240729 后台返回为可售的时候 房屋允许出售
        if (this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
          if (this.fwqyxxData.ywxl.indexOf('可售') != -1) {
            return true;
          } 
        }
        // if (this.ywdy.hddy.sjywmc.indexOf('期房买卖') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        //   if (this.fwqyxxData.ywxl.indexOf('已备案') != -1) {
        //     return true;
        //   } else {
        //     return false;
        //   }
        // }
        // if (this.itemsFWXX.ywxl.indexOf('可售') != -1 && this.itemsFWXX.syq != 'true') {
        //   this.$message.error('房屋无权利无法申请。015HZJ');
        //   return false;
        // }
        if (this.itemsFWXX.ywxl.indexOf('可售') != -1 && this.itemsFWXX.xzq != 'true') {
          this.$message.error('房屋被限制无法申请。015HZJ');
          return false;
        }
        if (this.dqCity.indexOf('铜陵') != -1 || this.dqCity.indexOf('连云港') != -1 || this.dqCity.indexOf('宝鸡') != -1) {
          if (this.fwqyxxData.ywxl.indexOf('已备案') != -1 || this.fwqyxxData.ywxl.indexOf('已网签') != -1) {
            return true;
          }
        }
        //20240111 现房买卖添加功能 
        if (this.dqCity.indexOf('盐城') != -1&&(this.ywdy.hddy.sjywmc.indexOf('现房买卖') != -1 ||this.ywdy.hddy.sjywmc.indexOf('现房买卖抵') != -1)) {
          if(this.fwqyxxData.ywxl == '可售'){
            return true
          }else{
            return false
          }
        }
       
        //20230803 盐城已备案不可申请 李木20230802-003
        if (this.dqCity.indexOf('盐城') != -1) {
          if (this.fwqyxxData.ywxl.indexOf('已网签') != -1) {
            return true;
          }
          
        }
        if (this.fwqyxxData.ywxl.indexOf('已认购') != -1 || this.fwqyxxData.ywxl.indexOf('可售') != -1) {
          return true;
        }
      
        return false;
      } else if (this.ywdy.hddy.hdczqllb == '限制权') {
        if (this.grInfo.dwinfo.dwlb.indexOf('资规') != -1 || this.grInfo.dwinfo.dwlb.indexOf('住建') != -1 || this.grInfo.dwinfo.dwlb.indexOf('法院') != -1) {
          return true;
        } else {
          return false;
        }
      }
    },
    async clickHt(htbabm, fwqyxxData) {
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

      //已经备案，从本系统查询合同
      if (htzt != '' && htzt == 'ba') {
        console.log('合同号====', htbabm);
        let ppurl = '';
        await this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: htbabm.replace('YS', '') }).then(async res => {
          let processHtData = res;
          if (processHtData.length > 0) {
            for (let i = 0; processHtData.length > i; i++) {
              for (let j = 0; processHtData[i].wj.length > j; j++) {
                if (processHtData[i].wj[j].mc == '买卖合同') {
                  ppurl = processHtData[i].wj[j].lj;
                }
              }
            }
          }
        });
        console.log('合同号URL====', ppurl);
        this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + ppurl) });
      } else {
        let url = '/ctt/ht/editContract?canedit=false&canbasedata=true&jcqf=zj-sb2020-get-htxx&wdlb=HTMB-MMHT-QFQF-ZX&htbh=' + htbh + '&htzt=' + htzt + '&htbb=' + htbb;
        this.$bit.router.push(url);
      }
    },
    //户点击
    hClickFn(items2) {
      //这里添加查询房源业务信息
      this.historyList = [];
      this.showhistory = false;
      this.$loading.show();
      //this.$http.post('/businesslpb/getlpbfwxx',{fbm:items2.fbm},{ bitload: false })
      this.$http.all([this.$http.post('/v2/business/getTransactionInfo', { hdjdydm: items2.hdjdydm, fbm: items2.fbm }, { bitload: false }), this.$http.post('/businesslpb/getfwqyxx', { fbm: items2.fbm, hdjdydm: items2.hdjdydm, hxh: items2.hxh, ...this.queryData }, { bitload: false })]).then(async res => {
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
        await this.$loading.hide();
      });
    },
    lzjy(sendData){
			return new Promise((reslove,reject)=>{
				this.$http.post("/v2/business/validate/checkFwlzzt", sendData).then( res => {//校验房屋状态
					if(res && res.indexOf('请确认是否继续提交业务') != -1){
						this.$confirm(res, [
							{
								text: '取消',
								onPress:()=>{
									this.$loading.hide()
								}
							},
							{
								text: '确认',
								onPress: async () => {
									reslove()
								}
							}
						])
					}else{
						reslove()
					}
				})
			})
		},
    async chooseFangHao2(item) {
      this.dialogFWXX = false;
      if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
        this.checkedArr = [item];
        await this.createZXYWFn();
      } else {
        if(this.dqCity.indexOf('北海')>=0&&(item.llywmc == '商品现房转移：网签资管备案|收款新建'||item.llywmc == '商品期房转移：网签资管备案|收款新建'  )){
            let sendData = {};
            sendData.ywxh = this.ywxh;
            sendData.fwxx = [{
              fbm:item.fbm,
              fh:item.fh,
            }];
            await this.lzjy(sendData)
            this.$loading.show()
          }
        if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
          item.sfcjdyyw = '是';
        }
        let Hdjdydm = item.hdjdydm;
        let Fbm = item.fbm;
        let data = {};
        data.ywxh = this.ywxh;
        data.fwxx = [{ ...item }];

        let url = '';
        if (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1) {
          //url = "/applyzy_self";
          if (this.ywdy.hddy.llywmc.indexOf('期房') != -1) {
            if (this.$bit.isStaffFn({}, this.ywdy.hddy) === '是') {
              url = '/applyzy_staff';
            } else {
              url = '/applyzy_qf';
            }
          } else {
            url = '/applyzy_self'; //转移 自行成交
          }
        }
        if (this.ywdy.hddy.hdbgdnr.indexOf('更名') != -1) {
          url = `/applygrm?ywxh=${this.ywxh}`; //更名
        }
        if (this.ywdy.hddy.hdbgdnr.indexOf('更物') != -1) {
          url = `/applygw?ywxh=${this.ywxh}`; //更物
        }
        if (this.ywdy.hddy.hdbgdnr.indexOf('更内容') != -1) {
          //url = `/applygnr?ywxh=${this.ywxh}`;//更内容
          url = '/applyzy_qf';
        }
        url = this.toRouter || url;
        await this.$loading.show();
        this.$http.post('/v2/business/validateCanDone', data).then(res => {
          //先校验是否可点
          // this.$router.push({
          //  path: url,
          //  query:{ fbm:Fbm,hxh:item.hxh,...this.queryData}
          // });
          if (this.ywdy.hddy.llywmc.indexOf('期房') != 1) {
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
        await this.$bit.inputDataPopFn(this.ywdy.hddy, [], false).then(async inputData => {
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
          // indexModulesData = this.$bit.addJDGRFn(indexModulesData, this.ywdy.hddy);
          // indexModulesData = this.$bit.addJDQLFn(indexModulesData, this.ywdy.hddy, this.grInfo);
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
					 await this.$loading.hide();
          await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res => {
            await this.$loading.hide();
            await this.$message.success('业务创建成功!');
						if(this.$bit.isStaffFn()==='是'){
							await this.$bit.router.replace('/detail_staff', { ywbh: res, ywxh: this.ywxh });
						}else{
							await this.$bit.router.replace('/detail_qf', { ywbh: res, ywxh: this.ywxh });
						}
          });
        });
      } else {
        await this.$message.warning('请先选择房屋!');
      }
    },

    
    
    async xfmmApply(item){
			let zjrObj = null;
      //判断登录人是否是将登权利人
      if (this.isAgent) {
        zjrObj = {
          dwlb: this.grInfo.dwinfo.dwlb,
          dwqch: this.grInfo.dwinfo.dwqch,
          dwxh: this.grInfo.dwinfo.dwxh,
          grqch: this.grInfo.grqch,
          grxh: this.grInfo.grxh,
          zjhm: this.grInfo.zjhm,
          zjlb: this.grInfo.zjlb,
          zjrlb: '代理人'
        }
      }
			let yzData = {};
			yzData.ywxh = this.ywxh;
			yzData.fwxx = [
				{
					...item
				}
			];
				if(this.ywdy.hddy.sjywmc.indexOf('抵(买卖)')!=-1){
					item.sfcjdyyw = '是';
				}
				await this.$http.post('/v2/business/validateCanDone', yzData).then(async res=>{
          let searchData = {}
          if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1){
            searchData.grqch = this.grInfo.grqch;
            searchData.zjhm = this.grInfo.zjhm;
            searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
          }else{
            searchData.grqch = this.grInfo.dwinfo.dwqch;
            searchData.zjhm = this.grInfo.dwinfo.zjhm;
            searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
          }
          let dqdwlb = this.grInfo.dqdwlb;
          let url = '/businesslpb/getHouseDetail'
				  let data = {  ywxh: this.ywxh, ...item,...searchData,  ...{ dqdwlb: dqdwlb, llywmc: this.ywdy.hddy.llywmc, sjywmc: this.ywdy.hddy.sjywmc } }
          this.$loading.show()
          this.$http.post(url, data, { bitload: false }).then(async res=>{
            let modulesData = res
            let jdqlsyqArr = [];
            let jdgrArr = [];
            if (modulesData.jd_gr && modulesData.jd_gr.length > 0) {
              modulesData.jd_gr.forEach(gr => {
                if (gr.qllb == this.ywdy.hddy.hdczqllb && (gr.grlb == '受让方' || gr.js == '受让方')) {
                  jdgrArr.push(gr)
                }
              })
            }
            if (modulesData.jd_ql && modulesData.jd_ql.syq && modulesData.jd_ql.syq.length > 0) {
              modulesData.jd_ql.syq.forEach(syq => {
                syq.fbm = modulesData.yd_f.zhlist[0].hlist[0].fbm;
                syq.hdjdydm = modulesData.yd_f.zhlist[0].hlist[0].hdjdydm;
                syq.zl = modulesData.yd_f.zhlist[0].hlist[0].zl;
                jdqlsyqArr.push(syq);
              })
              
            }
            let indexModulesData = await this.$bit.modulesDataFn(res)
            indexModulesData.jd_ql.syq = jdqlsyqArr;
            indexModulesData.jd_gr = jdgrArr;
            indexModulesData.ywxh = this.ywxh;
            if (this.$route.query.ywxlxh) {
              indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
              indexModulesData.hd.ywxlxhAbled = false;
            } else {
              indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            }
            if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
              indexModulesData.sfcjdyyw = '是';
            }
             //交房即发证
             if (+this.jfjfz) {
                indexModulesData.hd.jfjfz = '是';
              }
            //获取联系信息
            await this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
                  indexModulesData = resModulesData;
                  //添加当前人为代理人...
                  if (this.zjrData && this.$bit.isJDFn(indexModulesData, this.ywdy.hddy) != '是') {
                    indexModulesData.zjr.push(zjrObj);
                  }
                  //添加代理人
                  if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
                    indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
                  }
                  //初始化快递信息
                  indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                  //获取房屋信息之后先保存一次,即先生成业务编号
                  //await this.$loading.hide();
                  console.log('初次保存的数据:', indexModulesData)
                
                  await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                    await this.$loading.hide();
                    await this.$message.success('业务生成成功!');
                    if (this.$bit.isStaffFn({}, this.ywdy.hddy) === '是') {
                      await this.$bit.router.push('/detail_staff', { ywbh: res1, ywxh: this.ywxh });
                    } else {
                      await this.$bit.router.push('/detail_xf', { ywbh: res1, ywxh: this.ywxh });
                    }
                  })
                  		  
                });
          })
				})	
			
		},
  }
};
</script>
<style lang="scss"  scoped>
.page-loupanbiao {
  padding: 0 16px;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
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
.lpb-div {
  width: 100%;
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
</style>
 