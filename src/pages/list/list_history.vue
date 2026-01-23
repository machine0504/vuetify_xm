<template>
  <div class="bit-page-container" v-if="!isLoad" :style="versionType.indexOf('汉中')!=-1?'position:relative;top:0':''">
    <!-- 横向滚动区域 -->
    <div class="scroll-area" ref="scrollRef">
      <template v-if="pageSetData.scrollArea.show">
        <notice relative :text="pageSetData.scrollArea.text"></notice>
      </template>
    </div>
    <!-- 内容区域 -->
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 提示区域 -->
      <div class="tip-area" ref="tipRef">
        <div class="tip-div my-1" v-if="pageSetData.tipArea.show">
          <span>{{pageSetData.tipArea.text1}}</span>
          <span>{{pageSetData.tipArea.text2}}</span>
        </div>
      </div>
      <!-- 搜索区域 -->
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r" v-if="pageSetData.searchArea.show">
            <template>
              <bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input bit-search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label">
                <template v-slot:bitappend>
                  <template>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                      <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                      搜索
                    </v-btn>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary" v-if="grInfo.grqch == '李成洪'" @click="write">
                      <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                      测试
                    </v-btn>
                  </template>
                </template>
              </bit-input>
            </template>
          </div>
        </div>
      </div>
      <!-- 切换区域 -->
      <div class="switch-area" ref="switchRef">
        <div class="switch-div" v-if="pageSetData.switchArea.show">
          <v-switch :disabled="listData.length<2" class="bit-list-switch" label="住宅+车库(车位)" v-model="multipleMode"></v-switch>
        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn">
          <!-- 时间 -->
          <!-- <template v-slot:item.cjsj="{ item }">
            <span>{{$bit.bitDateFormat(item.cjsj)}}</span>
          </template> -->
          <!-- 业务编号 -->
          <template v-slot:item.ywbh="{ item }">
            <span v-if="item.gqzt" class="bit-gq">
              <span class="gq">{{item.ywbh}}</span>
              <span class="bit-jb">超期</span>
            </span>
            <span v-else>
              {{item.ywbh}}
            </span>
          </template>
          <!-- 操作 -->
          <template v-slot:item.btns="{ item }">
            
            <span style="width: 0 !important;"></span>
            <!-- 撤件 -->
            <template v-if="item.zt!=1">
              <template v-if="item.sjywmc.indexOf('现售备案新建')>=0&&item.isFQR=='是'&&item.ywbh.length==13&&item.hdmc == '受理、初审'">
                  <v-btn class="ml-1 l0" color="error" @click="revokeFn(item)">
                    撤回
                    <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                  </v-btn>
              </template>
              <template v-if="item.sjywmc.indexOf('期转现')!=-1&&item.ywbh.length==13">
                <template v-if="item.hdmc=='新建'&&item.isFQR=='是'">
                  <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="error" @click="cancelFn(item)">
                    删除
                    <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
              </template>
              <template v-if="versionType.indexOf('盐城')!=-1&&item.ywbh.length==13">
                <template v-if="item.hdmc=='申请'&&item.isFQR=='是'&&((item.sjywmc.indexOf('抵(买卖)') == -1)||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw!='是')||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请'))">
                  <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="error" @click="cancelFn(item)">
                    删除
                    <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
                <template v-if="item.jfjfz!='是'&&item.sjywmc.indexOf('存量房资金监管')<0&&lcArr.indexOf(item.hdmc)!=-1&&item.isFQR=='是'&&((item.sjywmc.indexOf('抵(买卖)') == -1)||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw!='是')||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请'))">
                  <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="error" @click="revokeFn2(item)">
                    撤件
                    <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
              </template>
              <template v-else-if="versionType.indexOf('重庆')!=-1&&item.ywbh.length==13&&item.hdmc != '申请'">
                <template>
                  <!-- <v-btn v-if="item.sjywmc.indexOf('存量房资金监管')<0&&item.hdmc != '申请' &&zt!=1&&(item.hddyxh=='21516'||item.hddyxh=='21316'||item.hddyxh=='41137'||item.hddyxh=='31164'||item.hddyxh=='21132'||item.hddyxh=='21416'||item.hddyxh=='21216'   )" class="ml-1 l0" color="error" @click="revokeFn(item)">
										撤件
										<v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
									</v-btn> -->
                </template>
              </template>
              <template v-else-if="item.sjywmc.indexOf('房源核验')>=0&&item.hdmc == '申请'">
                <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="error" @click="cancelFn(item)">
                  删除
                  <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
                </v-btn>
              </template>
              <template v-else>
                <template v-if="((item.clfzjjgddfq&&item.clfzjjgddfq=='true')||item.sjywmc.indexOf('存量房资金监管')<0||item.sjywmc.indexOf('存量房资金监管变更')>=0)&&item.isFQR=='是'&&item.hdmc == '申请'&&item.ywbh.length==13">
                  <v-btn class="ml-1 l0" color="error" @click="cancelFn(item)">
                    删除
                    <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
                <template v-if="item.sjywmc.indexOf('存量房资金监管')<0&&(item.isFQR=='是'&&item.hdmc == '受理')">
                  <template v-if="versionType.indexOf('延安')!=-1&&item.sjywmc.indexOf('抵(买卖)') != -1&&(item.llywmc.indexOf('现房')!=-1||item.llywmc.indexOf('存量房')!=-1)">
                    <v-btn class="ml-1 l0" color="error" @click="revokeFn(item)">
                      撤回
                      <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                    </v-btn>
                  </template>
                  <template v-else-if="(item.sjywmc.indexOf('抵(买卖)') == -1) || ((item.sjywmc.indexOf('抵(买卖)') != -1) && (item.sfcjdyyw != '是'))||(item.sjywmc.indexOf('抵(买卖)') != -1&&item.sfcjdyyw=='是'&&item.hdmc=='申请')">
                    <v-btn class="ml-1 l0" color="error" @click="revokeFn(item)">
                      撤回
                      <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                    </v-btn>
                  </template>
                </template>
                <template v-if="item.hdmc == '申请'&&item.isFQR!='是'&&(item.llywmc.indexOf('房源委托')>=0||item.llywmc.indexOf('房源发布')>=0)&&item.ywbh.length==13&&item.xgrqc==grInfo.grqch&&item.xgrzjhm==grInfo.zjhm">
                  <v-btn class="ml-1 l0" color="error" @click="cancelFn(item)">
                    删除
                    <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
                <template v-if="item.hdmc == '申请'&&(item.llywmc.indexOf('从业主体管理限制')>=0||item.llywmc.indexOf('从业主体管理解除限制')>=0)">
                  <v-btn class="ml-1 l0" color="error" @click="cancelFn(item)">
                    删除
                    <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
                <template v-if="item.hdmc == '填写'&&item.llywmc.indexOf('单位新建')>=0">
                  <v-btn class="ml-1 l0" color="error" @click="cancelFn(item)">
                    删除
                    <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                  </v-btn>
                </template>
              </template>
            </template>
            <v-btn v-if='item.ywbh.length==13' class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goProcessFn(item)">
              进度
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
            <v-btn v-if='item.ywbh.length==13||item.ywbh.length==14' class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goDetailFn(item)">
              详情
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
            <template v-if="(zt==1&&item.zt==1&&versionType.indexOf('重庆')==-1)&&(grInfo.dqdwlb.indexOf('住建') == -1 &&
              grInfo.dqdwlb.indexOf('资规局') == -1 &&
              grInfo.dqdwlb.indexOf('行政审批局') == -1 &&
              grInfo.dqdwlb.indexOf('税务局') == -1 &&
              grInfo.dqdwlb.indexOf('公积金中心') == -1)">
              <v-btn class="ml-1 l0" color="warning" @click="goReviewsFn(item)">
                我要评价
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <template v-if="(zt==1&&item.zt==1&&versionType.indexOf('重庆')==-1)&&(grInfo.dqdwlb.indexOf('住建') != -1 ||
              grInfo.dqdwlb.indexOf('资规局') != -1 ||
              grInfo.dqdwlb.indexOf('行政审批局') != -1 ||
              grInfo.dqdwlb.indexOf('税务局') != -1 ||
              grInfo.dqdwlb.indexOf('公积金中心') != -1)">
              <v-btn class="ml-1 l0" color="warning" @click="goReviewsListFn(item)">
                查看评价
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
          </template>
          <!-- 业务名称 -->
          <template v-slot:item.sjywmc="{ item }">
            <span>{{item.hdzsmc?item.hdzsmc:item.sjywmc}}</span>
          </template>
          <!-- 坐落 -->
          <template v-slot:item.zl="{ item }">
            <template v-if="item.sjywmc == '预售方案'||item.sjywmc.indexOf('项目管理')!=-1||item.sjywmc.indexOf('价格会商')!=-1||item.sjywmc.indexOf('价格再会商')!=-1||item.sjywmc.indexOf('进度勘察')!=-1||item.sjywmc.indexOf('国有建设用地抵押权转移登记')!=-1||item.sjywmc.indexOf('国有建设用地使用权首次登记')!=-1||item.sjywmc.indexOf('出让国有建设用地使用权首次登记')!=-1">
              <span style="margin-right:5px">{{item.zdzl}}</span>
              <span v-if='item.ldhTmp&&item.ldhTmp.length&&item.ldhTmp.length>0' style="margin-right:5px">{{item.ldhTmp.toString()}}</span>
            </template>
           
            <template v-else-if="item.sjywmc.indexOf('现售备案新建')!=-1||item.sjywmc.indexOf('标注')!=-1||item.sjywmc.indexOf('资金监管协议备案')!=-1||item.sjywmc.indexOf('预售许可')!=-1 || item.sjywmc.indexOf('预售方案')!=-1 || item.sjywmc.indexOf('测绘成果备案')!=-1||item.sjywmc.indexOf('标注')!=-1||item.sjywmc.indexOf('商品房资金监管节点核定')!=-1||item.sjywmc.indexOf('商品房资金监管付款')!=-1">
              <span>{{item.zzl}}</span>
              <!-- <span>{{item.ssxzqhmc}}{{item.zljx}}{{item.zxqyh}}{{item.lh}}</span> -->
              <span v-if="item.ldhTmp&&item.ldhTmp.length&&item.ldhTmp.length&&item.ldhTmp.length>1">共{{item.ldhTmp.length}}幢</span>
            </template>
            <!-- <template v-else-if="item.sjywmc.indexOf('预售许可')!=-1 || item.sjywmc.indexOf('预售方案')!=-1 || item.sjywmc.indexOf('测绘成果备案')!=-1||item.sjywmc.indexOf('标注')!=-1||item.sjywmc.indexOf('商品房资金监管节点核定')!=-1||item.sjywmc.indexOf('商品房资金监管付款')!=-1">
              <span>{{item.zzl}}</span>
              <span v-if="item.ldhTmp.length&&item.ldhTmp.length>1">共{{item.ldhTmp.length}}幢</span>
            </template> -->
            <template v-else-if="item.sjywmc.indexOf('存量房资金监管')!=-1||item.sjywmc.indexOf('商品房资金监管子账户冲正')!=-1">
              <span>{{item.zl}}</span>
            </template>

            <!-- <template v-else-if="item.sjywmc.indexOf('资金监管协议备案')!=-1">
              <span>{{item.xmmc}}{{item.xmzl}}{{item.lh}}</span>
            </template> -->
            <!-- <template v-else-if="item.sjywmc.indexOf('资金监管')!=-1">
              <span>{{item.xmzl}}</span>
            </template> -->
            <template v-else-if="item.sjywmc.indexOf('期房限制')!=-1||item.sjywmc.indexOf('现房限制')!=-1">
              <span>{{item.zl}}</span>
              <span v-if="item.hcount>1">共{{item.hcount}}套</span>
            </template>
            <template v-else>
              <span>{{item.zl}}</span>
            </template>
          </template>

          <!-- 当前步骤 -->
          <template v-slot:item.hdmc="{ item }">
            <template v-if="(item.sjywmc.indexOf('价格会商')!=-1||item.sjywmc.indexOf('价格再会商')!=-1)&&item.yjnr&&item.yjnr!=''">
            
              <span v-if="item.yjnr.indexOf('已通过')>=0">{{item.hdmc}}(通过)</span>
              <span v-else-if="item.yjnr.indexOf('未通过')>=0">{{item.hdmc}}(未通过)</span>
              
              <span v-else>{{item.hdmc}}</span>
            </template>
            <template v-else>
            
              <span>{{item.hdmc}}</span>
              <span v-if="item.zt==0">-进行中</span>
              <span v-else>-已完成</span>
            </template>

          </template>
          <!-- 未获取到或匹配到数据 -->
          <template v-slot:no-data>
            <bit-empty tip=""></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip=""></bit-empty>
          </template>
        </v-data-table>
      </div>
      <!-- 按钮区域 -->
      <div class="btn-area" ref="btnRef">
        <div class="btn-tip" v-if="pageSetData.btnArea.show">
          <span>{{pageSetData.btnArea.tip}}</span>
        </div>
        <div class="btn-div" v-if="pageSetData.btnArea.show">
          <v-btn class="mb-1 mx-1 mt-1 font-size-16" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
            <v-icon v-if="btn.icon" size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">{{btn.icon}}</v-icon>
            {{btn.text}}
          </v-btn>
        </div>
      </div>

      <v-bottom-navigation v-model="zt" @change="searchFndata()" fixed color="blue lighten-1">
        <v-btn>
          <span>进行中</span>
          <v-icon>mdi-clipboard-arrow-right</v-icon>
        </v-btn>
        <v-btn>
          <span>已办结</span>
          <v-icon>mdi-clipboard-check</v-icon>
        </v-btn>
      </v-bottom-navigation>
    </div>
  </div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import { nameExit } from '@/pages/apply/name';
