<template>
  <div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
    <v-tabs v-model="tab" class="bit-tabs" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active :centered="false" :vertical="$bit.deviceType == 'PC' ? true : false" :grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined">
      <!-- 业务 -->
      <template>
        <v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
          <span>业务</span>
          <span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
        </v-tab>
        <v-tab-item value="tab_hd_1" key="index_hd_1">
          <div class="modules-div">
            <v-form lazy-validation>
              <div class="modules-content">
                <v-card outlined>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="业务名称" v-model="ywData.hd.llywmc"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" @click='enterJIndu' cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="业务编号" v-model="ywData.ywbh"></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </v-form>
          </div>
        </v-tab-item>
      </template>

      <!-- 单位和个人 -->
      <template>
        <v-tab href="#tab_gr_1" key="tab_gr_1" title="单位/个人">
          <span>单位/个人</span>
          <span class="bit-hidden">{{ initTabFn(`tab_gr_1`) }}</span>
        </v-tab>
        <v-tab-item value="tab_gr_1" key="tab_gr_1">
          <div class="modules-div">
            <v-form ref="form_hd_1" lazy-validation>
              <!-- 开发企业 -->
              <template v-for="(gr, index) in ywData.jd_gr">
                <div v-if="gr.js === '开发企业'" :key="'index1_'+index">
                  <div class="bit-title">
                    <bit-title title="开发企业"></bit-title>
                  </div>
                  <div class="modules-content">
                    <v-card outlined>
                      <v-card-text class="pa-1 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="开发企业名称" v-model="gr.dwqch" disabled></bit-input>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>
                  <template v-for="(dl, index1) in gr.grxx">
                    <div class="modules-content mt-2" v-if="dl.grlb=='代理人'" :key="'index1_'+index1">
                      <v-card outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input auto-grow label="代理人全称" v-model="dl.grqch" disabled></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input auto-grow label="代理人电话" v-model="dl.lxdh" disabled></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </div>
                  </template>
                </div>
                <!-- 监管银行 -->
                <div v-if="gr.js === '监管银行'" :key="'index2_'+index">
                  <div class="bit-title">
                    <bit-title title="监管银行"></bit-title>
                  </div>
                  <div class="modules-content">
                    <v-card outlined>
                      <v-card-text class="pa-1 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="监管银行名称" v-model="gr.dwqch" disabled></bit-input>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>
                  <template v-for="(dl, index2) in gr.grxx">
                    <div class="modules-content mt-2" v-if="dl.grlb=='代理人'" :key="'index2_'+index2">
                      <v-card outlined>
                        <v-card-text class="pa-1 pb-3 pt-1">
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input auto-grow label="代理人全称" v-model="dl.grqch" disabled></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input auto-grow label="代理人电话" v-model="dl.lxdh" disabled></bit-input>
                            </v-col>
                          </v-row>
                        </v-card-text>
                      </v-card>
                    </div>
                  </template>
                </div>
                <!-- 监理企业 -->
                <div v-if="gr.js === '监理企业'" :key="'index3_'+index">
                  <div class="bit-title">
                    <bit-title title="监理企业"></bit-title>
                  </div>
                  <div class="modules-content">
                    <v-card outlined>
                      <v-card-text class="pa-1 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="监理企业全称" v-model="gr.dwqch" disabled></bit-input>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>
                </div>
                <!-- 施工企业 -->
                <div v-if="gr.js === '施工企业'" :key="'index4_'+index">
                  <div class="bit-title">
                    <bit-title title="施工企业"></bit-title>
                  </div>
                  <div class="modules-content">
                    <v-card outlined>
                      <v-card-text class="pa-1 pb-3 pt-1">
                        <v-row class="pa-0 ma-0">
                          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                            <bit-input auto-grow label="施工企业全称" v-model="gr.dwqch" disabled></bit-input>
                          </v-col>
                        </v-row>
                      </v-card-text>
                    </v-card>
                  </div>
                </div>
              </template>
              <!-- 收款企业 -->
              <div>
                <div class="bit-title">
                  <bit-title title="收款企业"></bit-title>
                </div>
                <div class="modules-content">
                  <v-card outlined>
                    <v-card-text class="pa-1 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-select :disabled="!canEditFn()" label="收款企业全称" :items="fundDirectory" itemText="dwqch" itemValue="zjhm" returnItem noDefault @change='selectchangeFund($event)' :rules="formRules.NOEmpty" v-model='skdw.zjhm'></bit-select>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </div>
            </v-form>
          </div>
        </v-tab-item>
      </template>
      <!-- 项目 -->
   
      <!-- 附件 -->
      <template>
        <v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
          <span>附件</span>
          <span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
        </v-tab>
        <v-tab-item value="tab_fj_1" key="tab_fj_1">

          <div class="modules-div">
            <up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动' && ywData.hd.hdwzh == '首活动'"></up-load>
          </div>
        </v-tab-item>
      </template>
    </v-tabs>

    <!-- 按钮 -->
    <btn ref="btn" :btnType="btnType"></btn>

  </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';

