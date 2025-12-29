<template>
  <div class="page-applyzy" ref="pageApplyzy" v-if="!isLoad">
    <!-- 滚动提示 -->
    <!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
    <div  ref="steper"  v-if="versionType.indexOf('铜陵')>=0&&(ywdy.hddy.sjywmc == '存量房转移（买卖）'||ywdy.hddy.sjywmc == '存量房抵押'||ywdy.hddy.sjywmc == '存量房最高额抵押'||ywdy.hddy.sjywmc == '存量房抵押变更'||ywdy.hddy.sjywmc == '居住权登记')" class='steper'>
      <bitstepper :ywdy="ywdy" :tlqzzt='tlqzzt' :stepperIndex="1"></bitstepper>
    </div>
    <v-tabs ref="bitTabs" v-model="tab" class="bit-tabs page-bottom" dark center-active :centered="false" :grow="false" :prev-icon="undefined" :next-icon="undefined" v-if="!qianZiScan">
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

      <!-- 债务人 -->
      <!-- <template v-if="pageConfig && pageConfig.sort.length > 0">
				<template v-if="ywdy.hddy.hdczqllb=='抵押权'">
					<v-tab :href="`#tab_zwr_0`">
						<span>债务人</span>
						<span class="bit-hidden">{{initTabFn(`tab_zwr_0`)}}</span>
					</v-tab>
					<v-tab-item :value="`tab_zwr_0`">
						<zwr :ref="`tab_zwr_0`" title="债务人" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></zwr>
					</v-tab-item>
				</template>
			</template> -->

      <!-- 将登人 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_gr'&&(modulesData.jd_gr.length>0||ywdy.hddy.sjywmc.indexOf('存量房主更名')!=-1||ywdy.hddy.sjywmc.indexOf('存量房异议登记')!=-1)">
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
                  <htcol :isComponent="true" :urlStr="ht.lj" :paramData="paramData" :ref="`tab_htwh_${index}`"></htcol>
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
      <!-- 土地出让金 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0&&false">
        <template v-if="ywdy.hddy.sjywmc.indexOf('注销') == -1&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.llywmc.indexOf('存量房') != -1&&versionType.indexOf('铜陵')!=-1">
          <template>
            <v-tab :href="`#tab_crj_0`" :key="'index_crj0'">
              <span>土地出让金</span>
              <span class="bit-hidden">{{ initTabFn(`tab_crj_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_crj_0`" :key="'tab_crj_0'">
              <crj notitle :ref="`tab_crj_0`" title="土地出让金" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></crj>
            </v-tab-item>
          </template>
        </template>
      </template>
      <!-- 资金监管 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <!-- 存量房抵押业务不展示资金托管页签 李祥 20211217 -->
        <template v-if="$bitconfig.showZJJG(ywdy.hddy,modulesData)">
          <template>
            <v-tab :href="`#tab_zjjg_0`" :key="'index_zjjg0'">
              <span>资金监管</span>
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
        <template v-if="$bitconfig.showGH(ywdy.hddy)&&modulesData.hd.ywxlxh&&(modulesData.hd.ywxlxh!='92276'&&ywxh!='92370'&&ywxh!='92400')">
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
              <template v-if="ywdy.hddy.llywmc.indexOf('存量房转移') != -1&&versionType.indexOf('连云港')!=-1">
                <div class="pa-2 paddingbox">
                  <span>资料下载：</span>
                  <div style='padding-top:10px'>
                    <v-btn color="primary" @click='exportWord(52175)'>夫妻约定</v-btn>
                    <v-btn style="margin-left: 10px;" color="primary" @click='exportWord(52181)'>婚姻状况声明书</v-btn>
                  </div>
                </div>
              </template>
              <up-load notitle :ywbh="ywbh" :zjlbData="zjlbData" :data="modulesData" :confirm="confirmData"></up-load>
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
    <scan :ywbh="this.ywbh" :ywxh="this.ywxh" v-if="qianZiScan" :ifChangePage="'clf'" @closeSan="close" :grType="grType" :signType="signType" :confirm="confirmData"></scan>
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
import crj from '@/components/modules/crj.vue';
import bitstepper from '@/components/stepper/bitstepper';
import { updateContractContent } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import notice from '@/components/notice/notice.vue';
export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: {bitstepper, hd2, jdGr2, jdQl2, jdF2, ydF2, ydGr2, ydQl2, btn, htcol, htwh, htyl, upLoad, ems, gh, zjjg, scan, crj },
  data() {
    return {
      allurl: '',
      tabTimer: null,
      firstLoad: true,
      tabArr: [],
      tab: '',
      updateContractContent,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      paramId: null,
      paramData: null,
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

      //邢台需要校验是否房源发布
      isHouseInfo: false,

      fileInfo: [],
      //房屋是否抵押 
      hasDy:false,

      tlqzzt:'否',
      sfdyr:'',
    };
  },
  async activated() {
    let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
    if(this.versionType.indexOf('铜陵')>=0){
      this.$eventBus.$on("dzqzqz", this.changeDzqz)
    }
    this.grInfo = grInfo;
    this.qianZiScan = false
    this.paramId = this.$route.query.paramId;
    this.paramData = JSON.parse(this.$bit.session.getItem(`${this.paramId}`));
    if (this.paramData.ywxh) {
      this.ywxh = this.paramData.ywxh;
      await this.init();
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
    tab(nVal, oVal) {
      //modulesData, hddy, ywxh, ywbh
      if (!this.firstLoad && this.ywdy.hddy.hdmc == '申请') {
        this.tabTimer = setTimeout(async () => {
          if (this.tabTimer) {
            clearTimeout(this.tabTimer);
          }
          // await this.$loading.show();
          // await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res=>{
          // 	this.modulesData = this.$bit.initKDXXFn(this.modulesData);
          // 	await this.$loading.hide();
          // }).catch(async err=>{
          // 	this.modulesData = this.$bit.initKDXXFn(this.modulesData);
          // 	await this.$loading.hide();
          // })
        }, 0)
      }
    }
  },
  methods: {
    exportWord(index) {
      this.allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=`
      this.allurl = this.allurl + index
      this.systemJudge();
    },
    systemJudge() {
      function checkMobile() {
        var pda_user_agent_list = new Array("2.0 MMP", "240320", "AvantGo", "BlackBerry", "Blazer",
          "Cellphone", "Danger", "DoCoMo", "Elaine/3.0", "EudoraWeb", "hiptop", "IEMobile", "KYOCERA/WX310K", "LG/U990",
          "MIDP-2.0", "MMEF20", "MOT-V", "NetFront", "Newt", "Nintendo Wii", "Nitro", "Nokia",
          "Opera Mini", "Opera Mobi",
          "Palm", "Playstation Portable", "portalmmm", "Proxinet", "ProxiNet",
          "SHARP-TQ-GX10", "Small", "SonyEricsson", "Symbian OS", "SymbianOS", "TS21i-10", "UP.Browser", "UP.Link",
          "Windows CE", "WinWAP", "Android", "iPhone", "iPod", "iPad", "Windows Phone", "HTC"/*, "GTB"*/);
        var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
        var user_agent = navigator.userAgent.toString();
        for (let i = 0; i < pda_user_agent_list.length; i++) {
          if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
            return true;
          }
        }
        var appName = navigator.appName.toString();
        for (let i = 0; i < pda_app_name_list.length; i++) {
          if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
            return true;
          }
        }
        return false;
      }
      if (checkMobile()) {
        //移动端------
        let u = navigator.userAgent;
        let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Linux') > -1; //g
        let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        if (isAndroid) {
          //这个是安卓操作系统
          window.location.href = this.allurl;
        }
        if (isIOS) {
          //这个是ios操作系统
          this.dialog_xiazai = true;//使用复制链接的方法
        }
      } else {
        //pc端------------
        window.open(this.allurl);
      }
    },
    //放弃资金托管显示确认书
    giveupclick(data) {
      this.giveupzjtg = data
    },
    //新增
    async close(data) {
      this.qianZiScan = data
      //this.$bit.router.replace('/list_history');
      await this.refreshFn();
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
      if (this.ywxh) {
        await this.$loading.show();
        this.hiddenLoadFn(true);
        this.isLoad = true;
        this.tabArr = [];
        await this.getYwdyFn(async () => {
          await this.getPageConfigFn(async () => {
            if (this.paramData.ywbh) {
              this.ywbh = this.paramData.ywbh;
              //铜陵这里直接进入detail页面
              if(this.versionType.indexOf('铜陵')>=0){
                this.$router.replace({path:"/detail_clf",query:{ywbh:this.paramData.ywbh,ywxh:this.ywxh}})
                return false
              }
              await this.getDetailDataFn(async () => {
                await this.btnShowPass()
                await this.getRightHolderConfirmData(async () => {
                  //获取合同
                  await this.getHtFn(async () => {
                    await this.getZjlbFn(async () => {
                      //判断房屋是否存在
                      if (JSON.stringify(this.modulesData.yd_f) == '{}' || !this.modulesData.yd_f.zhlist || this.modulesData.yd_f.zhlist.length == 0) {
                        await this.$loading.hide();
                        await this.$confirm('无房屋信息!', [
                          {
                            text: '知道了',
                            onPress: () => {
                              this.$bit.router.back();
                            }
                          }
                        ]);
                        return false;
                      }
                      // //北海-存量房买卖
                      // if(this.versionType.indexOf('北海')!=-1&&this.ywxh=='15991'){
                      //   await this.getDyHouse()
                      // }
                      await this.btnTypeFn();
                    });
                  });
                })
              });
            } else {
              await this.getHouseDetail();
            }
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
    // //查询房屋是否抵押
    // async getDyHouse(){
    //   await this.paramData.houseArr.forEach(async v=>{
    //     await this.$http.post('/v2/business/validate/validateCheckFwDyzt',{
    //       fwxx:[{
    //         fbm:v.fbm,
    //         fh:v.fh
    //       }],
    //       ywxh:this.ywxh
    //     }).then(res=>{
    //       if(res.hasDy){
    //         this.hasDy=res.hasDy
    //         this.$confirm(`该不动产存在抵押!请知晓`,[{
    //           text:'知道了'
    //         }])
    //       }else{
    //         this.hasDy=false
    //       }
    //     })
    //   })
    // },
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
          console.log(this.configName)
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
    //获取房屋信息
    async getHouseDetail() {
      console.log(99555,this.paramData)
      for (var index = 0; index < this.paramData.houseArr.length; index++) {
        let url;
        let val = this.paramData.houseArr[index];
        let data = { ...this.paramData, ywxh: this.ywxh == '83210' ? '15991' : this.ywxh, ...val, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc == '补证换证|收款|登记新建' ? '存量房转移：网签资管备案|收款|登记新建' : this.ywdy.hddy.llywmc } };
        if (this.ywdy.hddy.llywmc.indexOf('注销') != -1) {
          if (this.ywdy.hddy.hdczqllb == '抵押权') {
            url = '/zxyw/business/dyzx/info';
          } else {
            url = '/zxyw/business/house/info';
          }
        } else {
          url = '/businesslpb/getHouseDetail';
        }
        await this.$http.post(url, data, { bitload: false }).then(async res => {
          console.log(res)
          let indexModulesData = await this.$bit.modulesDataFn(res);
          //补证换证yd跟jd相同
          if (this.ywxh == 83210) {
            indexModulesData.jd_f = indexModulesData.yd_f
            indexModulesData.jd_gr = indexModulesData.yd_gr
            indexModulesData.jd_ql = indexModulesData.yd_ql
          }
          //注销
          if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
            if (this.$bit.isJDFn(indexModulesData, this.ywdy.hddy) == '是') {
              indexModulesData = await this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'jd');
            }
            if (this.$bit.isYDFn(indexModulesData, this.ywdy.hddy) == '是') {
              indexModulesData = await this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
            }
          } else {
            //添加代理人
            if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
              indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
            }
          }

          indexModulesData.ywxh = this.ywxh;
          if (this.sjly) {
            indexModulesData.hd.sjly = this.$route.query.sjly;
          }
          if (this.$route.query.ywxlxh) {
            indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
            indexModulesData.hd.ywxlxhAbled = false;
          } else {
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
          }
          indexModulesData.sfcjdyyw = val.sfcjdyyw;
          //获取联系信息
          console.log(111231323, indexModulesData)
          await this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
            indexModulesData = resModulesData;
            //初始化快递信息
            indexModulesData = this.$bit.initKDXXFn(indexModulesData);
            //获取房屋信息之后先保存一次,即先生成业务编号
            if (index == 0) {
              this.modulesData = indexModulesData;
            } else {
              indexModulesData.glywbh = this.ywbh;
            }
            console.log('初次保存的数据:', indexModulesData)
            //北海/邢台-存量房买卖
            if(this.versionType.indexOf('北海')!=-1&&this.ywxh=='15991'){
              await this.$http.post('/v2/business/validate/validateCheckFwDyzt',{
                fwxx:[{
                  fbm:this.paramData.houseArr[index].fbm,
                  fh:this.paramData.houseArr[index].fh,
                  zl:this.paramData.houseArr[index].zl,
                  bdcdyh:this.paramData.houseArr[index].bdcdyh,
                  grqch:this.paramData.houseArr[index].grqch,
                  zjhm:this.paramData.houseArr[index].zjhm,
                }],
                ywxh:this.ywxh
              },{ bitload: false }).then(async res=>{
                if(res.hasDy){
                  this.hasDy=res.hasDy
                  this.$confirm(`该不动产存在抵押!请知晓`,[{
                    text:'知道了'
                  }])
                }else{
                  this.hasDy=false
                }
                //北海房屋有抵押 不传ywxlxh
                if(this.hasDy&&this.versionType.indexOf('北海')!=-1){
                  delete indexModulesData.hd.ywxlxh
                }
                await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                  if (index == 0) {
                    this.ywbh = res1;
                    //将业务编号存到session 刷新的判断有业务编号说明已生成了业务不再生成
                    this.$bit.session.setItem(`${this.paramId}`, JSON.stringify({ ...this.paramData, ...{ ywbh: this.ywbh } }))
                  }
                  if (index == this.paramData.houseArr.length - 1) {
                    await this.getDetailDataFn(async () => {
                      await this.btnShowPass()
                      await this.getRightHolderConfirmData(async () => {
                        //获取合同
                        await this.getHtFn(async () => {
                          await this.getZjlbFn(async () => {
                            //判断房屋是否存在
                            if (JSON.stringify(this.modulesData.yd_f) == '{}' || !this.modulesData.yd_f.zhlist || this.modulesData.yd_f.zhlist.length == 0) {
                              await this.$loading.hide();
                              await this.$confirm('无房屋信息!', [
                                {
                                  text: '知道了',
                                  onPress: () => {
                                    this.$bit.router.back();
                                  }
                                }
                              ]);
                              return false;
                            }
                            if (this.ywxh == 83210) {
                              this.$bit.router.push('/detail_clf', { ywbh: res1, ywxh: this.ywxh })
                            } else {
                              this.btnTypeFn();
                            }
                          });
                        });
                      })
                    });
                  }
                })
              })
            }else {
              await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                  if (index == 0) {
                    this.ywbh = res1;
                    //将业务编号存到session 刷新的判断有业务编号说明已生成了业务不再生成
                    this.$bit.session.setItem(`${this.paramId}`, JSON.stringify({ ...this.paramData, ...{ ywbh: this.ywbh } }))
                  }
                  if (index == this.paramData.houseArr.length - 1) {
                    await this.getDetailDataFn(async () => {
                      await this.btnShowPass()
                      await this.getRightHolderConfirmData(async () => {
                        //获取合同
                        await this.getHtFn(async () => {
                          await this.getZjlbFn(async () => {
                            //判断房屋是否存在
                            if (JSON.stringify(this.modulesData.yd_f) == '{}' || !this.modulesData.yd_f.zhlist || this.modulesData.yd_f.zhlist.length == 0) {
                              await this.$loading.hide();
                              await this.$confirm('无房屋信息!', [
                                {
                                  text: '知道了',
                                  onPress: () => {
                                    this.$bit.router.back();
                                  }
                                }
                              ]);
                              return false;
                            }
                            if (this.ywxh == 83210) {
                              this.$bit.router.push('/detail_clf', { ywbh: res1, ywxh: this.ywxh })
                            } else {
                              this.btnTypeFn();
                            }
                          });
                        });
                      })
                    });
                  }
                })
            }
          });
        })
          .catch(async err => {
            await this.$loading.hide();
          });
      }
    },

    //判断房屋是否通过房源发布
    btnShowPass() {
      return new Promise(resolove => {
        if (this.versionType.indexOf('邢台') < 0) {
          resolove()
          return false
        }
        let hdjdydm = []
        let fbm = []
        this.modulesData.yd_f.zhlist[0].hlist.forEach(item => {
          if (item.hdjdydm != '' && item.hdjdydm != null && item.hdjdydm != undefined) {
            hdjdydm.push(item.hdjdydm + '')
          }
        })
        this.modulesData.yd_f.zhlist[0].hlist.forEach(item => {
          if (item.fbm != '' && item.fbm != null && item.fbm != undefined) {
            fbm.push(item.fbm + '')
          }
        })
        hdjdydm = hdjdydm.toString()
        fbm = fbm.toString()
        this.$http.get(`/validate/validate/is/pub?hoseId=${hdjdydm}&fbm=${fbm}`).then(res => {
          console.log(res)
          this.isHouseInfo = res.isPass
          resolove()
        })

      })
    },
    //根据业务编号获取是否同意
    async getRightHolderConfirmData(callback) {
      if (this.ywbh) {
        await this.$api.getRightHolderConfirmData({ ywbh: `${this.ywbh}` }).then(res => {
          this.confirmData = this.$bit.confirmDataFn(res, this.modulesData, this.ywdy.hddy);
          res.items.forEach(item=>{
            if(item.sfdyr&&item.sfdyr == '是'){
              if(item.qlrsfty!='同意')
              this.sfdyr = '是'
            }
          })
          console.log(this.confirmData)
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
        this.modulesData = this.$bit.initKDXXFn(this.modulesData);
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
      let sfkbj = this.$bit.canEditYDFn(this.modulesData, this.confirmData) ? 1 : 0;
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
        if (callback) {
          callback();
        } else {
          await this.$loading.hide();
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
    },
    //电子签章状态
    changeDzqz(e){
      if(e == '是'||e == '远程签名'){
        this.tlqzzt = '是'
        this.btnTypeFn();
      }
      if(e == '否'){
        this.tlqzzt = '否'
        this.btnTypeFn();
      }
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
          await this.$router.go(-1)
        });
      }
    },
    //按钮判断
    async btnTypeFn() {
      //存量房买卖
      //存量房主发起 存量房主->买方确认->存量房主提交
      this.btnType = {};
      let shareConfig1 = {
        config1: '坐落:',
        config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
        config11: '业务编号:',
        config22: this.ywbh,
        config3: `请共有人使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`,
        config4: `业务类型:${this.ywdy.hddy.sjywmc}`
      }
      let shareConfig2 = {
        config1: '坐落:',
        config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
        config11: '业务编号:',
        config22: this.ywbh,
        config3: `请${this.configName.jdStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`,
        config4: `业务类型:${this.ywdy.hddy.sjywmc}`
      }
      let shareConfig3 = {
        config1: '坐落:',
        config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
        config11: '业务编号:',
        config22: this.ywbh,
        config3: `请${this.configName.ydStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`,
        config4: `业务类型:${this.ywdy.hddy.sjywmc}`
      }
      let isCA = (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案' && this.modulesData.sfcjdyyw == '是') ? true : false;
      console.log('同意状态:', this.confirmData)

      // 存量房
      if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
        //所有权转移
        if (this.ywdy.hddy.hdczqllb == '所有权' && (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1||this.ywdy.hddy.hdbgdnr == '交易登记-注销'||this.ywdy.hddy.hdbgdnr == '交易登记-更物'||this.ywdy.hddy.hdbgdnr == '所有权')  && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
          //存量房 已登发起
          if(this.ywdy.hddy.sjywmc.indexOf('存量房主更物') != -1||this.ywdy.hddy.sjywmc.indexOf('存量房主更名') != -1|this.ywdy.hddy.sjywmc.indexOf('存量房异议登记') != -1){
              this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns: [
                  {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                  },
                  {
                        str: `提交管理部门审核`,
                        color: '#FF9652',
                        fn: async () => {
                          if (this.formValidateFn()) {
                            if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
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
          }else{
           if (this.confirmData.isYD == '是') {
            if (this.confirmData.isFQR == '是') {
              // 已登发起
              if (this.confirmData.yd_qlrsfty == '同意') {
                if (this.confirmData.jd_qlrsfty == '同意') {
                  if (isCA) {
                    //目前串案 就只有买卖抵 买方分享二维码给银行
                    console.log('3')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给${this.configName.jdStr}`,
                          color: '#FF9652',
                          fn: async () => {
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
                          }
                        },
                        {
                          str: `下一步`,
                          color: '#FF9652',
                          fn: async () => {
                            if (this.formValidateFn()) {
                              await this.$loading.show();
                              await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                                await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
                                  console.log('下手信息:', res);
                                  await this.$loading.hide();
                                  await this.$confirm('提交成功,请买方继续完成抵押业务!'[{
                                    text: '知道了', onPress: async () => {
                                      this.$bit.router.back();
                                    }
                                  }])
                                });
                              })
                            }
                          }
                        }
                      ]
                    }
                  } else {
                    console.log('3-1')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给${this.configName.jdStr}`,
                          color: '#FF9652',
                          fn: async () => {
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
                          }
                        },
                        {
                          str: `提交管理部门审核`,
                          color: '#FF9652',
                          fn: async () => {
                            if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                              //pc下签字
                              if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                                this.qianZiScan = true
                                this.signType = 1
                              }
                              else {
                                // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                                // 	//重庆移动端 
                                // 	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=1).then(async res1=>{})
                                // }else{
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
                                // }
                              }
                            }
                          }
                        }
                      ]
                    }
                  }
                } else {
                  console.log('4')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                     {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    },
                      {
                        str: `分享二维码给${this.configName.jdStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
                          console.log('aaaa')
                        }
                      }
                    ]
                  }
                }
              } else {
                if (this.confirmData.ydQlrLen == 1) {
                  if (this.confirmData.yd_brsfty == '同意') {
                    console.log('5')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    },
                        {
                          str: `分享二维码给${this.configName.jdStr}`,
                          color: '#FF9652',
                          fn: async () => {
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
                          }
                        }
                      ]
                    }
                  } else {
                    console.log('6')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                         {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            if(this.versionType.indexOf('北海')>=0 && this.ywdy.hddy.sjywmc.indexOf("存量房买卖抵")!=-1){
                            	await this.getHtFn();//预刷新合同
                            }
							await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    },
                        {
                          str: `分享二维码给${this.configName.jdStr}`,
                          color: '#FF9652',
                          fn: async () => {
                            console.log(this.ywdy.hddy)
                            if (this.formValidateFn()) {
                              this.saveHtcol();//保存合同字段
                              //pc下签字
                              if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                                await this.$loading.show();
                                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                  await this.$loading.hide();
                                  this.qianZiScan = true
                                  this.signType = 0
                                  this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                                })
                              }
                              else {
                                // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                                // 	//重庆移动端 
                                // 	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                // 		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res1=>{

                                // 		})
                                // 	})
                                // }else{
                                await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                  await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                    await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                      this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                    })
                                  })
                                })
                                // }
                              }
                            }
                          }
                        }
                      ]
                    }
                  }
                } else if (this.confirmData.ydQlrLen > 1) {
                  if (this.confirmData.yd_brsfty == '同意') {
                    console.log('7')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                                            {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    },
                        {
                          str: `分享二维码给共有人`,
                          color: '#FF9652',
                          fn: async () => {
                            this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`, false);
                          }
                        }
                      ]
                    }
                  } else {
                    console.log('8')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                                            {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    },
                        {
                          str: `分享二维码给共有人`,
                          color: '#FF9652',
                          fn: async () => {
                            if (this.formValidateFn()) {
                              this.saveHtcol();//保存合同字段
                              //pc下签字
                              if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                                await this.$loading.show();
                                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                  await this.$loading.hide();
                                  this.qianZiScan = true
                                  this.signType = 0
                                  this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                                })
                              }
                              else {
                                // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                                // 	//重庆移动端 
                                // 	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                                // 		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res1=>{})
                                // 	})
                                // }else{
                                await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                  await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                    await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                      this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                                    })
                                  })
                                })
                                // }
                              }
                            }
                          }
                        }
                      ]
                    }
                  }
                }
              }
            }
          }
          }
        }
        //抵押权转移 目前已登发起
        if (this.ywdy.hddy.hdczqllb == '抵押权' && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
          //20210117 第一次分享的时候 抵押人都可以分享给抵押权人 且不需要抵押人同意
          if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
            if (this.confirmData.isYD == '是') {
              if (this.confirmData.isFQR == '是') {
                if (this.confirmData.yd_qlrsfty == '同意') {
                  if (this.confirmData.jd_qlrsfty == '同意') {
                    console.log('0-0-9')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `提交管理部门审核`,
                          color: '#FF9652',
                          fn: async () => {
                            await this.$loading.show();
                            await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                              await this.$loading.hide();
                              await this.$confirm(`提交成功!`, [{
                                text: '知道了', onPress: async () => {
                                  await this.$bit.router.replace('/list_history');
                                }
                              }])
                            })
                          }
                        }
                      ]
                    }
                  } else {
                    console.log('0-9')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给${this.configName.jdStr}`,
                          color: '#FF9652',
                          fn: async () => {
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                          }
                        }
                      ]
                    }
                  }
                } else {
                  if (this.confirmData.ydQlrLen == 1) {
                    console.log('1-9')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给${this.configName.jdStr}`,
                          color: '#FF9652',
                          fn: async () => {
                            if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                this.qianZiScan = true
                                this.signType = 0
                                this.grType = { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }
                              })
                            } else {
                              // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                              // 	//重庆移动端 
                              // 	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res1=>{})
                              // }else{
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }).then(async res4 => {
                                  this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                                })
                              })
                              // }															
                            }
                          }
                        }
                      ]
                    }
                  } else {
                    if (this.confirmData.yd_brsfty == '同意') {
                      console.log('2-9')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
                          {
                            str: `分享二维码给共有人`,
                            color: '#FF9652',
                            fn: async () => {
                              this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                            }
                          }
                        ]
                      }
                    } else {
                      console.log('3-9')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
                          {
                            str: `分享二维码给共有人`,
                            color: '#FF9652',
                            fn: async () => {
                              if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                  this.qianZiScan = true
                                  this.signType = 0
                                  this.grType = { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }
                                })
                              } else {
                                // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                                // 	//重庆移动端 
                                // 	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'已登', qllb:'抵押权', grlb:'抵押人'}).then(async res1=>{})
                                // }else{
                                await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                  await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }).then(async res4 => {
                                    this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                                  })
                                })
                                // }																
                              }
                            }
                          }
                        ]
                      }
                    }
                  }
                }
              }
            }
          } else if (this.confirmData.isFQR == '是' && this.confirmData.isYD == '是') {
            if (this.confirmData.jdQlrLen == 0 || this.confirmData.jd_hasty != '是') {
              console.log('9')
              this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns: [
                    {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    },
                  {
                    str: `分享二维码给${this.configName.jdStr}`,
                    color: '#FF9652',
                    fn: async () => {
                      if (this.formValidateFn()) {
                            await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                              await this.$loading.hide();
                              // await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }).then(async res4 => {
                              //   this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                              // })
                               this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                            }).catch(async err => {
                              await this.$loading.hide();
                            })
                          })
                      }
                    }
                  }
                ]
              }
            }
          } else if (this.confirmData.isJD == '是') {
            if (this.confirmData.yd_qlrsfty == '同意') {
              if (this.confirmData.jd_qlrsfty == '同意') {
                if (this.confirmData.isJDXgr == '是') {
                  console.log('14')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `提交管理部门审核`,
                        color: '#FF9652',
                        fn: async () => {
                          if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                            if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                              this.qianZiScan = true
                              this.signType = 1
                            }
                            else {
                              // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                              // 	//重庆移动端 
                              // 	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=1).then(async res1=>{})
                              // }else{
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
                              // }	
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              } else {
                console.log('15')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    }
                  ]
                }
                if (this.confirmData.isJDXgr == '是') {
                  this.btnType.btns.push({
                    str: `分享二维码给${this.configName.ydStr}`,
                    color: '#FF9652',
                    fn: async () => {
                      if (this.formValidateFn()) {
                        if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                            this.qianZiScan = true
                            this.signType = 0
                            this.grType = { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }
                          })
                        }
                        else {
                          // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                          // 	//重庆移动端 
                          // 	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                          // 		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res1=>{})
                          // 	})
                          // }else{
                          await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                              await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }).then(async res4 => {
                                this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                              })
                            })
                          })
                          // }
                        }
                      }
                    }
                  })
                }
              }
            } else {
              if (this.confirmData.jd_qlrsfty == '同意') {
                if (this.confirmData.isJDXgr == '是') {
                  console.log('16')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `分享二维码给${this.configName.ydStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                        }
                      }
                    ]
                  }
                }
              } else {
                console.log('17')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            if(this.versionType.indexOf('北海')>=0 && this.ywdy.hddy.sjywmc.indexOf("存量房买卖抵")!=-1){
                            	await this.getHtFn();//预刷新合同
                            }
							await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    }
                  ]
                }
                if (this.confirmData.isJDXgr == '是') {
                  this.btnType.btns.push({
                    str: `分享二维码给${this.configName.ydStr}`,
                    color: '#FF9652',
                    fn: async () => {
                      if (this.formValidateFn()) {
                        if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1) {
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                            this.qianZiScan = true
                            this.signType = 0
                            this.grType = { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }
                          })
                        }
                        else {
                          // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                          // 	//重庆移动端 
                          // 	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                          // 		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'将登', qllb:'抵押权', grlb:'抵押权人'}).then(async res1=>{})
                          // 	})
                          // }else{
                          await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                              await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }).then(async res4 => {
                                this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                              })
                            })
                          })
                          // }	
                        }
                      }
                    }
                  })
                }
              }
            }
          } else if (this.confirmData.isFQR == '是' && this.confirmData.isJJr == '是') {
            //中介
            console.log('17-1')
            if (this.confirmData.jdQlrLen == 0) {
              this.btnType = {
                tip: `请确认以上信息,如实无误!`,
                btns: [
                  {
                    str: `分享二维码给${this.configName.jdStr}`,
                    color: '#FF9652',
                    fn: async () => {
                      this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`, false);
                    }
                  }
                ]
              }
            }
          }
        }
        //用益权转移 目前已登发起
        if (this.ywdy.hddy.hdczqllb == '用益权' && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
          if (this.confirmData.isFQR == '是' && this.confirmData.isYD == '是') {
            if (this.confirmData.yd_qlrsfty == '同意') {
              if (this.confirmData.jd_qlrsfty == '同意') {
                console.log('18')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `分享二维码给${this.configName.jdStr}`,
                      color: '#FF9652',
                      fn: async () => {
                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`, false);
                      }
                    },
                    {
                      str: `提交管理部门审核`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                          if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1) {
                            this.qianZiScan = true
                            this.signType = 1
                          }
                          else {
                            // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                            // 	//重庆移动端 
                            // 	await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=1).then(async res1=>{})
                            // }else{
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
                            // }
                          }
                        }
                      }
                    }
                  ]
                }
              } else {
                console.log('19')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `保存`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                      }
                    },
                    {
                      str: `分享二维码给${this.configName.jdStr}`,
                      color: '#FF9652',
                      fn: async () => {
                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`, false);
                      }
                    }
                  ]
                }
              }
            } else {
              if (this.confirmData.ydQlrLen == 1) {
                if (this.confirmData.yd_brsfty == '同意') {
                  console.log('20')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `保存`,
                        color: '#FF9652',
                        fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                        }
                      },
                      {
                        str: `分享二维码给${this.configName.jdStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`, false);
                        }
                      }
                    ]
                  }
                } else {
                  console.log('21')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `保存`,
                        color: '#FF9652',
                        fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
							await this.saveHtcol();//保存合同字段
							//更新合同
							await this.tabArr.forEach(val => {
							  if (val.indexOf('tab_htwh') != -1) {
							    if (this.$refs[val][0].init) {
							      this.$refs[val][0].init();
							    }
							  }
							});
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                        }
                      },
                      {
                        str: `分享二维码给${this.configName.jdStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          if (this.formValidateFn()) {
                            if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
								  await this.saveHtcol();//保存合同字段
								  //更新合同
								  await this.tabArr.forEach(val => {
								    if (val.indexOf('tab_htwh') != -1) {
								      if (this.$refs[val][0].init) {
								        this.$refs[val][0].init();
								      }
								    }
								  });
                                this.qianZiScan = true
                                this.signType = 0
                                this.grType = { sfyd: '已登', qllb: '用益权', grlb: '出租方' }
                              })
                            }
                            else {
                              // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                              // 	//重庆移动端 
                              // 	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                              // 		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'已登', qllb:'用益权', grlb:'出租方'}).then(async res1=>{})
                              // 	})
                              // }else{
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                  await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '用益权', grlb: '出租方' }).then(async res4 => {
									  await this.saveHtcol();//保存合同字段
									  //更新合同
									  await this.tabArr.forEach(val => {
									    if (val.indexOf('tab_htwh') != -1) {
									      if (this.$refs[val][0].init) {
									        this.$refs[val][0].init();
									      }
									    }
									  });
                                    this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`);
                                  })
                                })
                              })
                              // }
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              } else if (this.confirmData.ydQlrLen > 1) {
                if (this.confirmData.yd_brsfty == '同意') {
                  console.log('22')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `保存`,
                        color: '#FF9652',
                        fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                        }
                      },
                      {
                        str: `分享二维码给共有人`,
                        color: '#FF9652',
                        fn: async () => {
                          this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`, false);
                        }
                      }
                    ]
                  }
                } else {
                  console.log('23')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `保存`,
                        color: '#FF9652',
                        fn: async () => {
                        if (this.formValidateFn()) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            await this.$confirm('保存成功!', [{ text: '知道了' }]);
                          }).catch(async err => {
                            await this.$loading.hide();
                            await this.$confirm('保存失败!', [{ text: '知道了' }])
                          })
                        }
                        }
                      },
                      {
                        str: `分享二维码给共有人`,
                        color: '#FF9652',
                        fn: async () => {
                          if (this.formValidateFn()) {
                            if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                this.qianZiScan = true
                                this.signType = 0
                                this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                              })
                            }
                            else {
                              // if(this.$bit.deviceType!='PC'&&this.versionType.indexOf('重庆')!=-1){
                              // 	//重庆移动端 
                              // 	await this.$bit.saveFn(this.modulesData,this.ywdy.hddy,this.ywxh,this.ywbh).then(async res3=>{
                              // 		await this.$bit.bitFaceSignUpload(this.ywbh,this.ywdy.hddy,this.signType=0,this.grType={sfyd:'已登', qllb:'所有权', grlb:'出让方'}).then(async res1=>{})
                              // 	})
                              // }else{
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                  await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                    this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
                                  })
                                })
                              })
                              // }
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
        //限制权。。。暂无
        if (this.ywdy.hddy.hdczqllb == '限制权' && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {

        }

        //串案提示
        if (isCA && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh != '首活动') {
          this.btnType = {
            tip: '请买方继续完成抵押业务!',
            btns: []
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
                        await this.$bit.router.replace('/detail_clf', { ywbh: res.ywbh, ywxh: res.ywxh });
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
      //北海添加银行同意按钮
      if(this.versionType.indexOf('北海')>=0&&this.sfdyr == '是'&&this.ywdy.hddy.sjywmc!='存量房买卖抵(抵押)'){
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
          
          this.btnType.btns.push({
            str: `分享二维码给贷款银行`,
            color: '#FF9652',
            fn: async () => {
              if (this.formValidateFn()) {
                this.saveHtcol();//保存合同字段
                //pc下签字
                if (this.$bit.deviceType == 'PC' ) {
                  await this.$loading.show();
                  await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                    // await this.$loading.hide();
                    // this.qianZiScan = true
                    // this.signType = 0
                    // this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                    this.$bit.shareCodeFn(shareConfig5, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                  })
                }
                else {
                    await this.$loading.show();
                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                        await this.$loading.hide();
                        this.$bit.shareCodeFn(shareConfig5, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                    })
                }
              }
            }
          })
        }
        
       
      }



      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
        this.$refs.pageApplyzy.style.height = `calc(100% - ${btnHeight + 60}px)`;
        this.loadOnceFn();
      }, 0)
      this.$loading.hide();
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
            //10-19电子签名签章调用
            this.$bit.kaiqiDianZi(this.ywbh, this.ywdy)
            await this.$loading.hide();
            this.firstLoad = false;
          }
        }, 150)
      } else {
        this.hiddenLoadFn(false);
        this.firstLoad = false;
      }
    },
    async saveHtcol() {
      try {
        if (this.$refs['tab_htwh_0']) {
          this.$refs['tab_htwh_0'][0].saveHtNolog()
        }
      } catch (err) {

      }
    },
    //刷新
    async refreshFn() {
      await this.$loading.show();
      this.hiddenLoadFn(true);
      this.isLoad = true;
      await this.getDetailDataFn(async () => {
        await this.getRightHolderConfirmData(async () => {
          await this.getHtFn(async () => {
            await this.getZjlbFn(async () => {
              this.btnTypeFn();
            })
          })
        })
      })
    }
    //自动保存

  }
};
</script>
<style lang="scss" scoped>
.page-applyzy {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
}
.steper{
  height: 50px;
}
.page-bottom{
  padding-bottom: 60px !important;
}
</style>
