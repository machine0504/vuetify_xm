<template>
  <div>
    <v-row class="wrap" ref="scroll"  >
      <v-col :cols="cols"  class="content" v-pullLoading:[listLoad]="pullLoadingFn" >
        <div class="search">
          <v-text-field
            placeholder="请输入关键词搜索"
            filled
            rounded
            dense
            v-model="query"
            background-color="#fff"
            color="#ccc"
            prepend-inner-icon="mdi-cloud-search-outline"
            class="search-text"
          ></v-text-field>
          <button class="search-btn" @click="init">搜索</button>
        </div>
        <div class="tab-list">
          <v-tabs
            fixed-tabs
            next-icon="mdi-arrow-right-bold-box-outline"
            prev-icon="mdi-arrow-left-bold-box-outline"
            show-arrows
          >
            <v-tabs-slider color="#2E8EFF"></v-tabs-slider>
            <v-tab
              v-for="(item, k) in tab_items"
              :key="k"
              @click="selectTab(item)"
            >
              {{ item }}
            </v-tab>
          </v-tabs>
        </div>
        <div class="yw-list" v-for="(yw,m) in yw_items" :key="m">
          <div class="yw-title">
            <div class="ywmc">{{yw.sjywmc}}</div>
            <div class="ywzt" :class="{ 'ywzt2': yw.zt==1 }">{{yw.hdmc=='审核'? yw.zt? '':yw.hdmc + '-':yw.hdmc + '-'}}{{yw.zt+''=='1'?'已办结':'进行中'}}</div>
          </div>
          <div class="yw-ywbh">
            <v-icon color="#2E8EFF" class="icon" style="display:block">mdi-microsoft-xbox-controller-menu</v-icon>
            <span style="display:block" class="span">业务编号:{{yw.ywbh}}</span>
          </div>
          <div class="yw-ywbh" v-if="yw.sjywmc.indexOf('单位新建')<0">
            <v-icon color="#2E8EFF"  class="icon" style="display:block">mdi-map-marker</v-icon>
            <span style="display:block" class="span">坐落:{{yw.zl}}</span>
          </div>
          <div v-if="yw.sjywmc.indexOf('房源委托')>=0" class="yw-zl">
            <v-icon color="#2E8EFF" class="icon" style="display:block">mdi-account</v-icon>
            <span style="display:block" class="span">产权人姓名:{{yw.grqch}}</span>
          </div>
          <div v-if="yw.sjywmc.indexOf('单位新建')>=0" class="yw-zl">
            <v-icon color="#2E8EFF" class="icon" style="display:block">mdi-account</v-icon>
            <span style="display:block" class="span">所属区域:{{yw.ssxzqhmc}}</span>
          </div>
          <div v-if="yw.sjywmc.indexOf('单位新建')>=0" class="yw-zl">
            <v-icon color="#2E8EFF" class="icon" style="display:block">mdi-account</v-icon>
            <span style="display:block" class="span">单位名称:{{yw.dwqch}}</span>
          </div>
          <div class="yw-cjsj">
            <span style="display:block" class="span">创建时间:{{yw.cjsjstr}}</span>
          </div>
          <div class="yw-cz">
            <button  @click="cancelFn(yw)" v-if="((yw.clfzjjgddfq&&yw.clfzjjgddfq=='true')||yw.sjywmc.indexOf('存量房资金监管')<0||yw.sjywmc.indexOf('存量房资金监管变更')>=0)&&yw.isFQR=='是'&&yw.hdmc == '申请'&&yw.ywbh.length==13"  class="btn" :style="{'color':'#F23F52'}">删除</button>
            <button  @click="goProcessFn(yw)"  class="btn" >进度</button>
            <button  @click="goDetailFn(yw)"  class="btn" >详情</button>
            <!-- <button    v-if="tab=='委托'"  class="btn2" >委托协议</button> -->
            <button  @click="goYSFAPdfViewFn(yw)"  v-if="tab=='网签'||(tab=='全部'&&(yw.sjywmc=='存量房买卖抵(买卖)'||yw.sjywmc=='存量房转移（买卖）'))"  class="btn2" >买卖合同</button>
            <button  @click="goYSFAPdfViewFn(yw)"  v-if="tab=='监管'||(tab=='全部'&&yw.sjywmc=='存量房资金监管')"  class="btn2" >监管协议</button>
            <button  @click="newQianZi(yw)"  v-if="yw.dzzzzt=='1'&&grInfo.dwinfo.dwlb=='有房家庭'&&yw.hdmc=='申请'"  class="btn2" >签名</button>
          </div>
        </div>
      </v-col>
    </v-row>
  </div>