import upLoad from '@/components/uploads/zjdata';
import { http_no_response } from '@/common/http';

export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { btn, upLoad },
  data() {
    return {
      nameExit,
      formRules,
      isLoad: true,
      tabArr: [],
      tab: '',
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      btnType: {},
      ywxh: '',
      hddy: {},
      ywbh: '',
      ywData: {
        hd: {},
        jd_gr: [],
        yd_f: {}
      },
      htyl: [],
      showXiangMu: true,
      showDong: [],

      LouPanBiaoHu: [
        { zd: 'fh', text: '户号' },
        { zd: 'zl', text: '户座落' },
        { zd: 'jgzjzzh', text: '户监管资金账号' },
        { zd: 'sqsrjy', text: '户上期支出结余（万元）', dw: '万元' },
        { zd: 'bqsrfs', text: '户本期支出（万元）', dw: '万元' },
        { zd: 'bqzcjy', text: '户本期支出结余（万元）', dw: '万元' }
      ],

      isSubmit: false,

      peopleInfo: {
        kaifaqiye: {
          mc: '',
          dlr: '',
          dh: ''
        },
        yinhang: {
          mc: '',
          dlr: '',
          dh: ''
        },
        jianliqiyemc: '',
        shigongqiyemingc: ''
      },
      //资料上传列表数组
      zjlbData: [],
      //重点资金监管数组
      zdzj: [],
      //非重点资金监管数组
      fzzj: [],

      //付款节点数组
      fkjdArr: [],

      //付款用途数组
      fkytArr: [],

      //开户行数组
      yinhangarr: [],

      //判断对应幢里面选择的付款用途
      stateArr: [],

      //付款数组
      fukuanArr: [],

      //幢数组
      zhuang: null,


      testA: '请先选择付款用途',
      confirmDataResItems: [],
      confirmData: {},
      type: null,

      //付款资金类别数组
      zjlbARR: [{
        dickey: "重点",
        id: '重点'
      }, {
        dickey: "非重点",
        id: '非重点'
      }],

      showzhuang: '',
      sfty_JGYH: '',

      jianguanzi: [],
      skdw: {},
      fundDirectory: []

    };
  },
  async mounted() {
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh;
      if (this.$route.query.type) {
        this.type = this.$route.query.type;
      }
      await this.init();
    } else {
      await this.$confirm('参数错误!', [
        {
          text: '知道了'
        }
      ]);
    }
  },
  watch: {},
  methods: {
    enterJIndu() {
      this.$router.push(`/process?ywxh=${this.$route.query.ywxh}&ywbh=${this.$route.query.ywbh}`)
    },
    //初始化tab
    initTabFn(refTab) {
      if (this.tabArr.indexOf(refTab) == -1) {
        this.tabArr.push(refTab);
      }
      return '';
    },
    //改变幢的方法
    selectchangezhuang(v) {
      this.ywData.yd_f.zhlist.forEach(item => {
        if (item.lh != v) {
          this.$nextTick(() => {
            item.zdBqzcfs = 0
            item.zdBqzcjy = parseFloat(item.zdSqzcjy) - 0
            item.fzdBqzcfs = 0
            item.fzdBqzcjy = parseFloat(item.fzdSqzcjy) - 0
          })
        }
      })
    },
    async getFundDirectory() {
      this.$http.get("/v2/business/query/fundSupervision/directory").then(async res => {
        const listData = res.data ? res.data.filter(item => {
          return item.businessStatus[0].ywmcxh == 802040 && item.businessStatus[0].zt == 1
        }) : []
        this.fundDirectory = listData
      })
    },
    selectchangeFund(e) {
      console.log(e)
      this.fundDirectory.forEach(item => {
        if (item.zjhm == e) {
          this.skdw = {
            khh: item.khyh,
            yhzh: item.yhzh,
            dwqch: item.dwqch,
            zjhm: item.zjhm
          }
        }
      })
    },
    selectchange(v, index) {
      this.$nextTick(() => {
        if (v == '非重点') {
          this.ywData.yd_f.zhlist[index].zdBqzcfs = 0
          this.ywData.yd_f.zhlist[index].zdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].zdSqzcjy) - 0
          this.$forceUpdate();
        } else {
          this.ywData.yd_f.zhlist[index].fzdBqzcfs = 0
          this.ywData.yd_f.zhlist[index].fzdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].fzdSqzcjy) - 0
          this.$forceUpdate();
        }
      })
    },
    //初始化
    async init() {
      await this.$loading.show();
      this.hiddenLoadFn(true);
      this.fkjdArr = JSON.parse(localStorage.getItem('tempSelectList')).fkjd;
      this.fkytArr = JSON.parse(localStorage.getItem('tempSelectList')).fkyt;
      await this.getFundDirectory()
      //获取银行信息
      this.yinhang = await this.initYinhang();
      //获取付款相关信息
      await this.getDetailDataFn().then(async res1 => {
        //获取ywdy信息
        await this.getYwdyFn().then(async res2 => {
          await this.getRightHolderConfirmData().then(async res3 => {
            //获取业务输出信息
            await this.gethtpageFn(async () => {
              //获取资料上传列表
              await this.getZjlbFn().then(async res4 => {
                this.btnTypeFn();

              });
            });
          });
        })
      });

    },
    //根据ywbh获取输出信息
    async gethtpageFn(callback) {
      this.$loading.show();
      this.htyl = [];
      let dqwqlb = this.ywdy.hddy.hdczqllb;
      await this.$api.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb }).then(async res => {
        if (res.htyl) {
          this.htyl = res.htyl ? res.htyl : [];
        }
        if (callback) {
          callback();
        }
        this.$loading.hide();
      }).catch(async err => {
        await this.$loading.hide();
      })
    },
    //监听付款重点付款金额是否超过上限制 如果付款用途无重点将值改成0
    watchMoneyInput(v, index) {
      console.log(this.zhuang)
      //console.log(this.zhuang[index])
      if (this.ywData.yd_f.zhlist[index].zdSqzcjy < v) {
        this.$message.error('本次申请支付金额超出可支付金额上限')
      }
      this.$nextTick(() => {
        this.ywData.yd_f.zhlist[index].zdBqzcjy = (parseFloat(this.ywData.yd_f.zhlist[index].zdSqzcjy) * 10000000 - parseFloat(this.ywData.yd_f.zhlist[index].zdBqzcfs) * 10000000) / 10000000;
        if (isNaN(this.ywData.yd_f.zhlist[index].zdBqzcjy)) {
          this.ywData.yd_f.zhlist[index].zdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].zdSqzcjy) - 0;
        }
      });
    },

    //监听非重点付款金额是否超过上线 如果付款用途无非重点将值改成0
    watchfeiMoneyInput(v, index) {
      if (this.ywData.yd_f.zhlist[index].fzdSqzcjy < v) {
        this.$message.error('本次申请支付金额超出可支付金额上限')
      }
      this.$nextTick(() => {
        this.ywData.yd_f.zhlist[index].fzdBqzcjy = (parseFloat(this.ywData.yd_f.zhlist[index].fzdSqzcjy) * 10000000 - parseFloat(this.ywData.yd_f.zhlist[index].fzdBqzcfs) * 10000000) / 10000000;
        if (isNaN(this.ywData.yd_f.zhlist[index].fzdBqzcjy)) {
          this.ywData.yd_f.zhlist[index].fzdBqzcjy = parseFloat(this.ywData.yd_f.zhlist[index].fzdSqzcjy) - 0;
        }
      });
    },

    //获取开户行列表
    initYinhang() {
      return this.$http.post('/v2/business/query/queryDwListInfoByDwlb', { dwlb: '银行' });
    },

    //根据ywxh获取ywdy
    getYwdyFn() {
      this.$loading.show();
      return new Promise((reslove, reject) => {
        this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
          this.ywdy = res;
          if (this.ywdy.ywxl.length == 0) {
            this.ywdy.ywxl.push(this.ywdy.hddy);
          }
          this.$loading.hide();
          reslove();
        });
      });
    },
    //是否可编辑
    canEditFn() {
      if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
        if (this.confirmData.isFQR === '是' && this.confirmData.sfty_JGYH != '同意') {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    //开发企业放到第一位
    qypx() {
      let qy = {}
      this.ywData.jd_gr.forEach((item, index) => {
        if (item.dwlb == '开发企业') {
          qy = item
          this.ywData.jd_gr.splice(index, 1)
          return
        }
      })
      this.ywData.jd_gr.unshift(qy)
    },
    //获取业务详情
    getDetailDataFn(callback) {
      return new Promise((reslove, rej) => {
        this.$http
          .get('/v2/business/queryDetailData?ywbh=' + this.ywbh)
          .then(res => {
            this.ywData = res;
            this.qypx()
            this.ywxh = res.ywxh;
            //将项目/个人信息取出来进行展示 防止因为缺失信息导致页面不显示或报错
            try {
              this.jianguanzi = []
              this.skdw = {}
              //根据支出发生的金额来判断是否为重点资金 或非重点资金
              let ismoney = '幢上付款金额全未空'
              this.ywData.yd_f.zhlist.forEach((item, index) => {
                this.jianguanzi.push({ zijin: item.jgzjzje / 10000 })
                //item.jgzjzje = item.jgzjzje/10000
                if (item.skdw && item.skdw.length > 1) {
                  this.skdw = item.skdw[0]
                } else {
                  item.skdw = [{
                    khh: null,
                    yhzh: '',
                    dwqch: '',
										zjhm:''
                  }]
                  this.skdw = {
                    khh: null,
                    yhzh: '',
                    dwqch: '',
										zjhm:''
                  }
                }
                if (item.zdBqzcfs != null & item.zdBqzcfs != 0) {
                  item.fkyt = item.zdFkyt
                  item.zjlb = '重点'
                  this.showzhuang = item.lh
                  ismoney = '幢上产生付款金额'
                }
                if (item.fzdBqzcfs != null & item.fzdBqzcfs != 0) {
                  item.fkyt = item.fzdFkyt
                  item.zjlb = '非重点'
                  this.showzhuang = item.lh
                  ismoney = '幢上产生付款金额'
                }
              })
              if (ismoney == '幢上付款金额全未空') {
                this.showzhuang = this.ywData.yd_f.zhlist[0].lh
              }
              reslove();
            } catch (e) {
              this.$confirm('数据获取格式失败', [{ text: '知道了' }])
              console.log(e)
            }


          })
          .catch(() => {
            rej();
          });
      });
    },
    //获取同意状态  添加银行代理人
    async getRightHolderConfirmData() {
      return new Promise((resolve, reject) => {
        if (this.ywbh) {
          this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
            this.confirmDataResItems = res.items ? res.items : [];
            if (this.ywData.jd_gr && this.ywData.jd_gr.length > 0) {
              this.ywData.jd_gr.forEach(val => {
                if (this.grInfo.dwinfo.dwlb == '开发企业') {
                  this.confirmData.isFQR = '是';
                }
                if (val.js === '监管银行') {
                  //判断代理人是否同意
                  if (val.grxx && val.grxx.length > 0 && this.confirmDataResItems.length > 0) {
                    val.grxx.forEach(item => {
                      this.confirmDataResItems.forEach(gr => {
                        if (gr.grqch == item.grqch) {
                          if (gr.qlrsfty == '同意') {
                            console.log('aaa')
                            this.sfty_JGYH = '同意'
                          }
                        }
                      })
                    })
                  }

                }
              });
            }
            resolve();
          }).catch(async err => {
            await this.$loading.hide();
            reject();
          });
        } else {
          this.$confirm('缺少业务编号', [
            {
              text: '知道了'
            }
          ]);
          reject();
        }
      })
    },
    ywPdfPushTrigger() {
      let pdfUrl = `${window.baseConfig.baseUrl}/export/file/download?isup=1&wjxh=6400&id=52111&ywbh=${this.ywbh}&mustupload=true`
      http_no_response.post(pdfUrl)
    },
    //视图幢转换成为逻辑幢
    zhuanginfo(callback) {
      if (this.$refs.form_hd_1.validate()) {
        this.ywData.yd_f.zhlist.forEach(item => {
          item.skdw = [this.skdw]
        })
        this.$api.saveData(this.ywData).then(async res => {
          this.ywbh = res;
          this.$message.success('保存成功');
          await this.getDetailDataFn().then(async () => {
            if (callback) {
              callback()
            }
          });
        })
      } else {
        this.tab = 'tab_xm_1';
        this.$message.error('必填信息未填写完整，或格式错误');
      }

    },

    //保存银行代理人进七大段
    zhuanginfotwo(callback) {
      this.ywData.yd_f.zhlist.forEach(item => {
        //item.jgzjzje = item.jgzjzje*10000
        if (item.zdBqzcfs != null && item.zdBqzcfs != '' && item.zdBqzcfs != 0) {
          item.zdFkyt = item.fkyt
        }
        if (item.fzdBqzcfs != null & item.fzdBqzcfs != '' && item.fzdBqzcfs != 0) {
          item.fzdFkyt = item.fkyt
        }
      })
      this.$http.post('/v2/business/saveFkData', this.ywData).then(async res => {
        this.ywbh = res;
        if (callback) {
          callback()
        }
      });
    },
    //获取资料上传列表
    getZjlbFn() {
      this.$loading.show();
      return new Promise((resolve, reject) => {
        this.zjlbData = [];
        this.$api
          .getZjList({ ywbh: `${this.ywbh}` })
          .then(async res => {
            this.zjlbData = res.total;
            this.$loading.hide();
            resolve();
          })
          .catch(async err => { });
      });
    },

    //按钮判断
    btnTypeFn() {
      console.log('确认:', this.confirmData);
      if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
        // if (this.confirmData.isJGYH === '是'&&this.sfty_JGYH!='同意') {
        // 	this.btnType = {
        // 		tip: '请确认以上信息,如实无误!',
        // 		backFn:'否',
        // 		btns: [
        // 			{
        // 				str: '不同意',
        // 				color: 'error',
        // 				fn: async () => {
        // 					await this.$bit.router.back();
        // 				}
        // 			},
        // 			{
        // 				str: `同意`,
        // 				color: 'primary',
        // 				fn: async () => {
        // 					console.log(this.ywData);
        // 					await this.$loading.show();
        // 						this.$api.ywConfirm({
        // 								ywbh: this.ywbh,
        // 								sfty: '同意',
        // 								sfyd: '将登',
        // 								qllb: '准所有权',
        // 								grlb: ''
        // 							}).then(async res1 => {
        // 								await this.$loading.hide();
        // 							    await this.$confirm('意见提交成功',[
        // 								   { 
        // 									text: '知道了',
        // 										onPress: async () => {
        // 											await this.$bit.router.replace('/list_history');
        // 										}
        // 								   }
        // 							   ])
        // 							});
        // 				}
        // 			}
        // 		]
        // 	};
        // }
        if (this.confirmData.isFQR === '是') {
          //if ( this.sfty_JGYH != '同意') {
          this.btnType = {
            backFn: '否',
            tip: '请确认以上信息,如实无误!',
            btns: [
              {
                str: `保存`,
                color: '#FF9652',
                fn: async () => {
                  //保存方法
                  this.zhuanginfo()
                }
              },
              {
                str: `提交管理部门`,
                color: '#FF9652',
                fn: async () => {
                  // try{
                  // 	await this.$http.post('/v2/business/validateCanDone',{ywxh: 18625,ywbh:this.ywbh})
                  // }catch(e){
                  // 	return false
                  // }
                  this.zhuanginfo(() => {
                    this.$loading.show()
                    if (window.baseConfig.versionType.indexOf('盐城') != -1) {
                      this.ywPdfPushTrigger();
                    }
                    this.$api.submitData({ ywxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(res => {
                      this.$message.success('提交成功');
                      this.$loading.hide()
                      this.$router.push('/index');
                    }).catch(err => {
                      this.$loading.hide()
                    });
                  })

                }
              }
              // {
              // 	str: `分享二维码给监管银行`,
              // 	color: '#FF9652',
              // 	fn: async () => {
              // 		this.zhuanginfo(async ()=>{
              //             await this.$loading.hide();
              // 		    try{
              // 			    await this.$http.post('/v2/business/validateCanDone',{ywxh: 18625,ywbh:this.ywbh})
              // 			}catch(e){
              // 				return false
              // 			}
              // 			this.$bit.shareCodeFn(
              // 				{
              // 					config1: '业务名称:',
              // 					config2: this.ywData.hd.sjywmc,
              // 					config11: '业务编号:',
              // 					config22: this.ywbh,
              // 					config3: `请监管银行使用APP应用扫描此二维码`
              // 				},
              // 				'/zjjg_pay',
              // 				`ywbh=${this.ywbh}&ywxh=${this.ywxh}&type=validatecode_jgyh`
              // 			);
              // 		})
              // 	}
              // },
            ]
          };
          // }
          //  else if ( this.sfty_JGYH == '同意') {
          // 	this.btnType = {
          // 		backFn:'否',
          // 		tip: '请确认以上信息,如实无误!',
          // 		btns: [
          // 			{
          // 				str: `提交管理部门`,
          // 				color: '#FF9652',
          // 				fn: async () => {
          // 				this.$loading.show()
          // 				this.$api
          // 					.submitData({
          // 						ywxh:this.ywxh,
          // 						ywbh: this.ywbh,
          // 						yijian: '同意'
          // 					})
          // 					.then(res => {
          // 						this.$message.success('提交付款成功');
          // 						this.$loading.hide()
          // 						this.$router.push('/index');
          // 					})
          // 					.catch(err => {});
          // 			}
          // 			}
          // 		]
          // 	};
          // }
        }
      }
      //动态设置高度
      this.isLoad = false;
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
        this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
        this.loadOnceFn();
      }, 0);
      this.$loading.hide();
    },
    //初始化将tab标签展示一遍防止元素未渲染
    async loadOnceFn() {
      if (this.tabArr.length > 0) {
        let count = 1;
        this.hiddenLoadFn(true);
        let timer = setInterval(async () => {
          await this.$loading.show();
          count++;
          this.tab = `${this.tabArr[count - 1]}`;
          if (count == this.tabArr.length) {
            this.tab = `${this.tabArr[0]}`;
          }
          if (count > this.tabArr.length + 2) {
            clearInterval(timer);
            this.hiddenLoadFn(false);
            await this.$loading.hide();
          }
          this.$nextTick(() => { });
        }, 150);
      } else {
        this.hiddenLoadFn(false);
      }
    }
  }
};
</script>
<style lang="scss" scoped>
@media screen and (min-width: 1264px) {
  .hanzhong {
    width: calc(100% - 256px) !important;
    position: fixed !important;
    top: 0px !important;
  }
}
.page-zjjg {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
}
.modules-content {
  width: 100%;
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
  margin-right: 4px;
}
.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -12px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
.select-title {
  height: 44px;
  width: 100%;
  padding-left: 13px;
  box-sizing: border-box;
  position: relative;
  .select-text {
    font-size: 17px;
    letter-spacing: 1px;
    line-height: 44px;
    text-align: left;
  }
  .select-icon {
    width: 6px;
    height: 13px;
    background-color: #ffb25a;
    position: absolute;
    top: 50%;
    left: 0px;
    transform: translate(0, -50%);
  }
}
::v-deep .v-list-item__action {
  display: none !important;
}
::v-deep .v-menu__content--fixed {
  height: 150px !important;
}
</style>
