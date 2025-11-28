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
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
              <!-- 幢数据 -->
              <div class="bit-title">
                <bit-title title="资金名录关联"></bit-title>
              </div>
              <template v-for="(zh, index) in ywData.yd_f.zhlist">
                <div class="modules-content mt-2" :key="index">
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
                            <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4" @click="openDialog()"> -->
							<v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="12" >
                              <!-- <bit-select 
								  label="收款企业全称" 
								  :disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)" 
								  :items="fundDirectory" 
								  itemText="dwqch" 
								  itemValue="yhzh" 
								  returnItem 
								  noDefault 
								  @change='(e)=>{selectchangeFund(index,skqyInx,e)}'  
								  v-model='skqy.yhzh'>
							  </bit-select> -->
                              <v-autocomplete
                                class="autocomplete"
                              	:disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)" 
								label="收款账户名称:"
                              	v-model="skqy.yhzh"
                              	auto-grow
                              	dense
                                chips
								returnItem
								noDefault 
                              	@change='(e)=>{selectchangeFund(index,skqyInx,e)}' 
                              	:items="fundDirectory"
                              	itemText="dwqch"
                              	itemValue="yhzh"
                              	no-data-text='查不到相关数据,如需要请点击输入框右边搜索按钮进行新增!'
								append-icon="mdi-text-box-search"
								@click:append="openDialog()"
                              ></v-autocomplete>
							</v-col>
							<v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
							  <bit-input label="开户银行" disabled v-model='skqy.khh' auto-grow></bit-input>
							</v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="银行账号" disabled v-model='skqy.yhzh' auto-grow></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="合同号" auto-grow :disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)"  v-model='skqy.hth' @change='(e)=>{changeHth(index,skqyInx,e)}'></bit-input>
                            </v-col>
                            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                              <bit-input label="合同金额" auto-grow :disabled="!(ywdy.hddy.hdwzh === '首活动' && ywData.hd.hdwzh === '首活动'&&ywdy.hddy.llywmc.indexOf('注销') == -1)" suffix="元"  v-model='skqy.htje'></bit-input>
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
	<bankselect :title='undefined' :showbank='showbankdialog' @bankid='khyhFn' @cancel='showbankdialog=false'></bankselect>
	<v-dialog v-model="dialog" max-width="500" class="bit-app-update">
	  <v-card>
	    <v-card-title>
	    </v-card-title>
	    <v-container>
		  <div class="bit-title">
			  <bit-title title="资金名录信息"></bit-title>
		  </div>
	      <v-form ref="form" lazy-validation v-model="valid">
	        <v-row>
	          <v-col cols="12" sm="12" md="12" lg="12">
	            <bit-input label="收款账户名称" :rules="validateRules.nameRules" v-model="currentItem.dwqch"></bit-input>
	          </v-col>
	          <v-col cols="12" sm="12" md="12" lg="12">
	            <bit-input label="统一社会信用代码" :rules="validateRules.nameRules" v-model="currentItem.zjhm" :autoGrow="true"></bit-input>
	          </v-col>
	          <v-col cols="12" sm="12" md="12" lg="12" @click="showbankdialog=true">
	            <bit-input label="开户银行" readonly v-model="currentItem.khyh" :rules="validateRules.NOEmpty"></bit-input>
	          </v-col>
	          <v-col cols="12" sm="12" md="12" lg="12">
	            <bit-input label="联行号" disabled v-model="currentItem.lhh"></bit-input>
	          </v-col>
	          <v-col cols="12" sm="12" md="12" lg="12">
	            <bit-input label="银行账号" :rules="validateRules.NOEmpty" v-model="currentItem.yhzh"></bit-input>
	          </v-col>
	        </v-row>
	      </v-form>
	    </v-container>
	    <v-card-actions>
	      <v-spacer></v-spacer>
	      <v-btn color="primary" @click="save">
	        保存
	      </v-btn>
	      <v-btn color="primary" @click="cancel">
	        取消
	      </v-btn>
	    </v-card-actions>
	  </v-card>
	</v-dialog>
  </div>
</template>