</template>
<script>
export default {
  data() {
    return {
      cols: 8,
      tab_items: ['全部', '委托', '发布', '网签', '监管'],
      yw_items: [],
      tab:'全部',
      search:{},
      yw_cz_btns:[
        {text:'进度'},{text:'详情'},{text:'删除',color:'#F23F52'}
      ],
      listLoad:false,
      query:'',
      versionType: window.baseConfig.versionType,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
    }
  },
  created() {
    if (document.body.clientWidth < 1000) {
      this.cols = 12
    }
    this.init()
  },
  mounted(){
    if(this.grInfo.dwinfo.dwlb=='有房家庭'){
        this.tab_items.push('注册')
    }
  },
  methods: {
    //选择tab
    selectTab(tab) {
      this.tab = tab
      this.init()
    },
    init(){
      this.yw_items  = []
      if(this.tab=='全部'){
        this.search = {currPageNo :1,pageSize :20,...this.$route.query}
        this.$http.post('/bms/search/pageSearch',{...this.search,query:this.query}).then(res=>{
          this.yw_items = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})
        })
      }
      if(this.tab=='委托'){
        this.search = {currPageNo :1,pageSize :20,...this.$route.query}
        this.$http.post('/bms/search/pageQueryCQWeituoList',{...this.search,query:this.query}).then(res=>{
          this.yw_items = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})
        })
      }
      if(this.tab=='发布'){
        this.search = {currPageNo :1,pageSize :20,...this.$route.query}
        this.$http.post('/bms/search/pageQueryCQFyfbList',{...this.search,query:this.query}).then(res=>{
          this.yw_items = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})
        })
      }
      if(this.tab=='网签'){
        this.search = {currPageNo :1,pageSize :20,...this.$route.query}
        this.$http.post('/bms/search/pageQueryCQNonZjjgList',{...this.search,query:this.query,nonZjjg:'false'}).then(res=>{
          this.yw_items = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})
        })
      }
      if(this.tab=='监管'){
        this.search = {currPageNo :1,pageSize :20,...this.$route.query}
        this.$http.post('/bms/search/pageQueryCQzjjgTKList',{...this.search,query:this.query}).then(res=>{
          this.yw_items = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})
        })
      }
      if(this.tab=='注册'){
        this.search = {currPageNo :1,pageSize :20,...this.$route.query}
        this.$http.post('/bms/search/pageQueryGrDwxj',{...this.search,query:this.query}).then(res=>{
          this.yw_items = res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})
        })
      }
    },
    pullLoadingFn(){
      if(!this.listLoad){
        this.listLoad = true
        if(this.tab=='全部'){
          this.search.currPageNo =  this.search.currPageNo + 1
          this.$http.post('/bms/search/pageSearch',{...this.search,query:this.query}).then(res=>{
            this.listLoad = false
            this.yw_items = [...this.yw_items,...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})]
          })
        }
        if(this.tab=='委托'){
          this.search.currPageNo =  this.search.currPageNo + 1
          this.$http.post('/bms/search/pageQueryCQWeituoList',{...this.search,query:this.query}).then(res=>{
            this.listLoad = false
            this.yw_items = [...this.yw_items,...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})]
          })
        }
        if(this.tab=='发布'){
          this.search.currPageNo =  this.search.currPageNo + 1
          this.$http.post('/bms/search/pageQueryCQFyfbList',{...this.search,query:this.query}).then(res=>{
            this.listLoad = false
            this.yw_items = [...this.yw_items,...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})]
          })
        }
        if(this.tab=='网签'){
          this.search.currPageNo =  this.search.currPageNo + 1
          this.$http.post('/bms/search/pageQueryCQNonZjjgList',{...this.search,query:this.query,nonZjjg:'false'}).then(res=>{
            this.listLoad = false
            this.yw_items = [...this.yw_items,...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})]
          })
        }
        if(this.tab=='监管'){
          this.search.currPageNo =  this.search.currPageNo + 1
          this.$http.post('/bms/search/pageQueryCQzjjgTKList',{...this.search,query:this.query}).then(res=>{
            this.listLoad = false
            this.yw_items = [...this.yw_items,...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})]
          })
        }
        if(this.tab=='注册'){
          this.search.currPageNo =  this.search.currPageNo + 1
          this.$http.post('/bms/search/pageQueryGrDwxj',{...this.search,query:this.query}).then(res=>{
            this.listLoad = false
            this.yw_items = [...this.yw_items,...res.rows.filter(val=>{val.uuid = this.$bit.uuid();val.isFQR = this.isFQRFn1(val); return val})]
          })
        }
      }
    },
    btnClick(text,item){
      if(text=='进度'){}
      if(text=='详情'){}
      if(text=='进度'){}
    },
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
			if(this.versionType.indexOf('汉中') != -1&&item.llywmc.indexOf('账户管理') != -1){
				this.$bit.router.push('/zhglDetail', { ywbh: item.ywbh, ywxh: item.hddyxh })
			}else if(this.versionType.indexOf('汉中') != -1&&item.llywmc.indexOf('户新建') != -1){
				this.$bit.router.push('/detail_zhxj', { ywbh: item.ywbh, ywxh: item.hddyxh })
			}else if (item.llywmc.indexOf('房屋权属查询证明') != -1) {
        this.$bit.router.push('/ownershipSearch', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('标注') != -1) {
        this.$bit.router.push('/detail_bz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('测绘成果备案') != -1) {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('从业主体管理限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('从业主体管理解除限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      }
      else {
        if (item.llywmc.indexOf('资金监管节点核定') != -1) {
          this.$bit.router.push('/zjjg_audit', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('出让国有建设用地使用权首次登记') != -1) {
          this.$bit.router.push('/detaile_tddj', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.sjywmc.indexOf('解除合同退款') != -1) {
          this.$bit.router.push('/detail_qf_tk', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf("资金监管冲正") != -1) {
          this.$bit.router.push('/fwcz_clf_cz', { ywbh: item.ywbh, ywxh: item.hddyxh });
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
          }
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
        } else if (item.llywmc.indexOf('房源发布') != -1) {
          this.$bit.router.push('/fwfb_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('房源复核') != -1) {
          this.$bit.router.push('/fwfh_xq', { ywbh: item.ywbh, ywxh: item.hddyxh });
        } else if (item.llywmc.indexOf('单位新建') != -1) {
          this.$bit.router.push('/ctt/res/ndw/yw/detail', {
            ywbh: item.ywbh,
            ywdl: 6518,
            ywxh: item.hddyxh,
          }, true)
        } else {
          if (this.$bit.isStaffFn(item, item) === '是') {
            this.$bit.router.push('/detail_staff', { ywbh: item.ywbh, ywxh: item.hddyxh })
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
              if (item.sjywmc.indexOf('存量房买卖合同注销') >= 0 || item.sjywmc.indexOf('存量房买卖抵(买卖)') >= 0 || item.sjywmc.indexOf('存量房转移（买卖）') >= 0) {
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
    //取消
    async cancelFn(item) {
      //北海存量房买卖删除业务添加校验  如果有买方同意则不允许删除业务 需要买卖双方签字确认才能删除  有子账号则要注销业务才能删除
      if((item.sjywmc=='存量房买卖抵(买卖)'||item.sjywmc=='存量房转移（买卖）')&&this.versionType.indexOf('北海')>=0){
        let sfty = await this.$http.get('/validate/validate/is/agree?ywbh='+item.ywbh)
        if(sfty&&!sfty.isPass){
          if(sfty.sfczzzh){
            this.$confirm('买卖双方已共同申请合同网签备案，无法撤回/删除，需通过“存量房买卖合同网签备案撤销”业务申请解除买卖合同!',[{ text: '确定' }])
            return false
          }
          this.cancelYwFn(item)
          return false
        }
      }
      this.$confirm(`业务编号:${item.ywbh},确认取消此业务?`, [
        { text: '暂不取消' },
        {
          text: '确认取消',
          onPress: async () => {
            this.$loading.show();
            this.$api.ywCancel({ ywbh: item.ywbh, hddyxh: item.hddyxh }).then(async res => {
              this.$loading.hide()
              this.init()
            });
          }
        }
      ]);
    },
    isFQRFn1(item) {
      let isFQR = false;
      let useruuid = item.xgr_useruuid;
      let qllb = item.hdczqllb;
      let dwqch = item.xgrdwqc;
      let dwlb = item.xgrdwjs;
      if (qllb != '限制权') {
        if((qllb == '抵押权'&&item.xgr&&item.sjywmc&&item.sjywmc.indexOf('注销')==-1)||(!useruuid)||(item.xgr&&item.sjywmc&&item.sjywmc.indexOf('测绘成果备案')!=-1)){
          if(item.xgr&&item.xgr.jd_xgr){
            dwlb = item.xgr.jd_xgr.dwlb;
            dwqch = item.xgr.jd_xgr.dwqch;
            useruuid = item.xgr.jd_xgr.useruuid;
          }else if(item.xgr&&item.xgr.yd_xgr){
            dwlb = item.xgr.yd_xgr.dwlb;
            dwqch = item.xgr.yd_xgr.dwqch;
            useruuid = item.xgr.yd_xgr.useruuid;
          }		
        }else{
          if(item.xgr&&item.xgr.yd_xgr){
            dwlb = item.xgr.yd_xgr.dwlb;
            dwqch = item.xgr.yd_xgr.dwqch;
            useruuid = item.xgr.yd_xgr.useruuid;
          }else if(item.xgr&&item.xgr.jd_xgr){
            dwlb = item.xgr.jd_xgr.dwlb;
            dwqch = item.xgr.jd_xgr.dwqch;
            useruuid = item.xgr.jd_xgr.useruuid;
          }
        }
        if (useruuid == this.grInfo.useruuid && dwqch == this.grInfo.dwinfo.dwqch) {
          isFQR = true;
        }
      } else {
        if (this.grInfo.dwinfo && (this.$bit.isStaffFn(item,item)=='是'||this.grInfo.dwinfo.dwlb.indexOf('法院')!=-1|| this.grInfo.dwinfo.dwlb.indexOf('住建')!=-1|| this.grInfo.dwinfo.dwlb.indexOf('资规')!=-1)) {
          isFQR = true;
        }
      }
      return isFQR?'是':'否';
    },
    goYSFAPdfViewFn(item){
      let url =''
      let str= ''
      if(item.sjywmc.indexOf('存量房资金监管')>=0){
          str='交易服务协议'
      }else{
          str='买卖合同'
      }
      this.$http.post('/v1/business/queryPdfForWorkflow', { ywbh: item.ywbh }).then(async res => {
          let processHtData = res;
          if(processHtData.length>0){
              for(let i = 0; processHtData.length > i; i++) {
                  for (let j = 0; processHtData[i].wj.length > j; j++) {
                      if(processHtData[i].wj[j].mc.indexOf(str)!=-1){
                          url=processHtData[i].wj[j].lj;
                      }
                  }
              }
              console.log(url)
			  if(str=='买卖合同'){
				  this.$bit.router.push('/pdf-view',{ pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url), wjmc:"买卖合同", ywbh: item.ywbh });
			  }else if(str=='交易服务协议'){
				  this.$bit.router.push('/pdf-view',{ pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url), wjmc:"交易服务协议", ywbh: item.ywbh });
			  }else{
				  this.$bit.router.push('/pdf-view',{pdfUrl:encodeURIComponent(window.baseConfig.baseUrl + url)});
			  }
          }
      });
    },
     //判断签字是否完成
		async newQianZi(item){
      this.$loading.show()
      let resArr = await Promise.all([this.$http.post('/adiAllPost/dsj-dzyq-getSignTask',{ywbh:item.ywbh}),
                                  this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:item.ywbh})])
      if(resArr[0].isExist&&resArr[1].type=='fail'){
          if(resArr[0].signData.isFinish){ 
              await Promise.all([
                  this.$http.post('/jgdzqz/tldzqzxz',{ywbh:item.ywbh},{bitload:false}),
                  this.$http.post('/jgdzqz/update/updateGrKey',{ywbh:item.ywbh})
              ])
          }
      }
      let  QianZiZhuangTai = await this.$http.post('/adiAllPost/dsj-dzyq-grSealkeyStatus',{ywbh:item.ywbh})
      if(QianZiZhuangTai.status==1){
        if(item.sjywmc=='存量房买卖抵(买卖)'||item.sjywmc=='存量房转移（买卖）'){
          this.$router.push({path:"/qianziiframe",query:{ywbh:item.ywbh,yjnr:'申请买卖'}})
        }else if(item.sjywmc=='房源委托注销'){
          this.$router.push({path:"/qianziiframe",query:{ywbh:item.ywbh,yjnr:'房源委托注销'}})
        }else if(item.sjywmc.indexOf('存量房资金监管')>=0){
          this.$router.push({path:"/qianziiframe",query:{ywbh:item.ywbh,yjnr:'申请资金监管'}})
        }else if(item.sjywmc.indexOf('存量房买卖更内容')>=0){
          this.$router.push({path:"/qianziiframe",query:{ywbh:item.ywbh,yjnr:'申请变更'}})
        }else{
          this.$router.push({path:"/qianziiframe",query:{ywbh:item.ywbh}})
        }
      }else{
        this.$message.error('暂无需要签署的文件数据!')
        this.$loading.hide()
      }
     
      },
  },
}
</script>
<style lang="scss" scoped>
.wrap {
  width: 100vw;
  height: 100vh;
  background: #f2f2f2;
  display: flex;
  justify-content: center;
  margin: 0px;
  overflow: hidden;
  //   padding: 8px 16px 0 16px;
  .content {
    height: 100%;
    overflow: scroll;
    // background: red;
    .search {
      display: flex;
      width: 100%;
      .search-text {
        width: 90%;
      }
      .search-btn {
        margin-left: 20px;
        width: calc(10% - 20px);
        min-width: 100px;
        height: 40px;
        background: #2e8eff;
        border-radius: 20px;
        color: #fff;
      }
    }
    .tab-list {
      margin-bottom: 12px;
    }
    .yw-list {
      width: 100%;
      height: auto;
      background: #fff;
      border-radius: 8px;
      margin-bottom: 12px;
      padding: 16px;
      .yw-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
        .ywmc {
          font-size: 20px;
          font-weight: 500;
          color: #333333;
          font-family: PingFang SC-Bold;
        }
        .ywzt {
          color: #ff4a1b;
          font-size: 14px;
        }
        .ywzt2{
          color: #52c41a;
          font-size: 14px;
        }
      }
      .yw-ywbh{
        display: flex;
        align-items: center;
        .span{
            color: #333333;
            margin-left: 12px;
        }
      }
      .yw-zl{
        display: flex;
        align-items: center;
        
        .span{
            color: #333333;
            margin-left: 12px;
        }
      }
      .yw-cjsj{
        display: flex;
        justify-content: flex-end;
        margin-top: 16px;
        margin-bottom: 16px;
        .span{
            color: #cccccc;
        }
      }
      .yw-cz{
        display: flex;
        justify-content: flex-end;
        .btn{
            width: 60px;
            height: 30px;
            border-radius: 15px;
            background: #fff;
            border: 1px solid #CFCFCF;
            margin-left: 16px;
        }
        .btn2{
            width: 90px;
            height: 30px;
            border-radius: 15px;
            background: #fff;
            border: 1px solid #CFCFCF;
            margin-left: 16px;
        }
      }
    }
  }
}
.content::-webkit-scrollbar{
 
 display:none;/*隐藏滚动条*/
  
}
</style>