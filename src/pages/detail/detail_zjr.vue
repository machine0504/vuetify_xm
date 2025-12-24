<template>
  <div class="page-detail" ref="pageDetail" v-if="!isLoad">
    <!-- 滚动提示 -->
    <!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
    <v-tabs ref="bitTabs" v-model="tab" class="bit-tabs" dark center-active :centered="false" :grow="false" :prev-icon="undefined" :next-icon="undefined" v-if="!qianZiScan">
      <!-- 2020-12-22 最新排序 -->
      <!-- 业务 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'hd'">
            <v-tab :href="`#tab_hd_${index}`" :key="'index_hd' + index">
              <span>{{configName.group_hd_name}}</span>
              <span class="bit-hidden">{{initTabFn(`tab_hd_${index}`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_hd_${index}`" :key="'index_hd' + index">
              <hd2 notitle :ref="`tab_hd_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></hd2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登房 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'yd_f'">
            <v-tab :href="`#tab_yd_f_${index}`" :key="'index_yd_f' + index">
              <span>{{configName.group_yd_f_name}}</span>
              <span class="bit-hidden">{{initTabFn(`tab_yd_f_${index}`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_f_${index}`" :key="'index_yd_f' + index">
              <ydF2 notitle :ref="`tab_yd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydF2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登房 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_f'">
            <v-tab :href="`#tab_jd_f_${index}`" :key="'index_jd_f' + index">
              <span>{{configName.group_jd_f_name}}</span>
              <span class="bit-hidden">{{initTabFn(`tab_jd_f_${index}`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_f_${index}`" :key="'index_jd_f' + index">
              <jdF2 notitle :ref="`tab_jd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdF2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登权利 -->
      <!-- 首次抵押时，不显示此分组；二次抵押时，显示分组名称为：老抵押权。存量房抵押登记申请表v20201128-1 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'yd_ql'&&(ywdy.hddy.hdczqllb!='抵押权'||(ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'))">
            <v-tab :href="`#tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
              <span v-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'">老抵押权</span>
              <span v-else>{{configName.group_yd_ql_name}}</span>
              <span class="bit-hidden">{{initTabFn(`tab_yd_ql_${index}`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
              <ydQl2 notitle :ref="`tab_yd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydQl2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登人 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'yd_gr'">
            <v-tab :href="`#tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
              <span>{{configName.group_yd_gr_name}}</span>
              <span class="bit-hidden">{{initTabFn(`tab_yd_gr_${index}`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
              <ydGr2 notitle :ref="`tab_yd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></ydGr2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登人 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_gr'&&modulesData.jd_gr.length>0">
            <v-tab :href="`#tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
              <span>{{configName.group_jd_gr_name}}</span>
              <span class="bit-hidden">{{initTabFn(`tab_jd_gr_${index}`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
              <jdGr2 notitle :ref="`tab_jd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdGr2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登权利 -->
      <!-- 首次抵押时，显示分组名称为：抵押权；二次抵押时，显示分组名称为：新抵押权。 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_ql'&&((ywdy.hddy.hdczqllb=='所有权'&&modulesData.jd_ql.syq.length>0)||(ywdy.hddy.hdczqllb=='抵押权'&&modulesData.jd_ql.dyq.length>0)||(ywdy.hddy.hdczqllb=='用益权'&&modulesData.jd_ql.yyq.length>0)||(ywdy.hddy.hdczqllb=='限制权'&&modulesData.jd_ql.xzq.length>0))">
            <v-tab :href="`#tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
              <span v-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '是'">抵押权</span>
              <span v-else-if="ywdy.hddy.hdczqllb=='抵押权'&&$bit.isSCDYFn(modulesData) == '否'">新抵押权</span>
              <span v-else>{{configName.group_jd_ql_name}}</span>
              <span class="bit-hidden">{{initTabFn(`tab_jd_ql_${index}`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
              <jdQl2 notitle :ref="`tab_jd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></jdQl2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 合同维护 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template>
          <template v-for="(ht, index) in htwh">
            <template v-if="(giveupzjtg)||(ht.mc!='自愿放弃资管确认书')">
              <v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
                <span>{{ht.mc}}</span>
                <span class="bit-hidden">{{initTabFn(`tab_htwh_${index}`)}}</span>
              </v-tab>
              <v-tab-item :value="`tab_htwh_${index}`" :key="'index_htwh' + index">
                <template v-if="ht.lj.indexOf('editContractCol') != -1">
                  <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htcol>
                </template>
                <template v-else-if="ht.lj.indexOf('editContract') != -1">
                  <htwh :isComponent="true" :urlStr="ht.lj" :ref="`tab_htwh_${index}`"></htwh>
                </template>
                <template v-else>
                  <htyl :isComponent="true" :urlStr="ht.lj"></htyl>
                </template>
              </v-tab-item>
            </template>
          </template>
        </template>
      </template>

      <!-- 合同预览 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template>
          <template v-for="(ht, index) in htyl">
            <template v-if="(giveupzjtg)||(ht.mc!='自愿放弃资管确认书')">
              <v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
                <span>{{ht.mc}}</span>
                <span class="bit-hidden">{{initTabFn(`tab_htyl_${index}`)}}</span>
              </v-tab>
              <v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
                <template v-if="ht.lj.indexOf('editContractCol') != -1">
                  <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
                </template>
                <template v-else-if="ht.lj.indexOf('editContract') != -1">
                  <htwh :isComponent="true" :urlStr="ht.lj"></htwh>
                </template>
                <template v-else>
                  <htyl :isComponent="true" :urlStr="ht.lj"></htyl>
                </template>
              </v-tab-item>
            </template>
          </template>
        </template>
      </template>

      <!-- 资金托管 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="$bitconfig.showZJJG(ywdy.hddy,modulesData)">
          <template>
            <v-tab :href="`#tab_zjjg_0`" :key="'index_zjjg0'">
              <span>资金托管</span>
              <span class="bit-hidden">{{initTabFn(`tab_zjjg_0`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_zjjg_0`" :key="'index_zjjg0'">
              <zjjg @giveup="giveupclick" notitle :ref="`tab_zjjg_0`" title="资金监管" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :htwh="htwh" :htyl="htyl" :confirm="confirmData" :configName="configName"></zjjg>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 水电气 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="$bitconfig.showGH(ywdy.hddy)">
          <template>
            <v-tab :href="`#tab_gh_0`">
              <span>联动过户</span>
              <span class="bit-hidden">{{initTabFn(`tab_gh_0`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_gh_0`">
              <gh notitle :ref="`tab_gh_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></gh>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 上传资料 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="zjlbData.length>0">
          <template>
            <v-tab :href="`#tab_zjlb_0`">
              <span>上传资料</span>
              <span class="bit-hidden">{{initTabFn(`tab_zjlb_0`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_zjlb_0`">
              <up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :data="modulesData" :uploadAble="ywdy.hddy.hdwzh == '首活动'" :confirm="confirmData"></up-load>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- ems -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="$bitconfig.showEMS(ywdy.hddy,confirmData)&&modulesData.kdxx.length>0">
          <template>
            <v-tab :href="`#tab_ems_0`">
              <span>EMS</span>
              <span class="bit-hidden">{{initTabFn(`tab_ems_0`)}}</span>
            </v-tab>
            <v-tab-item :value="`tab_ems_0`">
              <ems notitle :ref="`tab_ems_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData" :configName="configName"></ems>
            </v-tab-item>
          </template>
        </template>
      </template>

    </v-tabs>

    <!-- 按钮 -->
    <scan :ywbh="$route.query.ywbh" :ywxh="$route.query.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
    <btn ref="btn" :btnType="btnType"></btn>

  </div>
</template>
<script>
import hd2 from '@/components/modules/hd2.vue';
import jdGr2 from '@/components/modules/jd-gr2.vue';
import jdQl2 from '@/components/modules/jd-ql2.vue';
import jdF2 from '@/components/modules/jd-f2.vue';
import ydF2 from '@/components/modules/yd-f2.vue';
import ydGr2 from '@/components/modules/yd-gr2.vue';
import ydQl2 from '@/components/modules/yd-ql2.vue';
import btn from '@/components/modules/btn';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
import upLoad from '@/components/uploads/zjdata';
import ems from '@/components/modules/ems2.vue';
import gh from '@/components/modules/gh2.vue';
import zjjg from '@/components/modules/zjjg.vue';
import scan from '@/components/modules/scan.vue';

import { updateContractContentTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import notice from '@/components/notice/notice.vue';
export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { hd2, jdGr2, jdQl2, jdF2, ydF2, ydGr2, ydQl2, btn, htcol, htwh, htyl, upLoad, ems, gh, zjjg, scan },
  data() {
    return {
      tabArr: [],
      tab: '',
      updateContractContentTb,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      isChongQing: window.baseConfig.versionType.indexOf('重庆') != -1,
      versionType: window.baseConfig.versionType,
      isLoad: true,
      pageConfig: null,
      configName: {},
      ywbh: '',
      ywxh: '',
      ywdy: null,
      confirmData: {},
      modulesData: {},
      zjlbData: [],
      htwh: [],
      htyl: [],
      isFQR: '',
      btnType: {},
      //新增
      qianZiScan: false,
      grType: null,
      signType: null,
      //自愿放弃资金托管确认书
      giveupzjtg: false,

      isHouseInfo: false,
      sfzx: true,

      //北海附件需要保存一个原始值
      fileInfo: [],
      sfdyr:'',

      ddsfbj:false,

    };
  },
  async activated() {
    let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
    this.grInfo = grInfo;
    this.qianZiScan = false
    if (this.$route.query.ywbh && this.$route.query.ywxh) {
      this.ywxh = this.$route.query.ywxh;
      this.ywbh = this.$route.query.ywbh;
      this.init();
    } else {
      await this.$confirm('参数错误!', [
        {
          text: '知道了'
        }
      ]);
    }
  },
  async beforeRouteLeave(to, from, next) {
    this.hiddenLoadFn(false);
    next();
  },
  watch: {
    'modulesData.hd.ywxlxh'(nVal, oVal) {
      console.log(nVal, oVal)
      this.ywxlChangeFn(nVal);
    },
    'modulesData.zjjg': {
      deep: true,
      handler(nVal, oVal) {
        if (this.modulesData.zjjg && this.modulesData.zjjg.jgxx && this.modulesData.zjjg.jgxx.cjjg) {
          if (this.versionType.indexOf('北海') >= 0) {
            let zr = true
            let zc = true
            this.zjlbData.forEach(item => {
              if (item.wjmc == '转出方银行卡') {
                zc = false
              }
              if (item.wjmc == '转入方银行卡') {
                zr = false
              }
            })
            this.fileInfo.forEach(item => {
              if (item.wjmc == '转出方银行卡' && zc == true) {
                this.zjlbData.unshift(item)
              }
              if (item.wjmc == '转入方银行卡' && zr == true) {
                this.zjlbData.unshift(item)
              }
            })
          }
        } else {
          if (this.versionType.indexOf('北海') >= 0) {
            this.zjlbData = this.zjlbData.filter(item => {
              return item.wjmc != '转出方银行卡' && item.wjmc != '转入方银行卡'
            })
          }
        }

      }
    },
  },
  methods: {
    //放弃资金托管显示确认书
    giveupclick(data) {
      this.giveupzjtg = data
    },
    //新增
    close(data) {
      this.qianZiScan = data;
      this.init();
    },
    //初始化tab
    initTabFn(refTab) {
      if (this.tabArr.indexOf(refTab) == -1) {
        this.tabArr.push(refTab);
      }
      return '';
    },
    //初始化
    async init() {
      if (this.ywxh && this.ywbh) {
        await this.$loading.show();
        this.hiddenLoadFn(true);
        //这里添加以下调用电子签名签章
        if (this.isChongQing || this.versionType.indexOf('邢台') >= 0 || this.versionType.indexOf('铜陵') >= 0) {
          this.$bit.kaiqiDianZi(this.ywbh, this.ywdy)
          //铜陵修改为新模式 2022/11/10
        }
        this.isLoad = true;
        this.tabArr = [];
        await this.getYwdyFn(async () => {
          //北海添加存量房判断
          if (((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）')) && this.versionType.indexOf('北海') >= 0) {
            let zxjy = await this.$http.get('/validate/validate/is/delete?ywbh=' + this.ywbh)
            this.sfzx = zxjy.isPass
          }
          if ((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)') && this.versionType.indexOf('北海') >= 0) {
           let sfbjdyyw = await this.$http.post('v2/business/queryDyYwZtByMmyw',{ywbh:this.ywbh})
           if(sfbjdyyw.zt == 1){
            this.ddsfbj = true
           }
          }
          await this.getPageConfigFn(async () => {
            await this.getDetailDataFn(async () => {
              await this.btnShowPass()
              await this.getRightHolderConfirmData(async () => {
                await this.getHtFn(async () => {
                  await this.getZjlbFn(async () => {
                    this.btnTypeFn();
                  });
                })
              });
            })
          });
        });
      } else {
        await this.$loading.hide();
        await this.$confirm('参数错误,缺少ywxh!', [
          {
            text: '知道了'
          }
        ]);
      }
    },
    //根据ywxh获取ywdy
    async getYwdyFn(callback) {
      await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
        this.ywdy = res;
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        if (callback) {
          callback();
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
    },
    //根据ywxh获取pageConfig
    async getPageConfigFn(callback, ywxlxh) {
      if (!ywxlxh) {
        ywxlxh = this.ywdy.ywxl[0].ywdyxh;
      }
      await this.$bit.returnModulesConfigFn(this.ywdy, this.ywxh, ywxlxh).then(async res => {
        if (res.sort.length > 0) {
          this.pageConfig = res;
          this.configName = this.$bit.returnConfigNameFn(this.pageConfig, this.ywdy.hddy);
          if (callback) {
            callback();
          }
        } else {
          await this.$loading.hide();
          await this.$confirm('未获取到页面配置信息', [
            {
              text: '知道了'
            }
          ]);
        }
      });
    },
    //根据业务编号获取是否同意
    async getRightHolderConfirmData(callback) {
      if (this.ywbh) {
        await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
          this.confirmData = this.$bit.confirmDataFn(res, this.modulesData, this.ywdy.hddy);
          if (this.$bit.canEditJDFn(this.modulesData, this.confirmData) || this.$bit.canEditYDFn(this.modulesData, this.confirmData) || this.$bit.canEditFn(this.modulesData, this.confirmData, this.ywdy)) {
            console.log(123123)
            this.modulesData = this.$bit.initKDXXFn(this.modulesData);
          }
          res.items.forEach(item=>{
            if(item.sfdyr&&item.sfdyr == '是'&& (this.ywdy.hddy.sjywmc != '房屋租赁备案' && this.ywdy.hddy.sjywmc != '房屋租赁备案注销')){
              if(item.qlrsfty!='同意')
              this.sfdyr = '是'
            }
          })
          if (callback) {
            callback();
          }
        }).catch(async err => {
          await this.$loading.hide();
        });
      } else {
        await this.$confirm('缺少业务编号', [
          {
            text: '知道了'
          }
        ]);
      }
    },
    //获取业务详情
    async getDetailDataFn(callback) {
      await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res => {
        this.modulesData = await this.$bit.modulesDataFn(res);
        console.log(88888, this.modulesData)
        this.isFQR = this.$bit.isFQRFn(res, this.ywdy.hddy);
      })
      if (callback) {
        callback();
      }
    },
    //根据ywbh获取合同
    async getHtFn(callback) {
      this.htwh = [];
      this.htyl = [];
      let dqwqlb = this.ywdy.hddy.hdczqllb;
      let ydjd = '';
      if (this.$bit.isYDFn(this.modulesData, this.ywdy.hddy) == '是') {
        ydjd += '已登';
      }
      if (this.$bit.isJDFn(this.modulesData, this.ywdy.hddy) == '是') {
        ydjd += '将登';
      }
      let sfkbj = (this.confirmData.isFQR == '是' && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动' && this.confirmData.jd_hasty != '是' && this.confirmData.yd_hasty != '是') ? 1 : 0;
      await this.$api.queryhtpage({ ywbh: `${this.ywbh}`, dqwqlb, ydjd, sfkbj }).then(async res => {
        if (res.htwh) {
          this.htwh = res.htwh ? res.htwh : [];
        }
        if (res.htyl) {
          this.htyl = res.htyl ? res.htyl : [];
        }
        if (callback) {
          callback();
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
    },
    //获取资料上传列表
    async getZjlbFn(callback) {
      this.zjlbData = [];
      await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
        this.zjlbData = res.total;
        this.fileInfo = res.total
        if (!(this.modulesData.zjjg && this.modulesData.zjjg.jgxx && this.modulesData.zjjg.jgxx.cjjg)) {
          this.zjlbData = this.zjlbData.filter(item => {
            return item.wjmc != '转出方银行卡' && item.wjmc != '转入方银行卡'
          })
        }
        if (callback) {
          callback();
        } else {
          await this.$loading.hide();
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
    },
    //业务细类change
    async ywxlChangeFn(e) {
      if (!this.isLoad && this.ywbh) {
        console.log('业务细类change')
        await this.$loading.show();
        this.hiddenLoadFn(true);
        this.isLoad = true;
        this.tabArr = [];
        //切换业务细类后重新保存并获取证件列表
        this.modulesData.ywbh = this.ywbh;
        await this.$api.saveData(this.modulesData).then(async res1 => {
          this.ywbh = res1;
          //获取合同
          await this.getPageConfigFn(async () => {
            await this.getDetailDataFn(async () => {
              await this.getRightHolderConfirmData(async () => {
                await this.getHtFn(async () => {
                  await this.getZjlbFn(async () => {
                    this.btnTypeFn();
                  });
                })
              });
            })
          }, e);

        }).catch(async err => {
          this.isLoad = false;
          await this.$loading.hide();
        });
      }
    },
    //按钮判断
    async btnTypeFn() {
      // 1.经纪人点击“存量房买卖（中介）”分享二维码给卖方
      // 2.卖方扫码后，选择房屋并授权，此时生成业务。
      // 3.经纪人分享给买方授权
      // 4.买方授权后，经纪人填写相关信息
      // 5.经纪人分享二维码给买卖双方确认
      // 6.经纪人提交管理部门
      //7.买卖抵时 抵押有经纪人分享二维码给抵押权人
      this.btnType = {};
      let isCA = (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案' && this.modulesData.sfcjdyyw == '是') ? true : false;
      if(this.ddsfbj){
        isCA = false
      }
      console.log('同意状态:', this.confirmData)
      if (this.confirmData.isJJr == '是' && (this.confirmData.isFQR == '是'||this.ywdy.hddy.sjywmc == '房屋租赁备案注销') && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
        if (this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意') {
          if (isCA) {
            console.log('1')
            this.btnType = {
              tip: `请确认以上信息,如实无误!`,
              btns: [
                {
                  str: `分享二维码给抵押权人`,
                  color: '#FF9652',
                  fn: async () => {
                    if (this.formValidateFn()) {
                      await this.$loading.show();
                      await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                        await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
                          console.log('下手信息:', res);
                          let url;
                          if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
                            url = '/validatecode_clf'
                          } else if (this.ywdy.hddy.llywmc.indexOf('现房') != -1) {
                            url = '/validatecode_xf'
                          } else if (this.ywdy.hddy.llywmc.indexOf('期房') != -1) {
                            url = '/validatecode_qf'
                          }
                          await this.$loading.hide();
                          if (url) {
                            this.$bit.shareCodeFn({
                              config1: '坐落:',
                              config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
                              config11: '业务编号:',
                              config22: res.ywbh,
                              config3: `请抵押权人使用${this.$bit.setAppName('APP应用')}扫描此二维码`
                            }, url, `ywbh=${res.ywbh}&ywxh=${res.ywxh}&autofill=jd_dyq`);
                          }
                        });
                      })
                    }
                  }
                }
              ]
            }
          } else {
            console.log('2')
            this.btnType = {
              tip: `请确认以上信息,如实无误!`,
              btns: [
                {
                  str: `提交管理部门审核`,
                  color: '#FF9652',
                  fn: async () => {
                    if (this.formValidateFn()) {
                      if (this.$bit.deviceType == 'PC' && !this.isChongQing) {
                        this.qianZiScan = true
                        this.signType = 1
                      }
                      else {
                        await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                          await this.$loading.show();
                          await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                            await this.$loading.hide();
                            await this.$confirm('提交成功!', [{
                              text: '知道了', onPress: async () => {
                                await this.$bit.router.replace('/list_history');
                              }
                            }
                            ]);
                          })
                        })
                      }
                    }
                  }
                }
              ]
            }
          }

        } else if (this.confirmData.yd_hasty != '是' && this.confirmData.jd_hasty != '是') {
          if (this.confirmData.jdQlrLen == 0) {
            console.log('3')
            this.btnType = {
              tip: `可直接邀请授权,也可填好信息后再邀请!`,
              btns: [
                {
                  str: `邀请${this.configName.jdStr}授权`,
                  color: '#FF9652',
                  fn: async () => {
                    let shareConfig = {
                      config1: '坐落:',
                      config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
                      config11: '业务编号:',
                      config22: this.ywbh,
                      config3: `请分享二维码给${this.configName.jdStr}授权`,
                      config4:`业务类型:${this.ywdy.hddy.sjywmc}`
                    }
                    await this.$loading.show();
                    this.saveHtcol();//保存合同字段
                    await this.saveDataFn();
                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                      await this.$loading.hide();
                      this.$bit.shareCodeFn(shareConfig, '/validatecode_zjr_jd', `tokenInfo=${this.$bit.storage.getItem('isToken')}&ywxh=${this.ywxh}&ywbh=${this.ywbh}`);
                    })
                  }
                }
              ]
            }
          } else {
            console.log('4')
            this.btnType = {
              tip: `所有${this.configName.jdStr}授权后,再分享给双方确认!`,
              btns: [
                {
                  str: `邀请${this.configName.jdStr}授权`,
                  color: '#FF9652',
                  fn: async () => {
                    let shareConfig = {
                      config1: '坐落:',
                      config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
                      config11: '业务编号:',
                      config22: this.ywbh,
                      config3: `请分享二维码给${this.configName.jdStr}授权`,
                      config4:`业务类型:${this.ywdy.hddy.sjywmc}`
                    }
                    await this.$loading.show();
                    this.saveHtcol();//保存合同字段
                    await this.saveDataFn();
                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                      await this.$loading.hide();
                      this.$bit.shareCodeFn(shareConfig, '/validatecode_zjr_jd', `tokenInfo=${this.$bit.storage.getItem('isToken')}&ywxh=${this.ywxh}&ywbh=${this.ywbh}`);
                    })
                  }
                },
                {
                  str: `分享给${this.configName.ydStr}${this.configName.jdStr}确认`,
                  color: '#FF9652',
                  fn: async () => {
                    if (this.formValidateFn()) {
                      await this.$loading.show();
                      let shareConfig = {
                        config1: '坐落:',
                        config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
                        config11: '业务编号:',
                        config22: this.ywbh,
                        config3: `请分享二维码给${this.configName.ydStr}${this.configName.jdStr}确认`,
                        config4:`业务类型:${this.ywdy.hddy.sjywmc}`
                      }
                      this.saveHtcol();//保存合同字段
                      await this.saveDataFn();
                      await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                        await this.$loading.hide();
                        this.$bit.shareCodeFn(shareConfig, '/validatecode_zjr', `tokenInfo=${this.$bit.storage.getItem('isToken')}&ywxh=${this.ywxh}&ywbh=${this.ywbh}`);
                      })
                    }
                  }
                }
              ]
            }
          }
        } else {
          console.log('5')
          this.btnType = {
            tip: `请确认以上信息,如实无误!`,
            btns: [
              {
                str: `分享给${this.configName.ydStr}${this.configName.jdStr}确认`,
                color: '#FF9652',
                fn: async () => {
                  if (this.formValidateFn()) {
                    await this.$loading.show();
                    let shareConfig = {
                      config1: '坐落:',
                      config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
                      config11: '业务编号:',
                      config22: this.ywbh,
                      config3: `请分享二维码给${this.configName.ydStr}${this.configName.jdStr}确认`,
                      config4:`业务类型:${this.ywdy.hddy.sjywmc}`
                    }
                    this.$bit.shareCodeFn(shareConfig, '/validatecode_zjr', `tokenInfo=${this.$bit.storage.getItem('isToken')}&ywxh=${this.ywxh}&ywbh=${this.ywbh}`);
                  }
                }
              }
            ]
          }
        }
      }

      //这里添加邢台存量房 房屋未完成房源发布则不允许保存数据
      if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1 &&
        !this.isHouseInfo &&
        this.versionType.indexOf('邢台') >= 0 &&
        (this.modulesData.hd.ywxlxh == '18176' || this.modulesData.hd.ywxlxh == '17789')) {
        this.btnType = { tip: `请确认以上信息,如实无误!`, backFn: '否', btns: [{ str: `请先完成房源发布`, color: '#808080', }] }
      }

      if ((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）') && this.versionType.indexOf('北海') >= 0 && !this.sfzx) {
        this.btnType.btns = [
          {
            str: `存在注销业务`,
            color: '#FF9652',
            fn: async () => {
              await this.$message.error('该业务已发起网签注销业务,无法继续办理网签!')
            }
          }
        ]
      }

      //20220811 买卖抵 买卖不在申请步骤时，查询是否有抵押业务 若无则显示按钮“生成抵押业务”
      if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1 && this.ywdy.hddy.hdmc != '申请' && this.modulesData.hd.hdmc != '申请') {
        await this.$http.post('/v1/business/queryCanCreateDyywByMmywbh', { ywbh: this.ywbh }, { bitload: false, errorHandle: false }).then(async res => {
          if (res.canCreateDy && res.canCreateDy === true) {
            this.btnType = {
              tip: `请确认以上信息,如实无误!`,
              btns: [
                {
                  str: `生成抵押业务`,
                  color: '#FF9652',
                  fn: async () => {
                    await this.$loading.show();
                    await this.$http.post('/v1/business/createDyywByMmywbh', { ywbh: this.ywbh }, { bitload: false }).then(async res => {
                      this.btnType = { tip: '', btns: [] }
                      await this.$loading.hide();
                      await this.$message.success('抵押业务创建成功');
                      if (res.ywbh && res.ywxh) {
                        await this.$bit.router.replace('/detail_zjr', { ywbh: res.ywbh, ywxh: res.ywxh });
                      } else {
                        await this.$bit.router.replace('/list_history');
                      }
                    })
                  }
                }]
            };
          }
        })
      }

      //20250403 带抵过户业务修改
      if(this.versionType.indexOf('北海')>=0&&this.sfdyr == '是'){
        let shareConfig5 = {
          config1: '坐落:',
          config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
          config11: '业务编号:',
          config22: this.ywbh,
          config3: `请贷款银行使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`,
          config4: `业务类型:${this.ywdy.hddy.sjywmc}`
        }
        if(this.btnType&&this.btnType.btns){
          this.btnType.btns = this.btnType.btns.filter(item=>{
            return item.str.indexOf('保存')>=0
          })
          this.btnType.btns.push(
            {
              str: `分享二维码给贷款银行`,
              color: '#FF9652',
              fn: async () => {
                this.$bit.shareCodeFn(shareConfig5, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
              }
            }
          )
        }
      }
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
        this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight + 60}px)`;
        this.loadOnceFn();
      }, 0)
      this.$loading.hide();
    },
    //将录入的家庭成员保存到 modulesData 并保存合同
    async saveDataFn() {
      Object.keys(this.$refs).forEach(async key => {
        if (this.$refs[key]) {
          if (this.$refs[key].dealJtcyFn) {
            await this.$refs[key].dealJtcyFn();
          }
          if (this.$refs[key].saveHtNolog) {
            await this.$refs[key].saveHtNolog();
            await this.$loading.show();
          }
        }
        if (this.$refs[key] && this.$refs[key][0]) {
          if (this.$refs[key][0].dealJtcyFn) {
            await this.$refs[key][0].dealJtcyFn();
          }
          if (this.$refs[key][0].saveHtNolog) {
            await this.$refs[key][0].saveHtNolog();
            await this.$loading.show();
          }
        }
      })
    },
    //邢台添加是否通过房源发布校验
    btnShowPass() {
      return new Promise(resolove => {
        if (this.versionType.indexOf('邢台') < 0) {
          resolove()
          return false
        }
        let hdjdydm = []
				let fbm = []
				this.modulesData.yd_f.zhlist[0].hlist.forEach(item=>{
					if(item.hdjdydm!=''&&item.hdjdydm!=null&&item.hdjdydm!=undefined){
            hdjdydm.push(item.hdjdydm+'')
					}
				})
				this.modulesData.yd_f.zhlist[0].hlist.forEach(item=>{
					if(item.fbm!=''&&item.fbm!=null&&item.fbm!=undefined){
            fbm.push(item.fbm+'')
					}
					
				})
				hdjdydm = hdjdydm.toString()
				fbm = fbm.toString()
        this.$http.get(`/validate/validate/is/pub?hoseId=${hdjdydm}&fbm=${fbm}`).then(res => {
          this.isHouseInfo = res.isPass
          resolove()
        })

      })
    },
    //表单验证
    formValidateFn(validate) {
      if (validate == void 0) { validate = false }
      if (validate) {
        return validate;
      } else {
        let returnValidate = true;
        let falseTab = null;
        if (this.tabArr.length > 0) {
          this.tabArr.forEach(val => {
            if (this.$refs[val] && this.$refs[val].validate) {
              if (!this.$refs[val].validate()) {
                falseTab = falseTab ? falseTab : val;
                returnValidate = false;
              }
            }
            if (this.$refs[val] && this.$refs[val][0] && this.$refs[val][0].validate) {
              if (!this.$refs[val][0].validate()) {
                falseTab = falseTab ? falseTab : val;
                returnValidate = false;
              }
            }
          })
        }
        if (falseTab && !returnValidate && !validate) {
          this.tab = falseTab;
        }
        console.log('表单验证：', returnValidate)
        return returnValidate;
      }
    },
    //初始化先加载一次
    async loadOnceFn() {
      if (this.tabArr.length > 0) {
        await this.$loading.show();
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
        }, 150)
      } else {
        this.hiddenLoadFn(false);
      }
    },
    async saveHtcol() {
      try {
        if (this.$refs['tab_htwh_0']) {
          this.$refs['tab_htwh_0'][0].saveHtNolog()
        }
      } catch (err) {

      }
    }
  }
};
</script>
<style lang="scss" scoped>
.page-detail {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
}
</style>