<script>
import addRess from '@/components/address/index.vue';
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
import { formRules } from '@/common/validate-rules.js';
import validateRules from '@/common/validate-rules'
import btn from '@/components/modules/btn';
import upLoad from '@/components/uploads/zjdata';
import bankselect from '../../pages/cq_clf/components/bankselect.vue'
export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { btn, upLoad,bankselect },
  data() {
    let that = this
    return {
	  //校验规则
	  validateRules: {
		...validateRules
	  },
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
      zjlbData: [],
      confirmDataResItems: [],
      confirmData: {
        isFQR: '',
        isJGYH: ''
      },
      type: null,
      dwinfoData: {},
      jldwList: [],
      sgdwList: [],
      yhList: [],
      fundDirectory: [],
	  //名录录入
      csmd: [],
      zhmc: [],
      zhmcArr: [],
      zhmctext: '',
      bankArr: [],
      lhhArr: [],
      listData: [],
      dialog: false,
      valid: true,
      currentItem: {},
      showbankdialog: false,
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
	//接受开户银行的信息
	khyhFn(obj) {
	  console.log(obj)
	  this.currentItem.khyh = obj.yhmc
	  this.currentItem.lhh = obj.lhh
	},
    //初始化tab
    initTabFn(refTab) {
      if (this.tabArr.indexOf(refTab) == -1) {
        this.tabArr.push(refTab);
      }
      return '';
    },
	openDialog(item) {
	  if (item) {
	    this.isAdd = false
	    this.currentItem = JSON.parse(JSON.stringify(item))
	  } else {
	    this.isAdd = true
	    this.currentItem = {}
	  }
	  this.dialog = true
	},
	cancel() {
	  this.currentItem = {}
	  this.dialog = false
	},
	save() {
	  if (this.$refs.form.validate()) {
	    let url = '/v2/business/create/fundSupervision/directory' 
	    let postData = {
		  "ywbh":this.ywbh,
	      "dwqch": this.currentItem.dwqch,
	      "zjhm": this.currentItem.zjhm,
	      "zzzjqc": this.currentItem.zzzjqc,
	      "khyh": this.currentItem.khyh,
	      "yhzh": this.currentItem.yhzh,
	      "sm": {
	        lhh: this.currentItem.lhh,
	      }
	    } 
	    this.$http.post(url, postData).then(async res => {
	      if (res.code == 200) {
			this.$confirm(res.data.tips ? res.data.tips : '保存成功，请下拉选择收款企业信息！', [{ text: '知道了' }]);
	        this.currentItem = ''
	        this.dialog = false
	        this.getFundDirectory();
	      }
	    })
	  }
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
    //获取业务详情
    async getDetailDataFn(callback) {
      await this.$api.queryDetailData({ ywbh: this.ywbh }).then(async res => {
        if (!res.yd_f.kfdkyh) {
          res.kfdkyh = [];
        }
        if (!res.yd_f.ajdkyh) {
          res.ajdkyh = [];
        }
        res.yd_f.zhlist.forEach(zh => {
          zh.lpbShow = false;
          if (zh.skdw && zh.skdw.length > 0) {
            zh.skdw = zh.skdw.map(item => {
              item.hth = item.sm ? item.sm.hth : ''
              item.htje = item.sm ? item.sm.htje : ''
              return item
            })
          } else {
            zh.skdw = [{
              khh: '',
              yhzh: '',
              dwqch: '',
              dwxh: '',
              zjhm: '',
              hth: '',
              htje: ''
            }]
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
          /* const listData = res.rows ? res.rows.filter(item => {
            return item.businessStatus[0].ywmcxh == 802040 && item.businessStatus[0].zt == 1
          }) : [] */
          this.fundDirectory = res.rows
        })
      }else {
	    this.$http.post(`/v2/business/query/fundSupervision/directory2`, {
	      "currPageNo": 1,
	      "pageSize": 99999,
	    }).then(async res => {
	      /* const listData = res.rows ? res.rows.filter(item => {
	        return item.businessStatus[0].ywmcxh == 802040 && item.businessStatus[0].zt == 1
	      }) : [] */
	      this.fundDirectory = res.rows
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
	fileCheck(){
	    return new Promise(res=>{
			console.log('键入校验========')
	        let fileCheck = {
	            isPass:true,
	            fileName:[]
	        }
	        this.zjlbData.forEach(item=>{
	            if(item.sfbc&&item.sfbc==1&&item.uploadList.length<=0){
	                fileCheck.isPass = false
	                fileCheck.fileName.push(item.wjmc)
	            }
	        })
			console.log('校验结果========',fileCheck.isPass)
	        if(fileCheck.isPass){
	            res()
	        }else{
	            this.$confirm( `附件未上传完成，请先上传${fileCheck.fileName.toString()}`, [ {
	                text: '知道了'
	            } ] );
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
				  console.log('准备校验========')
				  await this.fileCheck();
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
      })
      console.log(saveDataObj);
      await this.$api.saveData(saveDataObj).then(async res => {
        if (callback) {
          callback();
        }
      });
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