import listHistoryFn from './list_history.js';
import html2canvas from 'html2canvas'
export default {
  name: 'list_history',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { notice },
  data() {
    return {
      nameExit,
      lcArr: ['受理', '交款', '审批'],//1申请-2受理-3支付-4审批-5簿记-6出证-7归档-8办结
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      isLoad: true,
      searchData: {},
      pageSetData: {},
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },
      resultRefH: 0,
      multipleMode: false,
      listLoad: false,
      headers: [],
      listData: [],
      zt: 0,
      ywdy: {},

      
    };
  },
  created() { },
  async mounted() {
    this.searchData = this.$getSearch('list_history')
		if(this.versionType.indexOf('盐城')!=-1){
			this.lcArr = ['受理'];
		}
    await listHistoryFn.init(this)
  },
  async beforeRouteLeave(to, from, next) {
    try { this.closeFn() } catch (e) { }

    next();
  },
  methods: {
    async write(){
      try{
        //重新建立图片
        const canvas = await html2canvas(this.$refs.contentRef)
        const dataURL = canvas.toDataURL('image/png');
        const blob = await fetch(dataURL).then(r => r.blob())
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]).then(() => alert('复制成功')).catch(() => alert('复制失败'));
      }catch(e){
        alert('当前操作环境不支持,请使用下载图片功能!')
      }
    },
    //上拉加载
    async pullLoadingFn() {
      if (!this.listLoad) {
        await document.activeElement.blur();
        await this.$loading.show()
        this.listLoad = true;
        this.tablePageData.currPageNo++;
        await listHistoryFn.getListDataFn();
      }
    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      this.$setSearch('list_history', this.searchData);
      if (this.searchData.keyword && this.searchData.keyword.length > 100) {
        this.$message.warning(`搜索词最大长度为100位!`);
        return false;
      }
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await listHistoryFn.getListDataFn();
    },

    //状态改变
    async searchFndata() {
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await listHistoryFn.getListDataFn();
    },
    //取消
    async cancelFn(item) {
      //买卖双方各一人就可以删除业务
      //北海存量房买卖删除业务添加校验  如果有买方同意则不允许删除业务 需要买卖双方签字确认才能删除  有子账号则要注销业务才能删除
      if ((item.sjywmc == '存量房买卖抵(买卖)' || item.sjywmc == '存量房转移（买卖）'||item.sjywmc =='现房买卖') && this.versionType.indexOf('北海') >= 0) {
        let sfty = await this.$http.get('/validate/validate/is/agree?ywbh=' + item.ywbh)
        if (sfty && !sfty.isPass) {
          if (sfty.sfczzzh) {
            this.$confirm('买卖双方已共同申请合同网签备案，无法撤回/删除，需通过“存量房买卖合同网签备案撤销”业务申请解除买卖合同!', [{ text: '确定' }])
            return false
          }
          this.cancelYwFn(item)
          return false
        }
      }
      if(item.sjywmc=='存量房买卖合同注销'&& this.versionType.indexOf('北海') >= 0){
        let sfty = await this.$http.get('/validate/validate/is/agree?ywbh=' + item.ywbh)
        if (sfty && !sfty.isPass) {
          this.cancelYwFn(item)
          return false
        }
      }
      if((item.sjywmc == '期房买卖' ) && this.versionType.indexOf('北海') >= 0){
        let sfty = await this.$http.get('/validate/validate/is/agree?ywbh=' + item.ywbh)
        if (sfty && !sfty.isPass) {
          if (sfty.sfczzzh) {
            this.$confirm('买卖双方已共同申请合同网签备案，无法撤回/删除，需通过“期房买卖注销”业务申请解除买卖合同!', [{ text: '确定' }])
            return false
          }
          this.cancelYwFn(item)
          return false
        }
      }
      if((item.sjywmc == '期房买卖'||item.sjywmc == '期房买卖抵(买卖)' ) && this.versionType.indexOf('盐城') >= 0){
        let sfty = await this.$http.get('/validate/validate/is/agree?ywbh=' + item.ywbh)
        if (sfty && !sfty.isPass&&this.grInfo.dwinfo.dwlb != '有房家庭' ) {
            this.$confirm('买卖双方已签字确认,开发企业无法直接删除买卖业务!', [{ text: '确定' }])
            return false
        }
      }
      await this.$confirm(`业务编号:${item.ywbh},确认取消此业务?`, [
        { text: '暂不取消' },
        {
          text: '确认取消',
          onPress: async () => {
            await this.$loading.show();
            await this.$api.ywCancel({ ywbh: item.ywbh, hddyxh: item.hddyxh }).then(async res => {
              this.tablePageData.currPageNo = 1;
              this.listData = [];
              listHistoryFn.getListDataFn();
            });
          }
        }
      ]);
    },
    cancelYwFn(item) {
      let config2 = '买卖业务申请删除'
      let str = '买卖双方已签字确认,无法直接删除买卖业务,是否需要分享二维码给买卖双方确认删除此业务?'
      if(item.sjywmc=='存量房买卖合同注销'){
        config2 = '合同注销申请删除'
        str = '买卖双方已签字确认,无法直接删除撤销业务,是否需要分享二维码给买卖双方确认删除此业务?'
      }
      if(item.sjywmc.indexOf('租赁')>=0){
        config2 = '租赁合同申请删除'
        str = '租赁双方已签字确认,无法直接删除撤销业务,是否需要分享二维码给租赁双方确认删除此业务?'
      }
      let shareConfig1 = {
        config1: '业务类型:',
        config2: config2,
        config11: '业务编号:',
        config22: item.ywbh,
        config3: `请买卖双方使用${this.$bit.setAppName('APP应用')}扫描此二维码,待对方全部完成确定操作后返回`,
        config4: `坐落:${item.zl}`
      }
      this.$confirm(str, [
        {
          text: '取消',
          onPress: async () => {

          }
        },
        {
          text: '确定',
          onPress: async () => {
            if(item.sjywmc == '期房买卖'){
              if (this.grInfo.dwinfo.dwlb == '开发企业' ) {
                if (this.$bit.deviceType == 'PC') {
                  this.$message.error('请使用手机确认删除业务')
                } else {
                  this.ywdy = await this.$api.getYwdy({ ywmcxh: item.hddyxh })
                  this.$bit.bitFaceSignUpload(item.ywbh, this.ywdy.hddy).then(async res => {
                    await this.$bit.ywConfirm(item.ywbh, { sfty: '撤件同意', sfyd: '已登', qllb: '所有权', grlb: '出让方' })
                    this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${item.ywbh}&ywxh=${item.hddyxh}&cancel=cancel`)
                  })
                }
              }else{
                this.$bit.shareCodeFn(shareConfig1, '/validatecode_qf', `ywbh=${item.ywbh}&ywxh=${item.hddyxh}&cancel=cancel`)
              }
              return false
            }
            if (this.grInfo.dwinfo.dwlb == '有房家庭' || this.grInfo.dwinfo.dwlb == '有房单位') {
              if (this.$bit.deviceType == 'PC') {
                this.$message.error('请使用手机确认删除业务')
              } else {
                this.ywdy = await this.$api.getYwdy({ ywmcxh: item.hddyxh })
                this.$bit.bitFaceSignUpload(item.ywbh, this.ywdy.hddy).then(async res => {
                  await this.$bit.ywConfirm(item.ywbh, { sfty: '撤件同意', sfyd: '已登', qllb: '所有权', grlb: '出让方' })
                  this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${item.ywbh}&ywxh=${item.hddyxh}&cancel=cancel`)
                })
              }
            } else {
              this.$bit.shareCodeFn(shareConfig1, '/validatecode_clf', `ywbh=${item.ywbh}&ywxh=${item.hddyxh}&cancel=cancel`)
            }

          }
        }
      ])
    },
    //撤回
    async revokeFn(item) {
      if (window.baseConfig.versionType.indexOf('北海') >= 0 && (item.sjywmc == '存量房买卖抵(买卖)' || item.sjywmc == '存量房转移（买卖）')) {
        this.$confirm('买卖双方已共同申请合同网签备案，无法撤回/删除，需通过“存量房买卖合同网签备案撤销”业务申请解除买卖合同!', [{ text: '确定' }])
        return false
      }
      await this.$confirm(`业务编号:${item.ywbh},确认撤回此业务?`, [
        { text: '暂不撤回' },
        {
          text: '确认撤回',
          onPress: async () => {
            await this.$loading.show();
            await this.$api.ywRevoke({ ywbh: item.ywbh, hddyxh: item.hddyxh }).then(async res => {
              await this.$loading.hide();
              await this.$confirm('撤回成功!', [
                {
                  text: '知道了',
                  onPress: async () => {
                    listHistoryFn.init(this);
                  }
                }
              ]);
            });
          }
        }
      ]);
    },
    //撤件
    //20210910 预售许可 资金监管 直接撤件
    async revokeFn2(item) {
      if (item.llywmc.indexOf('现房') != -1) {
        this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
      } else if (item.llywmc.indexOf('期房') != -1) {
        this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
      } else if (item.llywmc.indexOf('存量房') != -1) {
        this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh, type: 'revoke' });
      } else {
        this.revokeFn(item)
      }
    },
    //流程进度
    async goProcessFn(item) {
      await this.$loading.show();
      if (item.xtmc && item.xtmc == '一体化') {
        this.$bit.router.push('/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else {
        this.$bit.router.push('/ctt/yw/pubyw/process', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }
    },
    //详情
    
    async goDetailFn(item) {
      console.log(item)
      await this.$loading.show();
      if (item.llywmc.indexOf('补证换证') != -1) {
        this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }else if(item.llywmc.indexOf('预购商品房预告登记注销') != -1&&this.$bit.isStaffFn(item, item) !== '是'){
        this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('商品房资金监管主账户调账') != -1) {
		  	this.$bit.router.push('/detail_zjjgcz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('商品房资金监管主账户冲正') != -1) {
		  	this.$bit.router.push('/detail_zjjgcz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if(item.sjywmc == '存量房银行更名' &&  this.grInfo.dwinfo.dwlb.indexOf( '担保企业' ) != -1){
		    this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
	    }else if (item.llywmc.indexOf('资金名录关联') != -1) {
		  	this.$bit.router.push('/zjjg_directory_relation', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('产权更正登记') != -1) {
		  	this.$bit.router.push('/detail_cqgz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('国有建设用地抵押权转移登记') != -1) {
		  	this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }else if (item.llywmc.indexOf('首次登记') != -1) {
		  	this.$bit.router.push('/detail_scdj', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('维修资金') != -1) {
        this.$bit.router.push('/detail_wxzj', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }else if (item.llywmc.indexOf('授权委托') != -1) {
        this.$bit.router.push('/detail_grsqwt', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }else if (item.llywmc.indexOf('存量房经纪服务合同网签新建') != -1) {
        this.$bit.router.push('/detail_jjjgwt', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('经纪机构备案') != -1||item.llywmc.indexOf('经纪机构备案注销') !=-1) {
        this.$bit.router.push('/detail_jjjg', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }  else if (item.llywmc.indexOf('期转现') != -1) {
        this.$bit.router.push('/detail_qzx', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('账户管理') != -1) {
        this.$bit.router.push('/zhglDetail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('户新建') != -1) {
        this.$bit.router.push('/detail_zhxj', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('房屋权属查询证明') != -1) {
        if(this.versionType.indexOf('宝鸡') != -1){
        this.$bit.router.push('/ownershipSearchbj', { ywbh: item.ywbh, ywxh: item.hddyxh })
        }else{
        this.$bit.router.push('/ownershipSearch', { ywbh: item.ywbh, ywxh: item.hddyxh }) 
        }  
      } else if (item.llywmc.indexOf('标注') != -1) {
        this.$bit.router.push('/detail_bz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('测绘成果备案变更') != -1) {
        this.$bit.router.push('/detail_chbg', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('测绘成果备案') != -1) {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.hddyxh });
      }  else if (item.llywmc.indexOf('从业主体管理限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('从业主体管理解除限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('价格备案') != -1) {
        this.$bit.router.push('/detail_ysjgba', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }
      else {
        if (item.llywmc.indexOf('资金监管节点核定') != -1) {
          this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.sjywmc.indexOf('期房预抵押注销') != -1) {
          this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('出让国有建设用地使用权首次登记') != -1) {
          this.$bit.router.push('/detaile_tddj', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.sjywmc.indexOf('商品房资金监管子账户冲正') != -1) {
          this.$bit.router.push('/detail_zjjgcz', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.sjywmc.indexOf('解除合同退款') != -1) {
          this.$bit.router.push('/detail_qf_tk', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("资金监管冲正") != -1) {
          this.$bit.router.push('/fwcz_clf_cz', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf("现售备案新建") != -1) {
          this.$bit.router.push('/bhxsba_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf("现售备案变更") != -1) {
          this.$bit.router.push('/bhxsba_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf("现售备案注销") != -1) {
          this.$bit.router.push('/bhxsba_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房资金监管') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房资金监管退款') != -1) {
          this.$bit.router.push('/detail_clf_zijin', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房买卖更内容') != -1) {
          this.$bit.router.push('/fwmm_clf_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管协议') != -1) {
          this.$bit.router.push('/zjjg_create', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管收款') != -1) {
          this.$bit.router.push('/zjjg_collect', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('资金监管付款') != -1) {
          this.$bit.router.push('/zjjg_pay', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('宗地更正') != -1 || item.llywmc.indexOf('幢更正') != -1 || item.llywmc.indexOf('项目更正') != -1) {
          await this.$loading.hide()
          this.$bit.router.push('/detail_gengzheng', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('预售方案新建') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('预售许可') != -1) {
          if (item.sjywmc.indexOf('单位管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('价格会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('价格再会商') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
          else if (item.sjywmc.indexOf('项目管理') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('进度勘察') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detail_dtyq_ywbh', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.sjywmc.indexOf('预售许可变更') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_bg', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } /* else if (item.sjywmc.indexOf('预售许可新建') != -1 && this.versionType.indexOf('盐城') != -1) {
            await this.$loading.hide()
            this.$bit.router.push('/detailYuShou_ycysxk', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } */
          else {
            this.$bit.router.push('/detailYuShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        } else if (item.llywmc.indexOf('预售方案') != -1) {
          await this.$loading.hide();
          this.$bit.router.push('/detailXiaoShou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('建设进度查勘') != -1) {
          this.$bit.router.push('/detailys_jsjd', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('幢价格会商') != -1) {
          this.$bit.router.push('/detailys_zjghs', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源委托注销') != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源发布注销') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('现售许可') != -1) {
          this.$bit.router.push('/detailXian_Shou', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("房源委托") != -1) {
          this.$bit.router.push('/fwwt_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('存量房房源核验') != -1) {
          this.$bit.router.push('/detail_ydfyfb', { ywbh: item.ywbh, ywxh: item.hddyxh });
        }else if (item.llywmc.indexOf('房源发布') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源复核') != -1) {
          this.$bit.router.push('/fwfh_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('单位新建') != -1) {
          this.$bit.router.push('/ctt/res/ndw/yw/detail', {
            ywbh: item.ywbh,
            ywdl: 6518,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户变更') != -1) {
          this.$bit.router.push('/ctt/res/h/change', {
            ywbh: item.ywbh,
            ywdl: 6718,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户拆分') != -1) {
          this.$bit.router.push('/ctt/res/h/split', {
            ywbh: item.ywbh,
            ywdl: 6728,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('户合并') != -1) {
          this.$bit.router.push('/ctt/res/h/merge', {
            ywbh: item.ywbh,
            ywdl: 6723,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢变更') != -1) {
          this.$bit.router.push('/ctt/res/zh1/change', {
            ywbh: item.ywbh,
            ywdl: 6668,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢拆分') != -1) {
          this.$bit.router.push('/ctt/res/zh1/split', {
            ywbh: item.ywbh,
            ywdl: 6678,
            ywxh: item.hddyxh,
          }, true)
        } else if (item.llywmc.indexOf('幢合并') != -1) {
          this.$bit.router.push('/ctt/res/zh1/merge', {
            ywbh: item.ywbh,
            ywdl: 6673,
            ywxh: item.hddyxh,
          }, true)
        } else {
          console.log(this.$bit.isStaffFn(item, item));
          if (this.$bit.isStaffFn(item, item) === '是') {
            if (this.versionType.indexOf('重庆') != -1) {
              this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else {
              this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh })
            }

          } else if (((item.xgrdwjs && item.xgrdwjs.indexOf('经纪企业') != -1) || (item.xgr && item.xgr.yd_xgr && item.xgr.yd_xgr.dwlb.indexOf('经纪企业') != -1)) && item.sjywmc.indexOf('抵(抵押)') == -1 && item.jfjfz != '是') {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('体验区') != -1 || this.versionType.indexOf('连云港') != -1 || this.versionType.indexOf('延安') != -1) {
              this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
            } else {
              this.$bit.router.push('/detail_zjr', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }
          } else if (item.llywmc.indexOf('现房') != -1) {
            this.$bit.router.push('/detail_xf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('期房') != -1) {
            this.$bit.router.push('/detail_qf', { ywbh: item.ywbh, ywxh: item.hddyxh });
          } else if (item.llywmc.indexOf('存量房') != -1) {
            if (this.versionType.indexOf('重庆') != -1 || this.versionType.indexOf('体验区') != -1 || this.versionType.indexOf('连云港') != -1 || this.versionType.indexOf('延安') != -1) {
              if (item.sjywmc.indexOf('抵(抵押)') > 0) {
                if (this.versionType.indexOf('重庆') != -1) {
                  this.$bit.router.push('/detail_diya', { ywbh: item.ywbh, ywxh: item.hddyxh });
                } else {
                  this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
                }
              }
              if (item.sjywmc.indexOf('存量房买卖合同注销') >= 0 || item.sjywmc.indexOf('存量房买卖注销') >= 0 || item.sjywmc.indexOf('存量房买卖抵(买卖)') >= 0 || item.sjywmc.indexOf('存量房转移（买卖）') >= 0) {
                this.$bit.router.push('/fwmm_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
              } else {
                this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
              }
            } else {
              this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh });
            }

          } else {
            this.$bit.router.push('/detail', { ywbh: item.ywbh, ywxh: item.hddyxh });
          }
        }
      }
    },
    goReviewsFn(item) {
      this.$bit.router.push('/yw_reviews', { ywbh: item.ywbh, ywxh: item.hddyxh });
    },
    goReviewsListFn(item) {
      this.$bit.router.push('/yw_reviews_list', { ywbh: item.ywbh, ywxh: item.hddyxh });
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

<style lang="scss" src="./list_history.scss" scoped></style>
