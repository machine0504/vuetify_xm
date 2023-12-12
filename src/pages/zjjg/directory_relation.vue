<template>
  <div class="page-zjjg" ref="pageZjjg" v-if="!isLoad" :style="versionType.indexOf('汉中')!=-1?'	position:relative;top:0':''">
    <v-tabs v-model="tab" class="bit-tabs" :class="{ vertical: $bit.deviceType == 'PC'&&versionType.indexOf('汉中')==-1 }" dark center-active :centered="false" :vertical="$bit.deviceType == 'PC'&&versionType.indexOf('汉中')==-1 ? true : false" :grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined">
      <!-- 业务 -->
      <template>
        <v-tab href="#tab_hd_1" key="index_hd_1" title="业务">
          <span>业务</span>
          <span class="bit-hidden">{{ initTabFn(`tab_hd_1`) }}</span>
        </v-tab>
        <v-tab-item value="tab_hd_1" key="index_hd_1">
          <div class="modules-div">
            <v-form ref="form_hd_1" lazy-validation>
              <div class="modules-content">
                <v-card outlined>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select disabled label="业务名称" v-model="ywData.hd.ywxlxh" :items="ywdy.ywxl" itemText="hdmc" itemValue="ywdyxh"></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="业务编号" v-model="ywData.hd.ywbh"></bit-input>
                      </v-col>
                      <v-col v-if="ywdy.hddy.llywmc.indexOf('注销')!=-1" class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input required :disabled="!canEditFn('zxyy')" auto-grow label="注销原因" v-model="ywData.hd.zxyy" :rules="formRules.NOEmpty"></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </v-form>
          </div>
        </v-tab-item>
      </template>
      <!-- 项目 -->
      <template>
        <v-tab href="#tab_xm_1" key="tab_xm_1" title="项目">
          <span>项目</span>
          <span class="bit-hidden">{{ initTabFn(`tab_xm_1`) }}</span>
        </v-tab>
        <v-tab-item value="tab_xm_1" key="tab_xm_1">
          <div class="modules-div">
            <v-form ref="form_xm_1" lazy-validation>
              <!-- 项目数据 -->
              <div class="modules-content">
                <div class="bit-title">
                  <bit-title title="基本信息"></bit-title>
                </div>
                <v-card outlined>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <!-- <add-ress default :edit="canEditFn()" :area="{ sheng: ywData.yd_f.sheng, shi: ywData.yd_f.shi, qx: ywData.yd_f.qx }" @areaChange="areaChangeFn"></add-ress> -->
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目名称" v-model="ywData.yd_f.xmmc" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目坐落" v-model="ywData.yd_f.xmzl" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input :disabled="!canEditFn()" :required="canEditFn()" auto-grow label="项目监管协议编号" v-model="ywData.yd_f.jgxybh" :rules="canEditFn()?formRules.NOEmpty:[]"></bit-input>
                      </v-col>
					  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
					          <bit-select
					              :disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)"
					              label="关联幢"
					              :items="ywData.yd_f.zhlist"
					              itemText="lh"
					              itemValue="lh"
					              returnItem
					              noDefault
								  required
					  			@change='selectchangezhuang($event)'
					  			:rules="formRules.NOEmpty"
					  			v-model='showzhuang'
					          ></bit-select>
					  	</v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
              <!-- 幢数据 -->
              <div class="bit-title">
                <bit-title title="资金名录关联"></bit-title>
              </div>
              <template v-for="(zh, index) in ywData.yd_f.zhlist">
                <div class="modules-content mt-2" style='padding-bottom:100px' v-if='zh.lh==showzhuang' :key="'indext2_'+index" >
                  <v-card outlined>
                    <v-card-text class="pa-1 pb-3 pt-1">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input :disabled="!canEditFn()" auto-grow label="幢号" v-model="zh.lh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="6">
                          <bit-input disabled auto-grow label="幢坐落" v-model="zh.zl"></bit-input>
                        </v-col>
                        <div v-for="(skqy,skqyInx) in zh.skdw" :key="'zh_' + index + '_skqy_' + skqyInx" style="width:100%;">
                          <!-- 收款企业 -->
                          <div class="bit-title">
                            <bit-title :title="'收款企业' + (skqyInx+1)">
                              <template slot="btn">
                                <div class="tool-btn-div">
                                  <template v-if="(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动')||ywdy.hddy.llywmc.indexOf('注销') != -1">
                                    <v-btn title="添加" class="del-btn px-0" depressed text color="primary" style="margin-right:5px;" v-if="skqyInx==zh.skdw.length-1" @click="addSkqyFn(index)">
                                      <v-icon size="36">mdi-plus-circle</v-icon>
                                    </v-btn>
                                    <v-btn title="移除" class="del-btn px-0" depressed text color="error" @click="delFn(index,skqyInx)">
                                      <v-icon size="36">mdi-minus-circle</v-icon>
                                    </v-btn>
                                  </template>
                                </div>
                              </template>
                            </bit-title>
                          </div>
                          <v-row class="pa-0 ma-0">
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-select label="收款企业全称" required :disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)" :items="fundDirectory" itemText="dwqch" itemValue="yhzh" returnItem noDefault @change='(e)=>{selectchangeFund(index,skqyInx,e)}' :rules="formRules.NOEmpty" v-model='skqy.yhzh'></bit-select>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="银行账号" disabled v-model='skqy.yhzh'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="合同号" required :disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)" :rules="formRules.NOEmpty" v-model='skqy.hth' @change='(e)=>{changeHth(index,skqyInx,e)}'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="合同金额" required :disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)" suffix="元" :rules="formRules.NOEmpty" v-model='skqy.htje'></bit-input>
                            </v-col>
                          </v-row>
                        </div>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </template>
            </v-form>
          </div>
        </v-tab-item>
      </template>

      <!-- 合同维护 -->
      <template v-if="versionType.indexOf('盐城')!=-1">
        <template>
          <template v-for="(ht, index) in htwh">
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

      <!-- 合同预览 -->
      <template v-if="versionType.indexOf('盐城')!=-1">
        <template>
          <template v-for="(ht, index) in htyl">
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
      <!-- 附件 -->
      <template>
        <v-tab href="#tab_fj_1" key="tab_fj_1" title="附件">
          <span>附件</span>
          <span class="bit-hidden">{{ initTabFn(`tab_fj_1`) }}</span>
        </v-tab>
        <v-tab-item value="tab_fj_1" key="tab_fj_1">
          <up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="ywData.hd.ywxlxh" :uploadAble="ywdy.hddy.hdwzh == '首活动' && ywData.hd.hdwzh == '首活动'"></up-load>
        </v-tab-item>
      </template>
    </v-tabs>

    <!-- 按钮 -->
    <btn ref="btn" :btnType="btnType"></btn>
  </div>
