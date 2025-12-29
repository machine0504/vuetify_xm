<template>
  <div class="page-detail" ref="pageDetail" v-if="!isLoad">
    <!-- 滚动提示 -->
    <!-- <template v-if="ywdy.hddy.hdwzh=='首活动'&&ywdy.hddy.hdczqllb=='所有权'&&ywdy.hddy.hdbgdnr.indexOf('转移')!=-1">
			<notice ref="notice" text="温馨提示：提交管理部门受理后，请购房人再交款。"></notice>
			<div style="width:0;height: 21px;"></div>
		</template> -->
    <div ref="steper"
      v-if="versionType.indexOf('铜陵') >= 0 && (ywdy.hddy.sjywmc == '不动产在建工程抵押注销' || ywdy.hddy.sjywmc == '存量房转移（买卖）' || ywdy.hddy.sjywmc == '存量房抵押' || ywdy.hddy.sjywmc == '存量房最高额抵押' || ywdy.hddy.sjywmc == '存量房抵押变更' || ywdy.hddy.sjywmc == '居住权登记')"
      class='steper'>
      <bitstepper :ywdy="ywdy" :tlqzzt='tlqzzt' :stepperIndex="stepperIndex" :ywxlxh="modulesData.hd.ywxlxh">
      </bitstepper>
    </div>
    <v-tabs ref="bitTabs" v-model="tab" class="bit-tabs page-bottom" dark center-active :centered="false" :grow="false"
      :prev-icon="undefined" :next-icon="undefined" v-if="!qianZiScan">
      <!-- 2020-12-22 最新排序 -->
      <!-- 业务 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'hd'">
            <v-tab :href="`#tab_hd_${index}`" :key="'index_hd' + index">
              <span>{{ configName.group_hd_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_hd_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_hd_${index}`" :key="'index_hd' + index">
              <hd2 notitle :ref="`tab_hd_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh"
                :confirm="confirmData"></hd2>
            </v-tab-item>
          </template>
        </template>
      </template>
      <!-- 已登房 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'yd_f'">
            <v-tab :href="`#tab_yd_f_${index}`" :key="'index_yd_f' + index">
              <span>{{ configName.group_yd_f_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_yd_f_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_f_${index}`" :key="'index_yd_f' + index">
              <ydF2 notitle :ref="`tab_yd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy"
                :ywbh="ywbh" :confirm="confirmData"></ydF2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登房 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'jd_f'">
            <v-tab :href="`#tab_jd_f_${index}`" :key="'index_jd_f' + index">
              <span>{{ configName.group_jd_f_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_jd_f_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_f_${index}`" :key="'index_jd_f' + index">
              <jdF2 notitle :ref="`tab_jd_f_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy"
                :ywbh="ywbh" :confirm="confirmData"></jdF2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登权利 -->
      <!-- 首次抵押时，不显示此分组；二次抵押时，显示分组名称为：老抵押权。存量房抵押登记申请表v20201128-1 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template
            v-if="sort.module == 'yd_ql' && (ywdy.hddy.hdczqllb != '抵押权' || (ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '否'))">
            <v-tab :href="`#tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
              <span v-if="ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '否'">老抵押权</span>
              <span v-else>{{ configName.group_yd_ql_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_yd_ql_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_ql_${index}`" :key="'index_yd_ql' + index">
              <ydQl2 notitle :ref="`tab_yd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy"
                :ywbh="ywbh" :confirm="confirmData"></ydQl2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 已登人 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template v-if="sort.module == 'yd_gr'">
            <v-tab :href="`#tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
              <span>{{ configName.group_yd_gr_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_yd_gr_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_yd_gr_${index}`" :key="'index_yd_gr' + index">
              <ydGr2 notitle :ref="`tab_yd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy"
                :ywbh="ywbh" :confirm="confirmData"></ydGr2>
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
          <template
            v-if="(sort.module == 'jd_gr' && (modulesData.jd_gr.length > 0 || ywdy.hddy.sjywmc.indexOf('存量房主更名') != -1||ywdy.hddy.sjywmc.indexOf('存量房异议登记') != -1))">
            <v-tab :href="`#tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
              <span>{{ configName.group_jd_gr_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_jd_gr_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_gr_${index}`" :key="'index_jd_gr' + index">
              <jdGr2 notitle :ref="`tab_jd_gr_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy"
                :ywbh="ywbh" :confirm="confirmData"></jdGr2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 将登权利 -->
      <!-- 首次抵押时，显示分组名称为：抵押权；二次抵押时，显示分组名称为：新抵押权。 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-for="(sort, index) in pageConfig.sort">
          <template
            v-if="sort.module == 'jd_ql' && ((ywdy.hddy.hdczqllb == '所有权' && modulesData.jd_ql.syq.length > 0) || (ywdy.hddy.hdczqllb == '抵押权' && modulesData.jd_ql.dyq.length > 0) || (ywdy.hddy.hdczqllb == '用益权' && modulesData.jd_ql.yyq.length > 0) || (ywdy.hddy.hdczqllb == '限制权' && modulesData.jd_ql.xzq.length > 0))">
            <v-tab :href="`#tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
              <span v-if="ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '是'">抵押权</span>
              <span v-else-if="ywdy.hddy.hdczqllb == '抵押权' && $bit.isSCDYFn(modulesData) == '否'">新抵押权</span>
              <span v-else>{{ configName.group_jd_ql_name }}</span>
              <span class="bit-hidden">{{ initTabFn(`tab_jd_ql_${index}`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_jd_ql_${index}`" :key="'index_jd_ql' + index">
              <jdQl2 notitle :ref="`tab_jd_ql_${index}`" :title="sort.showName" :data="modulesData" :ywdy="ywdy"
                :ywbh="ywbh" :confirm="confirmData"></jdQl2>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 合同维护 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template>
          <template v-for="(ht, index) in htwh">
            <template v-if="(giveupzjtg) || (ht.mc != '自愿放弃资管确认书')">
              <v-tab :href="`#tab_htwh_${index}`" :key="'index_htwh' + index">
                <span>{{ ht.mc }}</span>
                <span class="bit-hidden">{{ initTabFn(`tab_htwh_${index}`) }}</span>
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
            <template v-if="(giveupzjtg) || (ht.mc != '自愿放弃资管确认书')">
              <v-tab :href="`#tab_htyl_${index}`" :key="'index_htyl' + index">
                <span>{{ ht.mc }}</span>
                <span class="bit-hidden">{{ initTabFn(`tab_htyl_${index}`) }}</span>
              </v-tab>
              <v-tab-item :value="`tab_htyl_${index}`" :key="'index_htyl' + index">
                <template v-if="ht.lj.indexOf('editContractCol') != -1">
                  <htcol :isComponent="true" :urlStr="ht.lj" :ref="`tab_htyl_${index}`"></htcol>
                </template>
                <template v-else-if="ht.lj.indexOf('editContract') != -1">
                  <htwh :isComponent="true" :urlStr="ht.lj"></htwh>
                </template>
                <template v-else>
                  <htyl :isComponent="true" :urlStr="ht.lj" :ywbh="ywbh"></htyl>
                </template>
              </v-tab-item>
            </template>
          </template>
        </template>
      </template>
      <!-- 土地出让金 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0 && false">
        <template
          v-if="ywdy.hddy.sjywmc.indexOf('注销') == -1 && ywdy.hddy.hdczqllb == '所有权' && ywdy.hddy.llywmc.indexOf('存量房') != -1 && versionType.indexOf('铜陵') != -1">
          <template>
            <v-tab :href="`#tab_crj_0`" :key="'index_crj0'">
              <span>土地出让金</span>
              <span class="bit-hidden">{{ initTabFn(`tab_crj_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_crj_0`" :key="'tab_crj_0'">
              <crj notitle :ref="`tab_crj_0`" title="土地出让金" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh"
                :confirm="confirmData"></crj>
            </v-tab-item>
          </template>
        </template>
      </template>
      <!-- 资金监管 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0 && !isywbl">
        <!-- 存量房抵押业务不展示资金托管页签 李祥 20211217 -->
        <template v-if="$bitconfig.showZJJG(ywdy.hddy, modulesData)">
          <template>
            <v-tab :href="`#tab_zjjg_0`" :key="'index_zjjg0'">
              <span>资金监管</span>
              <span class="bit-hidden">{{ initTabFn(`tab_zjjg_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_zjjg_0`" :key="'index_zjjg0'">
              <zjjg @giveup="giveupclick" notitle :ref="`tab_zjjg_0`" title="资金监管" :data="modulesData" :ywdy="ywdy"
                :ywbh="ywbh" :htwh="htwh" :htyl="htyl" :confirm="confirmData" :configName="configName"></zjjg>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 水电气 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template
          v-if="$bitconfig.showGH(ywdy.hddy) && modulesData.hd.ywxlxh && (modulesData.hd.ywxlxh != '92276' && ywxh != '92370'&&ywxh!='92400')">
          <template>
            <v-tab :href="`#tab_gh_0`">
              <span>联动过户</span>
              <span class="bit-hidden">{{ initTabFn(`tab_gh_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_gh_0`">
              <gh notitle :ref="`tab_gh_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"></gh>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- 上传资料 -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="zjlbData.length > 0">
          <template>
            <v-tab :href="`#tab_zjlb_0`">
              <span>上传资料</span>
              <span class="bit-hidden">{{ initTabFn(`tab_zjlb_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_zjlb_0`">
              <template v-if="ywdy.hddy.llywmc.indexOf('存量房转移') != -1 && versionType.indexOf('连云港') != -1">
                <div class="pa-2 paddingbox">
                  <span>资料下载：</span>
                  <div style='padding-top:10px'>
                    <v-btn color="primary" @click='exportWord(52175)'>夫妻约定</v-btn>
                    <v-btn style="margin-left: 10px;" color="primary" @click='exportWord(52181)'>婚姻状况声明书</v-btn>
                  </div>
                </div>
              </template>
              <up-load notitle :ywbh="ywbh" @dzqmqz="dzqmqz" :zjlbData="zjlbData" :data="modulesData"
                :uploadAble="ywdy.hddy.hdwzh == '首活动'" :confirm="confirmData"></up-load>
            </v-tab-item>
          </template>
        </template>
      </template>

      <!-- ems -->
      <template v-if="pageConfig && pageConfig.sort.length > 0">
        <template v-if="$bitconfig.showEMS(ywdy.hddy, confirmData) && modulesData.kdxx.length > 0">
          <template>
            <v-tab :href="`#tab_ems_0`">
              <span>EMS</span>
              <span class="bit-hidden">{{ initTabFn(`tab_ems_0`) }}</span>
            </v-tab>
            <v-tab-item :value="`tab_ems_0`">
              <ems notitle :ref="`tab_ems_0`" :data="modulesData" :ywdy="ywdy" :ywbh="ywbh" :confirm="confirmData"
                :configName="configName"></ems>
            </v-tab-item>
          </template>
        </template>
      </template>

    </v-tabs>

    <!-- 按钮 -->
    <scan :ywbh="$route.query.ywbh" :ywxh="$route.query.ywxh" v-if="qianZiScan" @closeSan="close" :grType="grType"
      :signType="signType" :confirm="confirmData"></scan>
    <btn v-show="versionType.indexOf('重庆') < 0" ref="btn" :btnType="btnType"></btn>
    <!-- 铜陵电子签字弹窗 -->
    <!-- rag弹窗 -->
    <v-dialog class='qzxx-box' v-model="showQzlj" style="height: 600px!important;overflow: hidden!important;"
      max-width="600">
      <v-card class='qzxx-box-content' max-width="600">
        <v-card-title>
          <span class="text-h6 font-weight-bold">签字链接</span>
        </v-card-title>
        <v-card-text>
          <span>请您确认与此业务相关所有人，如果有谁没有收到e签宝的短信而无法完成电子签署的，请将下面该人员对应的签字链接点“复制”按钮，或直接选全该链接复制下来，发给该人员（此签署网址需用浏览器打开）</span>
        </v-card-text>
        <v-card-text v-for='(item, index) in qzxx' :key="index + 'i'">
          <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
            <v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">姓名:</span></v-col>
            <v-col cols="7" class="text-right">{{ item.userName }}</v-col>
          </v-row>
          <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
            <v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">签字链接:</span></v-col>
            <v-col cols="7" class="text-right">
              <v-textarea solo name="input-7-4" label="Solo textarea" :value="item.signUrl"
                :id="'signUrl' + index"></v-textarea>
            </v-col>
          </v-row>
          <v-row style="margin-bottom:10px;" cols="12" align="start" justify="end" no-gutters>
            <v-col cols="5" class="text-left"><span style="font-weight: bold;color: #000;">操作:</span></v-col>
            <v-col cols="7" class="text-right"><v-btn color="green" class='qz-btn' @click="copy(index)">
                复制
              </v-btn></v-col>
          </v-row>
        </v-card-text>

      </v-card>
      <v-card>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn class="ml-1 l0" color="primary" @click="showQzlj = !showQzlj">
            关闭
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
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
import { updateContractContent, updateWdTb } from '@/pages/ctt/ht/edit-contract/update-contract-behind';
import notice from '@/components/notice/notice.vue';
export default {
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { bitstepper, hd2, jdGr2, jdQl2, jdF2, ydF2, ydGr2, ydQl2, btn, htcol, htwh, htyl, upLoad, ems, gh, zjjg, scan, crj },
  data() {
    return {
      allurl: '',
      tabArr: [],
      tab: '',
      updateWdTb,
      updateContractContent,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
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
      confirmDataResItems: [],
      //自愿放弃资金托管确认书
      giveupzjtg: false,

      //邢台需要校验是否房源发布
      isHouseInfo: false,
      dyzlData: {},

      //北海附件需要保存一个原始值
      fileInfo: [],
      sfzx: true,
      hasDy: false,

      qianZhangObj: {},
      QianZiZhuangTai: {},
      stepperIndex: 1,

      tlqzzt: '否',
      showQzlj: false,
      qzxx: [],
      sfdyr: '',

      //北海买卖抵押业务 只需要一个买方同意即可
      showDYsubmit: '',
      isywbl: false,
    };
  },
  async activated() {
    console.log('20240204测试')
    if (this.versionType.indexOf('铜陵') >= 0) {
      this.$eventBus.$on("dzqzqz", this.changeDzqz)
    }
    let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
    this.qianZiScan = false
    this.grInfo = grInfo;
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
    try { this.closeFn() } catch (e) { console.log(e) }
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
    async copy(index) {
      let id = 'signUrl' + index
      var copycode = document.getElementById(id);
      copycode.select(); // 选择对象
      document.execCommand("Copy"); // 执行浏览器复制命令
      this.$message.success("链接复制成功!");
    },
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
        this.isLoad = true;
        this.tabArr = [];

        await this.getYwdyFn(async () => {
          //铜陵
          //20221014 根据ywbh获取抵押信息 抵押直连
          if (this.ywdy.hddy.hdczqllb == '抵押权' && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && this.ywdy.hddy.hdwzh == '首活动') {
            this.dyzlData = await this.$http.post('/jgdzqz/dyzlQz', { ywbh: this.ywbh }, { bitload: false });
            console.log(this.dyzlData)
          }

          //北海添加存量房判断
          if (((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）')) && this.versionType.indexOf('北海') >= 0) {
            let zxjy = await this.$http.get('/validate/validate/is/delete?ywbh=' + this.ywbh)
            this.sfzx = zxjy.isPass
          }
          //铜陵添加签章签字流程
          await this.newQianZiZhang(async () => {
            await this.getPageConfigFn(async () => {
              await this.getDetailDataFn(async () => {
                await this.btnShowPass()
                await this.getRightHolderConfirmData(async () => {
                  await this.getHtFn(async () => {
                    await this.getZjlbFn(async () => {
                      await this.btnTypeFn();
                    });
                  })
                });
              })
            })
          })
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
    //铜陵添加签章签字流程
    async newQianZiZhang(callback) {
      //铜陵签字状态
      if (this.versionType.indexOf('铜陵') >= 0) {
        let qzqz = await this.$http.post('/jgdzqz/hqywqzzt', { ywbh: this.ywbh })
        if (qzqz && (qzqz.ywsfxyqz == '是' || qzqz.ywsfxyqz == '远程签名')) {
          this.tlqzzt = '是'
        }
        if (qzqz.ywsfxyqz == undefined) {
          this.tlqzzt = '未开始'
        }
      }
      if (this.versionType.indexOf('铜陵') < 0 || this.tlqzzt != '是') {
        if (callback) {
          callback()
        }
        return false
      }
      let qianzhang = await this.$http.post('/adiAllPost/dsj-dzyq-getSignTask', { ywbh: this.ywbh })
      let qianzhangdata = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus', { ywbh: this.ywbh })
      if (qianzhang.isExist && qianzhangdata.type == 'fail') {
        if (qianzhang.signData.isFinish) {
          await this.$http.post('/jgdzqz/tldzqzxz', { ywbh: this.$route.query.ywbh }, { bitload: false })
          await this.$http.post('/jgdzqz/update/data', { ywbh: this.$route.query.ywbh })
        }
      }
      this.qianZhangObj = await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus', { ywbh: this.ywbh })
      if (this.qianZhangObj.status == '2') {
        let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask', { ywbh: this.ywbh }),
        this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus', { ywbh: this.ywbh })])
        if (resArr[0].isExist && resArr[1].type == 'fail') {
          if (resArr[0].signData.isFinish) {
            await this.$http.post('/jgdzqz/tldzqzxz', { ywbh: this.$route.query.ywbh }, { bitload: false })
            await this.$http.post('/jgdzqz/update/updateGrKey', { ywbh: this.$route.query.ywbh })
          }
        }
        this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus', { ywbh: this.ywbh })
      }
      if (callback) {
        callback()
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
          console.log(125452, res)
          this.configName = this.$bit.returnConfigNameFn(this.pageConfig, this.ywdy.hddy);
          console.log(1111, this.configName)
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
          this.confirmDataResItems = res.items;

          res.items.forEach(item => {
            //北海租赁备案业务出现分享二维码给贷款银行-这里解决此问题
            if (item.sfdyr && item.sfdyr == '是' && (this.ywdy.hddy.sjywmc != '房屋租赁备案' && this.ywdy.hddy.sjywmc != '房屋租赁备案注销')) {
              if (item.qlrsfty != '同意')
                this.sfdyr = '是'
            }
            //北海只要有一个抵押人同意了 就可以让银行进行提交
            if (item.sfyd == '已登') {
              this.showDYsubmit = '是'
            }
          })
          this.confirmData = this.$bit.confirmDataFn(res, this.modulesData, this.ywdy.hddy);
          //添加北海删除业务的判断 删除业务时需要所有人同意 当只有操作者为撤件同意时不动原有流程
          if (this.versionType.indexOf('北海') >= 0 && this.confirmData.isFQR == '是' && this.grInfo.dwinfo.dwlb == '有房家庭') {
            this.confirmDataResItems.forEach(item => {
              if (item.grqch == this.grInfo.grqch && item.qlrsfty == '撤件同意') {
                item.qlrsfty = '同意'
              }
            })
            this.confirmData = this.$bit.confirmDataFn(res, this.modulesData, this.ywdy.hddy);
          }
          console.log(this.confirmData)
          if (this.$bit.canEditJDFn(this.modulesData, this.confirmData) || this.$bit.canEditYDFn(this.modulesData, this.confirmData) || this.$bit.canEditFn(this.modulesData, this.confirmData, this.ywdy)) {
            console.log(123123)
            this.modulesData = this.$bit.initKDXXFn(this.modulesData);
          }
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
        console.log(956, this.modulesData)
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
      //莫可衡20220517-003,获取监管子账户后，合同的所有内容都不允许进行更改；
      if (this.versionType.indexOf('北海') != -1 && this.modulesData.zjjg && this.modulesData.zjjg.jgzzh != "" && this.ywdy.hddy.sjywmc.indexOf('租赁备案') == -1) {
        sfkbj = 0;
      }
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
    changeDzqz(e) {
      if (e == '是' || e == '远程签名') {
        this.$loading.show()
        this.newQianZiZhang(() => {
          this.tlqzzt = '是'
          this.btnTypeFn();
        })

      }
      if (e == '否') {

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
        console.log(103, this.modulesData)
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
        config3: this.ywdy.hddy.sjywmc=='房屋租赁备案注销'?`请出租方或承租方使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`:`请${this.configName.ydStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`, 
        config4: `业务类型:${this.ywdy.hddy.sjywmc}`
      }
      let isCA = (this.ywdy.hddy.hdjgx && this.ywdy.hddy.hdjgx == '串案' && this.modulesData.sfcjdyyw == '是') ? true : false;

      if (this.ywdy.hddy.sjywmc == '存量房国有建设用地使用权及房屋所有权注销登记') {
        this.confirmData.jd_qlrsfty = '同意'
        if (this.confirmData.ydQlrLen == 1) {
          this.confirmData.yd_qlrsfty = '同意'
        }
      }
      if (this.versionType.indexOf('邢台') >= 0 && this.ywdy.hddy.sjywmc == '存量房抵押') {
        this.modulesData.yd_gr.forEach(item => {
          if (item.zjhm == this.grInfo.zjhm && item.grqch == this.grInfo.grqch) {
            this.confirmData.isYD = '是'
          }
          if (item.zjhm == this.grInfo.dwinfo.zjhm && item.grqch == this.grInfo.dwinfo.dwqch) {
            this.confirmData.isYD = '是'
          }
        })

      }

      console.log('同意状态:', this.confirmData)
      //补证换证
      if (this.ywdy.hddy.sjywmc.indexOf('补证换证') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
        this.btnType = {
          tip: `请确认以上信息,如实无误!`,
          btns: [
            {
              str: `提交管理部门审核`,
              color: '#FF9652',
              fn: async () => {

                if (this.formValidateFn()) {
                  if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                    await this.$loading.show();
                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                      await this.$loading.hide();
                      this.qianZiScan = true
                      this.signType = 1
                      this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                    })
                  } else {
                    await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                      await this.$loading.show();
                      //更新輸出
                      await updateWdTb(this.ywbh);
                      await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                        await this.$loading.hide();
                        await this.$confirm(`提交成功!`, [{
                          text: '知道了', onPress: async () => {
                            await this.$bit.router.replace('/list_history');
                          }
                        }])
                      })
                    })
                  }
                }
              }
            }
          ]
        }
      }
      if (this.ywdy.hddy.sjywmc.indexOf('不动产在建工程抵押注销') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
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
                  if (this.$bit.deviceType == 'PC') {
                    await this.$loading.show();
                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                      await this.$loading.hide();
                      this.qianZiScan = true
                      this.signType = 1
                      this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                    })
                  } else {
                    await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                      await this.$loading.show();
                      //更新輸出
                      await updateWdTb(this.ywbh);
                      await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                        await this.$loading.hide();
                        await this.$confirm(`提交成功!`, [{
                          text: '知道了', onPress: async () => {
                            await this.$bit.router.replace('/list_history');
                          }
                        }])
                      })
                    })
                  }
                }
              }
            }
          ]
        }
      }
      // 存量房
      if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1) {
        //所有权转移
        if (this.ywdy.hddy.hdczqllb == '所有权' && (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 || this.ywdy.hddy.hdbgdnr == '交易登记-注销' || this.ywdy.hddy.hdbgdnr == '交易登记-更物') && this.ywdy.hddy.hdmc == '申请' && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
          //注销
          if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
            if (this.confirmData.isFQR == '是' && this.confirmData.isStaff == '是') {
              if (this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意') {
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `提交管理部门审核`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.versionType.indexOf('北海') != -1) {
                          let flag = true
                          this.zjlbData.forEach(item => {
                            if (item.wjmc.indexOf('身份证') != -1) {
                              if (item.uploadList.length < 1) {
                                this.$message.error('请上传身份证！')
                                flag = false
                              }
                            }
                          })
                          if (!flag) {
                            return
                          }
                        }
                        await this.$loading.show();
                        //更新輸出
                        await updateWdTb(this.ywbh);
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
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `分享二维码给${this.configName.ydStr}`,
                      color: '#FF9652',
                      fn: async () => {
                        await this.$loading.show();
                        await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                          await this.$loading.hide();
                          this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                        }).catch(async err => {
                          await this.$loading.hide();
                        })
                      }
                    },
                    {
                      str: `分享二维码给${this.configName.jdStr}`,
                      color: '#FF9652',
                      fn: async () => {
                        await this.$loading.show();
                        await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                          await this.$loading.hide();
                          this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                        }).catch(async err => {
                          await this.$loading.hide();
                        })
                      }
                    }
                  ]
                }
              }
            }
            else if (this.confirmData.isFQR == '是') {
              if (this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意') {
                console.log('0-0-0')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `提交管理部门审核`,
                      color: '#FF9652',
                      fn: async () => {
                        await this.$loading.show();
                        //更新輸出
                        await updateWdTb(this.ywbh);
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
              } else if (this.confirmData.isYD == '是' || this.confirmData.yddlr == '是') {
                if (this.confirmData.yd_qlrsfty == '同意') {
                  console.log('0-1-0')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `分享二维码给${this.configName.jdStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                          }).catch(async err => {
                            await this.$loading.hide();
                          })
                        }
                      }
                    ]
                  }
                } else {
                  if (this.confirmData.yd_brsfty == '同意') {
                    console.log('0-1-1')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给共有人`,
                          color: '#FF9652',
                          fn: async () => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                              await this.$loading.hide();
                              this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                            }).catch(async err => {
                              await this.$loading.hide();
                            })
                          }
                        }
                      ]
                    }
                  } else {
                    if (this.confirmData.ydQlrLen == 1) {
                      console.log('0-1-2')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
                          {
                            str: `分享二维码给${this.configName.jdStr}`,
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
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    } else {
                      console.log('0-1-3')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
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
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    }
                  }
                }
              } else if (this.confirmData.isJD == '是' || this.confirmData.jddlr == '是') {
                if (this.confirmData.jd_qlrsfty == '同意') {
                  console.log('0-2-0')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `分享二维码给${this.configName.ydStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                          }).catch(async err => {
                            await this.$loading.hide();
                          })
                        }
                      }
                    ]
                  }
                } else {
                  if (this.confirmData.jd_brsfty == '同意') {
                    console.log('0-2-1')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给共有人`,
                          color: '#FF9652',
                          fn: async () => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                              await this.$loading.hide();
                              this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                            }).catch(async err => {
                              await this.$loading.hide();
                            })
                          }
                        }
                      ]
                    }
                  } else {
                    if (this.confirmData.jdQlrLen == 1) {
                      console.log('0-2-2')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
                          {
                            str: `分享二维码给${this.configName.ydStr}`,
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
                                    this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
                                  })
                                }
                                else {
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    } else {
                      console.log('0-2-3')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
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
                                    this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
                                  })
                                }
                                else {
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    }
                  }
                }
              } else {
                console.log('0-3-0')
              }

            }
          }
          else if (this.ywdy.hddy.sjywmc.indexOf('存量房主更物') != -1 || this.ywdy.hddy.sjywmc.indexOf('存量房主更名') != -1 || this.ywdy.hddy.sjywmc.indexOf('存量房异议登记') != -1) {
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
                        await this.$loading.show();
                        await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                          await this.$loading.hide();
                          this.qianZiScan = true
                          this.signType = 1
                          this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                        })

                      }
                      else {
                        await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                          await this.$loading.show();
                          //更新輸出
                          await updateWdTb(this.ywbh);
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
          else if (this.confirmData.isFQR == '是') {
            //判决
            if (this.modulesData.hd.ywxlxh == '17819' || this.modulesData.hd.ywxlxh == '18283' || this.modulesData.hd.ywxlxh == '18200' || this.modulesData.hd.ywxlxh == '92276') {
              if (isCA) {
                //目前串案 就只有买卖抵 买方分享二维码给银行
                console.log('3-111')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `分享二维码给${this.configName.jdStr}`,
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
                              this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
                            })
                          } else {
                            await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                              await this.$loading.show();
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
                                  await this.$loading.hide();
                                  this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
                                })
                              })
                            })
                          }
                        }

                      }
                    },
                    {
                      str: `下一步`,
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
                              this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
                            })
                          } else {
                            await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                              await this.$loading.show();
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
                                  await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                                    await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
                                      console.log('下手信息:', res);
                                      await this.$loading.hide();
                                      await this.$confirm('提交成功,请继续完成抵押业务!', [{
                                        text: '知道了', onPress: async () => {
                                          this.$bit.router.back();
                                        }
                                      }])
                                    });
                                  })
                                })
                              })
                            })
                          }
                        }
                      }
                    }
                  ]
                }
              } else {
                console.log('3-2222')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `分享二维码给${this.configName.jdStr}`,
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
                              this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
                            })
                          } else {
                            await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                              await this.$loading.show();
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
                                  await this.$loading.hide();
                                  this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
                                })
                              })
                            })
                          }
                        }
                      }
                    },
                    {
                      str: `提交管理部门审核`,
                      color: '#FF9652',
                      fn: async () => {
                        if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                          this.saveHtcol();//保存合同字段
                          //pc下签字
                          if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                              await this.$loading.hide();
                              this.qianZiScan = true
                              this.signType = 0
                              this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
                            })
                          } else {
                            await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                              await this.$loading.show();
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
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
                              })
                            })
                          }
                        }
                      }
                    }
                  ]
                }
              }
            } else if (this.confirmData.yd_qlrsfty == '同意') {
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
                            //更新輸出
                            await updateWdTb(this.ywbh);
                            await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                              await this.$api.getXSYWBH({ ywbh: this.ywbh }).then(async res => {
                                console.log('下手信息:', res);
                                await this.$loading.hide();
                                await this.$confirm('提交成功,请买方继续完成抵押业务!', [{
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
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$loading.show();
                                //更新輸出
                                await updateWdTb(this.ywbh);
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
                  console.log('确认一下是这个按钮')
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
                              if (this.versionType.indexOf('北海') >= 0 && this.ywdy.hddy.sjywmc.indexOf("存量房买卖抵") != -1) {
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
                            } else {
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$loading.show();
                                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                  await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                    await this.$loading.hide();
                                    this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`);
                                  })
                                })
                              })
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
                  //铜陵继承业务
                  if (this.modulesData.hd.ywxlxh == '92276' && this.versionType.indexOf('铜陵') != -1) {
                    console.log('xxxxx-xxxxx')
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
                            if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                              if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                                this.qianZiScan = true
                                this.signType = 1
                              }
                              else {
                                await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                  await this.$loading.show();
                                  //更新輸出
                                  await updateWdTb(this.ywbh);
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
                                await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                  await this.$loading.show();
                                  await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                    await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                      await this.$loading.hide();
                                      this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_syq`);
                                    })
                                  })
                                })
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

        //抵起押权转移
        if (this.ywdy.hddy.hdczqllb == '抵押权' && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
          //20210117 第一次分享的时候 抵押人都可以分享给抵押权人 且不需要抵押人同意
          console.log(8995556665, this.confirmData)
          if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
            if (this.confirmData.isFQR == '是') {
              if (this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意') {
                console.log('0-0-0')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `提交管理部门审核`,
                      color: '#FF9652',
                      fn: async () => {
                        await this.$loading.show();
                        //更新輸出
                        await updateWdTb(this.ywbh);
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
              } else if (this.confirmData.isYD == '是') {
                if (this.confirmData.yd_qlrsfty == '同意') {
                  console.log('0-1-0')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `分享二维码给${this.configName.jdStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                          }).catch(async err => {
                            await this.$loading.hide();
                          })
                        }
                      }
                    ]
                  }
                } else {
                  if (this.confirmData.yd_brsfty == '同意') {
                    console.log('0-1-1')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给共有人`,
                          color: '#FF9652',
                          fn: async () => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                              await this.$loading.hide();
                              this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                            }).catch(async err => {
                              await this.$loading.hide();
                            })
                          }
                        }
                      ]
                    }
                  } else {
                    if (this.confirmData.ydQlrLen == 1) {
                      console.log('0-1-2')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
                          {
                            str: `分享二维码给${this.configName.jdStr}`,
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
                                    this.grType = { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }
                                  })
                                }
                                else {
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    } else {
                      console.log('0-1-3')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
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
                                    this.grType = { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }
                                  })
                                }
                                else {
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    }
                  }
                }
              } else if (this.confirmData.isJD == '是') {
                if (this.confirmData.jd_qlrsfty == '同意') {
                  console.log('0-2-0')
                  this.btnType = {
                    tip: `请确认以上信息,如实无误!`,
                    btns: [
                      {
                        str: `分享二维码给${this.configName.ydStr}`,
                        color: '#FF9652',
                        fn: async () => {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                            await this.$loading.hide();
                            this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                          }).catch(async err => {
                            await this.$loading.hide();
                          })
                        }
                      }
                    ]
                  }
                } else {
                  if (this.confirmData.jd_brsfty == '同意') {
                    console.log('0-2-1')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `分享二维码给共有人`,
                          color: '#FF9652',
                          fn: async () => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                              await this.$loading.hide();
                              this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                            }).catch(async err => {
                              await this.$loading.hide();
                            })
                          }
                        }
                      ]
                    }
                  } else {
                    if (this.confirmData.jdQlrLen == 1) {
                      console.log('0-2-2')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
                          {
                            str: `分享二维码给${this.configName.ydStr}`,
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
                                    this.grType = { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }
                                  })
                                }
                                else {
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    } else {
                      console.log('0-2-3')
                      this.btnType = {
                        tip: `请确认以上信息,如实无误!`,
                        btns: [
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
                                    this.grType = { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }
                                  })
                                }
                                else {
                                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                    await this.$loading.show();
                                    await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                      await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }).then(async res4 => {
                                        await this.$loading.hide();
                                        this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                                      })
                                    })
                                  })
                                }
                              }
                            }
                          }
                        ]
                      }
                    }
                  }
                }
              } else {
                console.log('0-3-0')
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
                    //测试位置
                    str: `分享二维码给${this.configName.jdStr}`,
                    color: '#FF9652',
                    fn: async () => {
                      if (this.formValidateFn()) {
                        let validateJe = false
                        try {
                          console.log(this.modulesData.yd_ql.syq[0].sfkje > this.modulesData.zjjg.zzhye)
                          if (this.modulesData.yd_ql.syq[0].sfkje > this.modulesData.zjjg.zzhye) {
                            validateJe = true
                          }
                        } catch (error) {
                          validateJe = true
                        }
                        if (validateJe && this.versionType.indexOf('北海') >= 0) {
                          this.$message.error('请等待首付款足额到账!')
                          return false
                        }
                        await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                            await this.$loading.hide();
                            // await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }).then(async res4 => {
                            //   this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                            // })
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`, false);
                          }).catch(async err => {
                            await this.$loading.hide();
                          })
                        })
                        // await this.$loading.show();
                        // await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                        //   await this.$loading.hide();
                        //   this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_dyq`);
                        // }).catch(async err => {
                        //   await this.$loading.hide();
                        // })
                      }
                    }
                  }
                ]
              }
            } else {
              if (this.ywxh && this.ywxh == '92140' && this.versionType.indexOf('铜陵') != -1) {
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
                            await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                              await this.$loading.show();
                              //更新輸出
                              await updateWdTb(this.ywbh);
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
            }
          } else if (this.confirmData.isJD == '是') {
            if (this.confirmData.yd_qlrsfty == '同意') {
              if (this.confirmData.jd_qlrsfty == '同意') {
                if (this.confirmData.isJDXgr == '是' || (this.ywxh && this.ywxh == '92140' && this.versionType.indexOf('铜陵') != -1)) {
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
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$loading.show();
                                //更新輸出
                                await updateWdTb(this.ywbh);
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
                if (this.confirmData.isJDXgr == '是' || (this.ywxh && this.ywxh == '92140' && this.versionType.indexOf('铜陵') != -1)) {
                  this.btnType.btns.push({
                    str: `分享二维码给${this.configName.ydStr}`,
                    color: '#FF9652',
                    fn: async () => {
                      if (this.formValidateFn()) {
                        if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                            await this.$loading.hide();
                            this.qianZiScan = true
                            this.signType = 0
                            this.grType = { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }
                          })
                        }
                        else {
                          await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                              await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }).then(async res4 => {
                                await this.$loading.hide();
                                this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                              })
                            })
                          })
                        }
                      }
                    }
                  })
                }
              }
            } else {
              if (this.confirmData.jd_qlrsfty == '同意') {
                if (this.confirmData.isJDXgr == '是' || (this.ywxh && this.ywxh == '92140' && this.versionType.indexOf('铜陵') != -1)) {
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
                            if (this.versionType.indexOf('北海') >= 0 && this.ywdy.hddy.sjywmc.indexOf("存量房买卖抵") != -1) {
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
                        if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                            await this.$loading.hide();
                            this.qianZiScan = true
                            this.signType = 0
                            this.grType = { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }
                          })
                        }
                        else {
                          await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                              await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '抵押权', grlb: '抵押权人' }).then(async res4 => {
                                await this.$loading.hide();
                                this.$bit.shareCodeFn(shareConfig3, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_dyq`);
                              })
                            })
                          })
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
        //用益权注销 将登/将登代理人同意并签字
        if (this.ywdy.hddy.hdczqllb == '用益权' && this.ywdy.hddy.sjywmc.indexOf('注销') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
          if (this.confirmData.isJD == '是' || this.confirmData.jddlr == '是') {
            if (this.confirmData.jd_qlrsfty == '同意' || this.confirmData.jd_hasty == '是') {
              if (this.confirmData.yd_qlrsfty == '同意' || this.confirmData.yd_hasty == '是') {
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `分享二维码给出租方`,
                      color: '#FF9652',
                      fn: async () => {
                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`, false);
                      }
                    },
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
              } else {
                console.log('18')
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
                      str: `分享二维码给出租方`,
                      color: '#FF9652',
                      fn: async () => {
                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`, false);
                      }
                    }
                  ]
                }
              }
            } else {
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
                    str: `分享二维码给出租方`,
                    color: '#FF9652',
                    fn: async () => {
                      if (this.formValidateFn()) {
                        if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                            await this.$loading.hide();
                            this.qianZiScan = true
                            this.signType = 0
                            this.grType = { sfyd: '将登', qllb: '用益权', grlb: '受让方' }
                          })
                        }
                        else {
                          await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                              await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '用益权', grlb: '受让方' }).then(async res4 => {
                                await this.$loading.hide();
                                this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
                              })
                            })
                          })
                        }
                      }
                    }
                  }
                ]
              }
            }
          } else {
            if (this.confirmData.yd_qlrsfty == '同意' || this.confirmData.yd_hasty == '是') {
              if (this.confirmData.jd_qlrsfty == '同意' || this.confirmData.jd_hasty == '是') {
                console.log('18')
                this.btnType = {
                  tip: `请确认以上信息,如实无误!`,
                  btns: [
                    {
                      str: `分享二维码给承租方`,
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
                      str: `分享二维码给承租方`,
                      color: '#FF9652',
                      fn: async () => {
                        this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`, false);
                      }
                    }
                  ]
                }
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
                    str: `分享二维码给承租方`,
                    color: '#FF9652',
                    fn: async () => {
                      if (this.formValidateFn()) {
                        if (this.$bit.deviceType == 'PC' && this.versionType.indexOf('重庆') == -1 && this.versionType.indexOf('邢台') == -1) {
                          await this.$loading.show();
                          await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                            await this.$loading.hide();
                            this.qianZiScan = true
                            this.signType = 0
                            this.grType = { sfyd: '已登', qllb: '用益权', grlb: '出让方' }
                          })
                        }
                        else {
                          await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                            await this.$loading.show();
                            await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                              await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '用益权', grlb: '出让方' }).then(async res4 => {
                                await this.$loading.hide();
                                this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
                              })
                            })
                          })
                        }
                      }
                    }
                  }
                ]
              }
            }
          }
        }
        //用益权转移 目前已登发起
        if (this.ywdy.hddy.hdczqllb == '用益权' && (this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1&&this.ywdy.hddy.sjywmc.indexOf('注销') == -1) && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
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
                              await this.$loading.show();
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                await this.$loading.hide();
                                this.qianZiScan = true
                                this.signType = 0
                                this.grType = { sfyd: '已登', qllb: '用益权', grlb: '出租方' }
                              })
                            }
                            else {
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$loading.show();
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
                                    await this.$loading.hide();
                                    this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_yyq`);
                                  })
                                })
                              })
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
                              await this.$loading.show();
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                await this.$loading.hide();
                                this.qianZiScan = true
                                this.signType = 0
                                this.grType = { sfyd: '已登', qllb: '所有权', grlb: '出让方' }
                              })
                            }
                            else {
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$loading.show();
                                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                  await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '所有权', grlb: '出让方' }).then(async res4 => {
                                    await this.$loading.hide();
                                    this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=yd_yyq`);
                                  })
                                })
                              })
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

        //撤件
        let isRevoke = false;
        for (let i = 0; i < this.confirmDataResItems.length; i++) {
          let _item = this.confirmDataResItems[i];
          if (_item.qllb === this.ywdy.hddy.hdczqllb) {
            if (_item.qlrsfty === '撤件同意' && this.versionType.indexOf('北海') < 0) {
              isRevoke = true;
              break;
            }
          }
        }
        let sfyd = '', qllb = '', grlb = '';
        if (this.ywdy.hddy.hdczqllb == '所有权') {
          qllb = '所有权';
          if (this.confirmData.isYD == '是') {
            sfyd += '已登';
            grlb += '转出方';
          }
          if (this.confirmData.isJD == '是') {
            sfyd += '将登';
            grlb += '转入方';
          }
        } else if (this.ywdy.hddy.hdczqllb == '抵押权') {
          qllb = '抵押权';
          if (this.confirmData.isYD == '是') {
            sfyd += '已登';
            grlb += '抵押人';
          }
          if (this.confirmData.isJD == '是') {
            sfyd += '将登';
            grlb += '抵押权人';
          }
        } else if (this.ywdy.hddy.hdczqllb == '用益权') {
          qllb = '用益权';
          if (this.confirmData.isYD == '是') {
            sfyd += '已登';
            grlb += '出租方';
          }
          if (this.confirmData.isJD == '是') {
            sfyd += '将登';
            grlb += '承租方';
          }
        } else if (this.ywdy.hddy.hdczqllb == '限制权') {
          qllb = '限制权';
          if (this.confirmData.isYD == '是') {
            sfyd += '已登';
            grlb += '被限制方';
          }
          if (this.confirmData.isJD == '是') {
            sfyd += '将登';
            grlb += '限制方';
          }
        }
        let revokeShareObj = {
          config1: '坐落:',
          config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
          config11: '业务编号:',
          config22: this.ywbh,
          config3: `请${this.configName.ydStr}/${this.configName.jdStr}使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`
        }
        if (isRevoke || (this.$route.query.type && this.$route.query.type === 'revoke')) {
          this.modulesData.hd.type = 'revoke';
          let lcArr = ['申请', '受理', '交款', '审批'];
          if (lcArr.indexOf(this.ywdy.hddy.hdmc) != -1 && lcArr.indexOf(this.modulesData.hd.hdmc) != -1) {
            if (this.confirmData.isFQR == '是') {
              this.btnType = {
                tip: '申请撤件将重置申请人确认状态!',
                btns: [
                  {
                    str: `申请撤件`,
                    color: '#FF9652',
                    fn: async () => {
                      await this.$loading.show();
                      await this.$bit.ywConfirm(this.ywbh, { sfty: '撤件同意', sfyd, qllb, grlb }).then(async res1 => {
                        await this.$bit.revokeFn(this.ywbh, this.ywxh, this.ywdy.hddy, this.confirmData.isFQR, revokeShareObj).then(async res => {
                          await this.$loading.hide();
                          console.log('撤件结果:', res);
                          await this.$bit.router.back();
                        });
                      })
                    }
                  },
                ]
              }
            } else if (this.confirmData.isFQR != '是') {
              this.btnType = {
                tip: '申请人已申请撤件!',
                btns: [
                  {
                    str: `不同意`,
                    color: 'error',
                    fn: async () => {
                      await this.$loading.show();
                      await this.$bit.ywConfirm(this.ywbh, { sfty: '撤件不同意', sfyd, qllb, grlb }).then(async res1 => {
                        await this.$loading.hide();
                        await this.$confirm('意见提交成功!', [{
                          text: '知道了', onPress: async () => {
                            await this.$bit.router.back();
                          }
                        }])
                      })
                    }
                  },
                  {
                    str: `同意`,
                    color: 'primary',
                    fn: async () => {
                      await this.$loading.show();
                      await this.$bit.ywConfirm(this.ywbh, { sfty: '撤件同意', sfyd, qllb, grlb }).then(async res1 => {
                        await this.$bit.revokeFn(this.ywbh, this.ywxh, this.ywdy.hddy, this.confirmData.isFQR, revokeShareObj).then(async res => {
                          await this.$loading.hide();
                          console.log('撤件结果:', res);
                          await this.$bit.router.back();
                        })
                      })
                    }
                  }
                ]
              }
            }
          }
        }

      }
      //这里添加邢台存量房 房屋未完成房源发布则不允许保存数据
      if (this.ywdy.hddy.llywmc.indexOf('存量房') != -1 &&
        !this.isHouseInfo &&
        this.versionType.indexOf('邢台') >= 0 &&
        this.ywdy.hddy.hdwzh == '首活动' &&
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

      //20221014 抵押直连
      //dyzlFlag 是否直连 0 1
      //dyzlAndDyqrQzwc 抵押权人是否签字完成 0 1
      //dyzlAndDyrQzwc 抵押人是否签字完成 0 1
      if (this.dyzlData.dyzlFlag && this.ywdy.hddy.hdczqllb == '抵押权' && this.ywdy.hddy.hdbgdnr.indexOf('转移') != -1 && this.ywdy.hddy.hdwzh == '首活动' && this.modulesData.hd.hdwzh == '首活动') {
        if (this.dyzlData.dyzlFlag == 1) {
          if (this.confirmData.isYD == '是' || this.confirmData.isFQR == '是') {
            if (this.dyzlData.dyzlAndDyqrQzwc == 1) {
              if (this.dyzlData.dyzlAndDyrQzwc != 1) {
                if (this.confirmData.yd_qlrsfty == '同意') {
                  console.log('dyzl-1')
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
                          // await this.$loading.show();
                          // await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                          //   await this.$loading.hide();
                          //   await this.$confirm(`提交成功!`, [{
                          //     text: '知道了', onPress: async () => {
                          //       await this.$bit.router.replace('/list_history');
                          //     }
                          //   }])
                          // })
                        }
                      }
                    ]
                  }
                } else {
                  if (this.confirmData.yd_brsfty == '同意') {
                    console.log('dyzl-2')
                    this.btnType = {
                      tip: `请等待共有人同意并签字!`,
                      btns: [

                      ]
                    }
                  } else {
                    console.log('dyzl-3')
                    this.btnType = {
                      tip: `请确认以上信息,如实无误!`,
                      btns: [
                        {
                          str: `同意并签字`,
                          color: '#FF9652',
                          fn: async () => {
                            if (this.$bit.deviceType == 'PC' && !this.isXingTai) {
                              await this.$loading.show();
                              await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                                await this.$loading.hide();
                                this.qianZiScan = true
                                this.signType = 0
                                this.grType = { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }
                              })
                            } else {
                              await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                                await this.$loading.show();
                                await this.$bit.ywConfirm(this.ywbh, { sfyd: '已登', qllb: '抵押权', grlb: '抵押人' }).then(async res4 => {
                                  await this.$loading.hide();
                                  await this.refreshCurrentPageFn();
                                })
                              })
                            }
                          }
                        }
                      ]
                    }
                  }
                }

              } else {
                console.log('dyzl-4')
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
                        // await this.$loading.show();
                        // await this.$bit.submitFn(this.modulesData, this.ywxh, this.ywbh, this.ywdy.hddy).then(async res4 => {
                        //   await this.$loading.hide();
                        //   await this.$confirm(`提交成功!`, [{
                        //     text: '知道了', onPress: async () => {
                        //       await this.$bit.router.replace('/list_history');
                        //     }
                        //   }])
                        // })
                      }
                    }
                  ]
                }
              }
            } else {
              console.log('dyzl-5')
              this.btnType = {
                tip: `请等待银行签署文件完成!`,
                btns: [

                ]
              }
            }
          } else {
            console.log('dyzl-6')
            this.btnType = {
              tip: `请等待抵押业务完成!`,
              btns: [

              ]
            }
          }
        }
      }

      //添加存量房买卖加买卖抵押北海按钮过滤 如果存在子账号则不允许分享二维码给转入方 2022/11/02
      if ((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）') &&
        this.versionType.indexOf('北海') >= 0 &&
        this.modulesData.zjjg &&
        this.modulesData.zjjg.jgzhmc) {
        try {
          this.btnType.btns = this.btnType.btns.filter(item => {
            return item.str == '提交管理部门' || item.str == '提交管理部门审核' || item.str == '下一步'
          })
          this.btnType.btns.forEach(item => {
            if (item.str == '下一步') {
              item.str = '提交管理部门'
            }
          })
        } catch (e) { }

      }

      if ((this.ywdy.hddy.sjywmc == '存量房买卖抵(买卖)' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）') && this.versionType.indexOf('北海') >= 0 && !this.sfzx) {
        this.btnType.btns =
          [
            {
              str: `存在注销业务`,
              color: '#FF9652',
              fn: async () => {
                this.$message.error('该业务已发起网签注销业务,无法继续办理网签!')
              }
            }
          ]
      }
      if (this.confirmData.yd_qlrsfty != '同意' && (this.ywdy.hddy.sjywmc == '不动产在建工程抵押注销' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）' || this.ywdy.hddy.sjywmc == '存量房抵押' || this.ywdy.hddy.sjywmc == '存量房最高额抵押')) {
        this.stepperIndex = 1

      }
      if (this.confirmData.yd_qlrsfty == '同意' && (this.ywdy.hddy.sjywmc == '不动产在建工程抵押注销' || this.ywdy.hddy.sjywmc == '存量房转移（买卖）' || this.ywdy.hddy.sjywmc == '存量房抵押' || this.ywdy.hddy.sjywmc == '存量房最高额抵押')) {
        this.stepperIndex = 2
      }
      if (this.confirmData.jd_qlrsfty == '同意') {
        if (this.ywdy.hddy.sjywmc == '存量房抵押' || this.ywdy.hddy.sjywmc == '存量房最高额抵押' || this.ywdy.hddy.sjywmc == '存量房抵押变更') {
          this.stepperIndex = 3
        }
        if (this.modulesData.hd.ywxlxh == '92276') {
          this.stepperIndex = 2
        }
      }
      if (this.btnType && this.btnType.btns) {
        this.btnType.btns.forEach(item => {
          if (item.str == '提交管理部门' && (this.ywdy.hddy.sjywmc == '存量房转移（买卖）' || this.ywdy.hddy.sjywmc == '存量房抵押' || this.ywdy.hddy.sjywmc == '存量房最高额抵押')) {
            this.stepperIndex = 3
          }
        })
      }

      //铜陵电子签名签章流程
      if (this.versionType.indexOf('铜陵') >= 0 && this.tlqzzt == '是') {
        let showSign = false
        if (this.btnType && this.btnType.btns) {
          console.log(753)
          this.btnType.btns.forEach(item => {
            console.log(752, item)
            if (item.str == '下一步' || item.str.indexOf('提交管理部门') >= 0) {
              showSign = true
            }
          })
        } else {
          showSign = true
        }

        if (this.btnType && this.btnType.btns && this.qianZhangObj && this.qianZhangObj.status == 0 && showSign) {
          this.btnType.btns = this.btnType.btns.filter(item => {
            return item.str != '下一步' && item.str.indexOf('提交管理部门') < 0
          })
          this.btnType.btns.push(
            {
              str: `电子签名(章)`,
              color: '#FF9652',
              fn: async () => {
                if (this.formValidateFn()) {
                  await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                    await this.$api.queryhtpage({ ywbh: this.$route.query.ywbh })
                    await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '是' })
                    await this.$http.post('/adiAllPost/dsj-dzyq-allSealkeyStatus', { ywbh: this.ywbh }).then(res => {
                      this.$loading.show()
                      if (res.type == 'fail') {
                        this.$loading.hide()
                        this.$confirm(res.message, [{ text: '知道了', onPress: () => { this.$router.replace('/index'); } },]);
                      }
                    })
                  })
                }
              }
            }
          )
          this.stepperIndex = 4
          if (this.ywdy.hddy.sjywmc == '存量房转移（买卖）' || this.ywdy.hddy.sjywmc == '居住权登记') {
            this.stepperIndex = 3
          }
          if (this.modulesData.hd.ywxlxh == '92276') {
            this.stepperIndex = 2
          }
        } else if (this.qianZhangObj && this.qianZhangObj.status == 1 && showSign) {
          this.stepperIndex = 4
          if (this.ywdy.hddy.sjywmc == '存量房转移（买卖）' || this.ywdy.hddy.sjywmc == '居住权登记') {
            this.stepperIndex = 3
          }
          if (this.modulesData.hd.ywxlxh == '92276') {
            this.stepperIndex = 2
          }

          this.btnType.btns = [
            {
              str: `刷新`,
              color: '#FF9652',
              fn: async () => {
                this.init()
              }
            },
            {
              str: `分享电子签名(章)二维码`,
              color: '#FF9652',
              fn: async () => {
                let shareConfig = {
                  config1: `前往签字确认页面:`,
                  config2: '有待签署的文件',
                  config11: '业务编号:',
                  config22: this.ywbh,
                  config3: `请使用皖事通(铜陵市)内的不动产服务一体化平台的扫一扫`
                }
                this.$bit.shareCodeFn(shareConfig, '/qianziiframe', `ywbh=${this.ywbh}&signusertype=1`, false)
              }
            }
          ]
        } else if (this.btnType && this.btnType.btns && this.QianZiZhuangTai.status && this.QianZiZhuangTai.status == 0 && showSign) {
          if (this.modulesData.hd.ywxlxh == '92276') {
            this.btnType.btns = [
              {
                str: `分享二维码给${this.configName.jdStr}`,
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
                        this.grType = { sfyd: '将登', qllb: '所有权', grlb: '受让方' }
                      })
                    } else {
                      await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                        await this.$loading.show();
                        await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res3 => {
                          await this.$bit.ywConfirm(this.ywbh, { sfyd: '将登', qllb: '所有权', grlb: '受让方' }).then(async res4 => {
                            await this.$loading.hide();
                            this.$bit.shareCodeFn(shareConfig2, '/validatecode_clf', `ywbh=${this.ywbh}&ywxh=${this.ywxh}&autofill=jd_syq`, false);
                          })
                        })
                      })
                    }
                  }
                }
              },
              {
                str: `电子签名(章)`,
                color: '#FF9652',
                fn: async () => {
                  this.$loading.show()
                  await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '是' })
                  this.$loading.show()
                  let qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj', { ywbh: this.ywbh, signusertype: 1 })
                  this.$loading.show()
                  await this.$http.post('/jgdzqz/tlbcdzqzflowid', { ywbh: this.ywbh, flowId: qianziobj.flowId })
                  this.$loading.show()
                  await this.$http.post('/jgdzqz/saveGrKey', { ywbh: this.$route.query.ywbh })
                  this.$loading.show()
                  await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus', { ywbh: this.ywbh })
                  this.$confirm(`请注意查收E签宝的手机短信，通过短信链接完成电子签署!`, [{
                    text: '知道了', onPress: async () => {
                      this.init()
                    }
                  }])

                }
              }
            ]
          } else {
            this.btnType.btns = [
              {
                str: `电子签名(章)`,
                color: '#FF9652',
                fn: async () => {
                  this.$loading.show()
                  await this.$http.post('/jgdzqz/bcywsfxyqz', { ywbh: this.ywbh, ywsfxyqz: '是' })
                  this.$loading.show()
                  let qianziobj = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj', { ywbh: this.ywbh, signusertype: 1 })
                  this.$loading.show()
                  await this.$http.post('/jgdzqz/tlbcdzqzflowid', { ywbh: this.ywbh, flowId: qianziobj.flowId })
                  this.$loading.show()
                  await this.$http.post('/jgdzqz/saveGrKey', { ywbh: this.$route.query.ywbh })
                  this.$loading.show()
                  await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus', { ywbh: this.ywbh })
                  this.$confirm(`请注意查收E签宝的手机短信，通过短信链接完成电子签署!`, [{
                    text: '知道了', onPress: async () => {
                      this.init()
                    }
                  }])

                }
              }
            ]
          }
          this.stepperIndex = 4
          if (this.ywdy.hddy.sjywmc == '存量房转移（买卖）') {
            this.stepperIndex = 3
          }
          if (this.modulesData.hd.ywxlxh == '92276') {
            this.stepperIndex = 2
          }
        } else if (this.QianZiZhuangTai.status && this.QianZiZhuangTai.status == 1 && showSign) {
          this.stepperIndex = 4
          if (this.ywdy.hddy.sjywmc == '存量房转移（买卖）' || this.ywdy.hddy.sjywmc == '居住权登记') {
            this.stepperIndex = 3
          }
          if (this.modulesData.hd.ywxlxh == '92276') {
            this.stepperIndex = 2
          }
          this.btnType.btns = [
            {
              str: `分享电子签名(章)链接`,
              color: '#FF9652',
              fn: async () => {
                let res = await this.$http.post('/adiAllPost/dsj-dzyq-scqzwj', { ywbh: this.ywbh, signusertype: 1 })
                this.qzxx = res.signUrlData
                this.showQzlj = false
                this.showQzlj = true
              }
            },
            {
              str: `下一步`,
              color: '#FF9652',
              fn: async () => {
                this.$loading.show()
                let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask', { ywbh: this.ywbh }),
                this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus', { ywbh: this.ywbh })])
                if (resArr[0].isExist && resArr[1].type == 'fail') {
                  if (resArr[0].signData.isFinish) {
                    await this.$http.post('/jgdzqz/tldzqzxz', { ywbh: this.$route.query.ywbh }, { bitload: false })
                    await this.$http.post('/jgdzqz/update/updateGrKey', { ywbh: this.$route.query.ywbh })
                  }
                }
                this.QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus', { ywbh: this.ywbh })
                if (this.QianZiZhuangTai.status == 2) {
                  this.$loading.hide()
                  this.init()
                } else {
                  this.$loading.hide()
                  this.$confirm(`电子签名(章)未完成，请等待!`, [{
                    text: '知道了', onPress: async () => {
                      this.init()
                    }
                  }])
                }

              }
            }
          ]
        }
      }

      if (this.ywdy.hddy.sjywmc == '存量房抵押变更' && this.confirmData.jd_qlrsfty == '同意') {
        this.stepperIndex = 3
      }
      if (this.confirmData.yd_qlrsfty == '同意' && this.confirmData.jd_qlrsfty == '同意' && this.modulesData.hd.ywxlxh != '92276') {
        this.stepperIndex = 4
        if (this.ywdy.hddy.sjywmc == '存量房转移（买卖）' || this.ywdy.hddy.sjywmc == '居住权登记') {
          this.stepperIndex = 3
        }
      }
      if (this.modulesData.hd.hdmc != '申请') {
        this.stepperIndex = 4
        if (this.tlqzzt == '是') {
          this.stepperIndex = 5
        }
      }

      //铜陵添加去除加人按钮
      if (this.versionType.indexOf('铜陵') >= 0 && this.tlqzzt == '是') {
        let showSign = false
        if (this.btnType && this.btnType.btns) {
          this.btnType.btns.forEach(item => {
            if (item.str.indexOf('提交管理部门') >= 0) {
              showSign = true
            }
          })
        }
        if (showSign) {
          this.btnType.btns = this.btnType.btns.filter(item => {
            return item.str.indexOf('提交管理部门') >= 0
          })
        }
      }
      //北海添加抵押业务提交按钮
      if (this.grInfo.dwinfo.dwlb == '银行' && this.versionType.indexOf('北海') >= 0 && this.showDYsubmit == '是' && this.ywdy.hddy.sjywmc == '存量房买卖抵(抵押)') {
        if (this.btnType && this.btnType.btns) {
          this.btnType.btns = this.btnType.btns.filter(item => {
            return item.str.indexOf('保存') >= 0
          })
          this.btnType.btns.push({
            str: `提交管理部门审核`,
            color: '#FF9652',
            fn: async () => {
              if (this.formValidateFn() && this.$bit.dataValidateFn(this.modulesData, this.ywdy.hddy)) {
                if (this.$bit.deviceType == 'PC') {
                  this.qianZiScan = true
                  this.signType = 1
                }
                else {
                  await this.$bit.bitFaceSignUpload(this.ywbh, this.ywdy.hddy).then(async res1 => {
                    await this.$loading.show();
                    //更新輸出
                    await updateWdTb(this.ywbh);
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
          })
        }

      }
      if (this.versionType.indexOf('邢台') >= 0 && this.modulesData.hd.xtywbl && this.modulesData.hd.xtywbl == '业务补录') {
        this.confirmData.isFQR = '是'
        this.confirmData.isYD = '是'
        this.confirmData.isJD = '是'
        this.isywbl = true
        this.btnType.btns = [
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
              await this.$loading.show();
              //更新輸出
              if (this.formValidateFn()) {
                await this.$loading.show();
                await this.$bit.saveFn(this.modulesData, this.ywdy.hddy, this.ywxh, this.ywbh).then(async res => {
                  await this.$loading.show();
                  await updateWdTb(this.ywbh);
                  this.$api.submitData({ hdxh: this.ywxh, ywbh: this.ywbh, yijian: '同意' }).then(async res4 => {
                    await this.$loading.hide();
                    await this.$confirm('提交成功!', [{
                      text: '知道了', onPress: async () => {
                        await this.$bit.router.replace('/list_history');
                      }
                    }
                    ]);
                  })
                }).catch(async err => {
                  await this.$loading.hide();
                  await this.$confirm('提交失败!', [{ text: '知道了' }])
                })
              }


            }
          }
        ]
      }
      //北海添加银行同意按钮
      if (this.versionType.indexOf('北海') >= 0 && this.sfdyr == '是' && this.ywdy.hddy.sjywmc != '存量房买卖抵(抵押)') {
        let shareConfig5 = {
          config1: '坐落:',
          config2: this.modulesData.yd_f.zhlist[0].hlist[0].zl,
          config11: '业务编号:',
          config22: this.ywbh,
          config3: `请贷款银行使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`,
          config4: `业务类型:${this.ywdy.hddy.sjywmc}`
        }
        if (this.btnType && this.btnType.btns) {
          this.btnType.btns = this.btnType.btns.filter(item => {
            return item.str.indexOf('保存') >= 0
          })

          this.btnType.btns.push({
            str: `分享二维码给贷款银行`,
            color: '#FF9652',
            fn: async () => {
              if (this.formValidateFn()) {
                this.saveHtcol();//保存合同字段
                //pc下签字
                if (this.$bit.deviceType == 'PC') {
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

      if (this.modulesData.hd.ywxlxh == '92276' && this.tlqzzt == '未开始') {
        this.stepperIndex = 1
        if (this.btnType && this.btnType.btns) {
          this.btnType.btns = this.btnType.btns.filter(item => {
            return item.str.indexOf('提交管理部门') < 0
          })
          this.btnType.btns.push({
            str: `请先选择是否电子签字`,
            color: '#FF9652',
          })
        }
      }

      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let btnHeight = this.$refs.btn.$el.offsetHeight ? this.$refs.btn.$el.offsetHeight : 0;
        let noticeHeight = this.$refs.notice && this.$refs.notice.$el.scrollHeight ? this.$refs.notice.$el.scrollHeight : 0;
        this.$refs.pageDetail.style.height = `calc(100% - ${btnHeight + 60 + noticeHeight}px)`;
        this.loadOnceFn();
      }, 0)
      this.$loading.hide();
    },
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
            //10-19电子签名签章调用
            this.$bit.kaiqiDianZi(this.ywbh, this.ywdy)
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
    },

    dzqmqz() {
      this.init()
    },

    closeFn(e, res) {
      // 创建自定义事件
      var event = document.createEvent("HTMLEvents");
      // 初始化testEvent事件
      event.initEvent("signatureBack", false, true);
      event.data = { imgdata: res };
      document.querySelector(".bit-signature").remove();
      // 触发自定义事件
      window.dispatchEvent(event);
    },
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


.steper {
  height: 50px;
}

.qz-btn {
  color: #fff;
}

.qzxx-box {
  z-index: 1000;
  height: 600px;
  overflow: hidden;
}

.qzxx-box-conten {
  overflow: scroll !important;
  height: 500px !important;
}

// ::v-deep .v-dialog{
//   height: 550px!important;
//   overflow: hidden!important;
// }
// ::v-deep .v-card{
//   overflow: scroll !important;
//   height: 500px !important;
// }
.page-bottom {
  padding-bottom: 60px !important;
}
</style>