</template>

<script>
import addRess from '@/components/address/index.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import htcol from '@/pages/ctt/ht/edit-contractcol';
import htwh from '@/pages/ctt/ht/edit-contract';
import htyl from '@/pages/pdfView/pdfView.vue';
export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { btn, htcol, htwh, htyl, upLoad },
  data() {
    let that = this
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
	  showzhuang:'',
      hddy: {},
      ywbh: '',
      ywData: {
        hd: {},
        jd_gr: [],
        yd_f: {}
      },
      zjlbData: [],
      confirmDataResItems: [],
      confirmData: {
        isFQR: '',
        isJGYH: ''
      },
      htwh: [],
      htyl: [],
      type: null,
      dwinfoData: {},
      jldwList: [],
      sgdwList: [],
      yhList: [],
      fundDirectory: [],
      // rules: {
      //   noRepeat(index, skqyInx) {
      //     return v => {
      //       let res = that.noRepeatValidate(v, index, skqyInx)
      //       return res ? res : '加载中'
      //     }
      //   }
      // }
    };
  },
  async mounted() {
    if (this.$route.query.ywbh && this.$route.query.ywxh) {
      this.ywxh = this.$route.query.ywxh;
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
  methods: {
    // noRepeatValidate(v, index, skqyInx) {
    //   let str = ''
    //   if (v) {
    //     var flag = true
    //     this.ywData.yd_f.zhlist[index].skdw.forEach((skqy, skqyIndex) => {
    //       if (skqy.zjhm == this.ywData.yd_f.zhlist[index].skdw[skqyInx].zjhm && skqyIndex != skqyInx && skqy.hth == v) {
    //         flag = false
    //         str = '收款单位和合同号不能都相同!'
    //       }
    //     })
    //   } else {
    //     str = '不能为空'
    //   }
    //   console.log(str)
    //   return flag ? flag : str
    // },
    //初始化tab
    initTabFn(refTab) {
      if (this.tabArr.indexOf(refTab) == -1) {
        this.tabArr.push(refTab);
      }
      return '';
    },
    //初始化
    async init() {
      await this.$loading.show();
      this.hiddenLoadFn(true);
      await this.getYwdyFn(async () => {
        await this.getDetailDataFn(async () => {
          await this.getZjlbFn(async () => {
            await this.getFundDirectory()
            this.btnTypeFn();
          });
        });
      });
    },
    //获取单位详细信息
    async getDwInfo(callback) {
      await this.$api.getDwInfo({ dwqch: this.grInfo.dwinfo.dwqch, zjhm: this.grInfo.dwinfo.zjhm ? this.grInfo.dwinfo.zjhm : '' }, { errorHandle: false }).then(res => {
        this.dwinfoData = res ? res : {};
      });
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
      if (this.$bit.isYDFn(this.ywData, this.ywdy.hddy) == '是') {
        ydjd += '已登';
      }
      if (this.$bit.isJDFn(this.ywData, this.ywdy.hddy) == '是') {
        ydjd += '将登';
      }
      let sfkbj;
      if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
        if (this.confirmData.isFQR == '是') {
          sfkbj = 1;
        } else {
          sfkbj = 0;
        }
      } else {
        sfkbj = 0;
      }
      //let sfkbj = this.$bit.canEditYDFn(this.ywData,this.confirmData)?1:0;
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
      });
    },
	//改变幢的方法
	selectchangezhuang(v){
		console.log('改变幢数据',v)
		this.ywData.yd_f.zhlist.forEach(item=>{
			if(item.lh!=v){
				item.skdw = [{
					khh: '',
					yhzh: '',
					dwqch: '',
					dwxh: '',
					zjhm: '',
					hth: '',
					htje: ''
				}];
			}
		})
	},
    //获取业务详情
    async getDetailDataFn(callback) {
      await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res => {
        if (!res.yd_f.kfdkyh) {
          res.kfdkyh = [];
        }
        if (!res.yd_f.ajdkyh) {
          res.ajdkyh = [];
        }
        //计算已选的幢的地上面积、地下面积
        //用起始层来判断，小于0的，加起来就是地下面积，大于0的加起来就是地上面积
        //20210828 不计算了 直接从幢上面取值 不管是否是整幢 地上面积dsmj 地下面积dxmj

        res.yd_f.zhlist.forEach(zh => {
          zh.lpbShow = false;
          if (zh.skdw && zh.skdw.length > 0) {
				zh.skdw = zh.skdw.map(item => {
				  item.hth = item.sm ? item.sm.hth : ''
				  item.htje = item.sm ? item.sm.htje : ''
				  if(item.hth && item.hth !=''){
					  this.showzhuang = zh.lh
				  }
				  return item
				})
          } else {
			  this.showzhuang =  res.yd_f.zhlist[0].lh
			  zh.skdw = [{
				khh: '',
				yhzh: '',
				dwqch: '',
				dwxh: '',
				zjhm: '',
				hth: '',
				htje: ''
			  }];
          }
        })
        this.ywData = res;
        this.qypx()
      });
      if (callback) {
        callback();
      }
    },
    //获取资料上传列表
    async getZjlbFn(callback) {
      this.zjlbData = [];
      await this.$api
        .getZjList({ ywbh: `${this.ywbh}` })
        .then(async res => {
          this.zjlbData = res.total;
          if (callback) {
            callback();
          } else {
            await this.$loading.hide();
          }
        })
        .catch(async err => {
          await this.$loading.hide();
        });
    },
    async getFundDirectory() {
      if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
        this.$http.post(`/v2/business/query/fundSupervision/directory2`, {
          "currPageNo": 1,
          "pageSize": 99999,
          "name": this.ywData.hd.cjrdwmc
        }).then(async res => {
          const listData = res.rows ? res.rows.filter(item => {
            return item.businessStatus[0].ywmcxh == 802040 && item.businessStatus[0].zt == 1
          }) : []
          this.fundDirectory = listData
        })
      } else {
        this.$http.post(`/v2/business/query/fundSupervision/directory2`, {
          "currPageNo": 1,
          "pageSize": 99999,
        }).then(async res => {
          const listData = res.rows ? res.rows.filter(item => {
            return item.businessStatus[0].ywmcxh == 802040 && item.businessStatus[0].zt == 1
          }) : []
          this.fundDirectory = listData
        })
      }
    },
    //添加收款企业
    addSkqyFn(index) {
      this.ywData.yd_f.zhlist[index].skdw.push({
        khh: '',
        yhzh: '',
        dwqch: '',
        zjhm: '',
        dwxh: '',
        hth: '',
        htje: ''
      });
    },
    //删除
    async delFn(index, skqyInx) {
      await this.$loading.show();
      if (this.ywData.yd_f.zhlist[index].skdw.length == 1) {
        await this.$loading.hide();
        await this.$message.error('至少添加一个收款企业！')
        return
      }
      this.ywData.yd_f.zhlist[index].skdw.splice(skqyInx, 1);
      await this.$loading.hide();
    },
    selectchangeFund(index, skqyInx, e) {
      this.fundDirectory.forEach(item => {
        if (item.yhzh == e) {
          this.ywData.yd_f.zhlist[index].skdw[skqyInx].khh = item.khyh
          this.ywData.yd_f.zhlist[index].skdw[skqyInx].yhzh = item.yhzh
          this.ywData.yd_f.zhlist[index].skdw[skqyInx].dwqch = item.dwqch
          this.ywData.yd_f.zhlist[index].skdw[skqyInx].zjhm = item.zjhm
          //this.ywData.yd_f.zhlist[index].skdw[skqyInx].dwxh = item.dwxh
        }
      })
      this.ywData.yd_f.zhlist[index].skdw.forEach((skqy, skqyIndex) => {
        if (skqyIndex != skqyInx && skqy.yhzh && this.ywData.yd_f.zhlist[index].skdw[skqyInx].yhzh && skqy.yhzh == this.ywData.yd_f.zhlist[index].skdw[skqyInx].yhzh && skqy.hth && this.ywData.yd_f.zhlist[index].skdw[skqyInx].hth && skqy.hth == this.ywData.yd_f.zhlist[index].skdw[skqyInx].hth) {
          console.log(this.ywData.yd_f.zhlist[index].skdw[skqyInx].yhzh + ':' + this.ywData.yd_f.zhlist[index].skdw[skqyInx].hth)
          this.$message.error('收款企业和合同号不能都相同！')
        }
      })
    },
    changeHth(index, skqyInx, e) {
      this.ywData.yd_f.zhlist[index].skdw.forEach((skqy, skqyIndex) => {
        if (skqyIndex != skqyInx && skqy.yhzh && this.ywData.yd_f.zhlist[index].skdw[skqyInx].yhzh && skqy.yhzh == this.ywData.yd_f.zhlist[index].skdw[skqyInx].yhzh && skqy.hth && this.ywData.yd_f.zhlist[index].skdw[skqyInx].hth && skqy.hth == this.ywData.yd_f.zhlist[index].skdw[skqyInx].hth) {
          console.log(this.ywData.yd_f.zhlist[index].skdw[skqyInx].yhzh + ':' + this.ywData.yd_f.zhlist[index].skdw[skqyInx].hth)
          this.$message.error('收款企业和合同号不能都相同！')
        }
      })
    },
    //按钮判断
    btnTypeFn() {
      console.log('业务数据:', this.ywData);
      console.log('确认:', this.confirmData);
      if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
        this.btnType = {
          tip: '请确认以上信息,如实无误!',
          btns: [
            {
              str: `保存`,
              color: '#FF9652',
              fn: async () => {
                if (this.formValidateFn()) {
                  this.saveHtcol();//保存合同字段
                  await this.saveDataFn(async () => {
                    await this.$loading.hide();
                    await this.$confirm('保存成功', [
                      {
                        text: '知道了',
                        onPress: async () => {
                          await this.init();
                          this.refreshCurrentPageFn();
                        }
                      }
                    ]);
                  });
                }
              }
            },
            {
              str: `提交管理部门`,
              color: '#FF9652',
              fn: async () => {
                if (this.formValidateFn()) {
                  await this.$loading.show();
                  await this.saveDataFn(async res1 => {
                    await this.$api
                      .submitData({
                        hdxh: this.ywxh,
                        ywbh: this.ywbh,
                        yijian: '同意'
                      })
                      .then(async res => {
                        await this.$loading.hide();
                        await this.$confirm('提交成功!', [
                          {
                            text: '知道了',
                            onPress: async () => {
                              await this.$bit.router.replace('/list_history');
                            }
                          }
                        ]);
                      });
                  });
                }
              }
            }
          ]
        }
      }
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
        this.$refs.pageZjjg.style.height = `calc(100% - ${btnHeight + 60}px)`;
        this.loadOnceFn();
      }, 0);
      this.$loading.hide();
    },
    //数据保存
    async saveDataFn(callback) {
      await this.$loading.show();
      //数据处理
      let saveDataObj = JSON.parse(JSON.stringify(this.ywData));
      for (let j = 0, len = saveDataObj.jd_gr.length; j < len; j++) {
        console.log(saveDataObj.jd_gr[j]);
        if (!saveDataObj.jd_gr[j].dwqch || saveDataObj.jd_gr[j].dwqch == '') {
          saveDataObj.jd_gr.splice(j, 1);
          len--;
          j--;
        } else {
          if (saveDataObj.jd_gr[j].grxx) {
            for (let k = 0, len = saveDataObj.jd_gr[j].grxx.length; k < len; k++) {
              if (!saveDataObj.jd_gr[j].grxx[k] || !saveDataObj.jd_gr[j].grxx[k].grqch || !saveDataObj.jd_gr[j].grxx[k].zjhm) {
                saveDataObj.jd_gr[j].grxx.splice(k, 1);
                len--;
                k--;
              }
            }
          } else {
            saveDataObj.jd_gr[j].grxx = [];
          }
        }
      }
      saveDataObj.yd_f.zhlist.forEach(zh => {
		  if(this.showzhuang==zh.lh){
			  zh.skdw = zh.skdw.map(skdw => {
			    let newSkdw = {
			      khh: skdw.khh,
			      yhzh: skdw.yhzh,
			      dwqch: skdw.dwqch,
			      //dwxh: skdw.dwxh,
			      zjhm: skdw.zjhm,
			      sm: {
			        hth: skdw.hth,
			        htje: skdw.htje
			      }
			    }
			    return newSkdw
			  })
		  }else{
			zh.skdw=[];  
		  }
      })
      console.log('保存名录关联信息',saveDataObj);
      await this.$api.saveData(saveDataObj).then(async res => {
        if (callback) {
          callback();
        }
      });
    },
    async saveHtcol() {
      try {
        if (this.$refs['tab_htwh_0']) {
          this.$refs['tab_htwh_0'][0].saveHtNolog()
        }
      } catch (err) {

      }
    },
    //验证
    formValidateFn(validate) {
      if (!this.$refs.form_hd_1.validate()) {
        this.tab = 'tab_hd_1';
      }
      if (!this.$refs.form_xm_1.validate()) {
        this.tab = 'tab_xm_1';
      }
      return this.$refs.form_hd_1.validate() && this.$refs.form_xm_1.validate()
    },
    //是否可编辑
    canEditFn(zd) {
      if (this.ywdy.hddy.llywmc.indexOf('资金名录关联') != -1 && this.ywdy.hddy.llywmc.indexOf('注销') == -1) {
        return false
      }
      if (this.ywdy.hddy.llywmc.indexOf('注销') != -1) {
        if (zd && zd == 'zxyy') {
          if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
            console.log(111111)
            return true;
          } else {
            return false;
          }
        } else {
          return false;
        }
      } else if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
        if (this.confirmData.isFQR === '是' && this.confirmData.sfty_JGYH != '同意') {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    },
    canEditYHFn() {
      if ((this.versionType.indexOf('北海') != -1 || this.versionType.indexOf('汉中') != -1)) {
        return this.canEditFn();
      } else if (this.ywdy.hddy.hdwzh === '首活动' && this.ywData.hd.hdwzh === '首活动') {
        if (this.confirmData.isJGYH === '是' && this.type === 'validatecode_jgyh' && this.ywdy.hddy.llywmc.indexOf('注销') == -1) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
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
        }, 150);
      } else {
        this.hiddenLoadFn(false);
      }
    },
    //区域联动
    areaChangeFn(data) {
      this.ywData.yd_f.sheng = data.sheng;
      this.ywData.yd_f.shi = data.shi;
      this.ywData.yd_f.qx = data.qx;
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
  }
};
</script>
<style lang="scss" scoped>
@media screen and (min-width: 1264px) {
  .hanzhong {
    width: calc(100% - 256px) !important;
    position: fixed !important;
    left: 256px !important;
    top: 0px !important;
  }
}
.page-zjjg {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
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
.lpb-show-span {
  cursor: pointer;
  line-height: 33px;
  color: #f0ad4e;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
