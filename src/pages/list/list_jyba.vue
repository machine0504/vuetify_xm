<template>
  <div class="page-list px-4 py-3" v-if="!isLoad">
    <!-- 查询-->
    <template>
      <div class="search-div" ref="searchDiv">
        <template>
          <div class="r">
            <bit-input class="search-input bit-search-input" v-model="searchData.query" auto-grow label="关键词" placeholder="请输入关键词">
              <template v-slot:bitappend>
                <template>
                  <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                    <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                    搜索
                  </v-btn>
                </template>
              </template>
            </bit-input>
          </div>
        </template>
      </div>
    </template>
    <!-- 查询结果 -->
    <template>
      <div ref="resultDiv" class="result-div mt-1 mt-md-3 mt-lg-3" v-pullLoading:[listLoad]="pullLoadingFn">
        <v-data-table class="bit-table" :headers="headers" :items="listData" item-key="uuid" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort :show-select="showSelect" :single-select="false" v-model="selected">
          <template v-slot:header.data-table-select></template>
          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <!-- 注销业务 房 -->
            <template>
              <v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
                申请
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn class="ml-1 l0" color="primary" @click="goDetailFn(item)">
                详情
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
          </template>

          <!-- 备注 -->
          <template v-slot:item.bz="{ item }">
            <template>
              <span v-if="item.bz" style="color: #ff5252;">{{item.bz}}</span>
            </template>
          </template>

          <!-- 未获取到或匹配到数据 -->
          <template v-slot:no-data>
            <bit-empty tip="未查询到信息"></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip="未查询到信息"></bit-empty>
          </template>
        </v-data-table>
      </div>
    </template>

  </div>
</template>

<script>
import { nameExit } from '@/pages/apply/name';
export default {
  name: 'list_xf',
  components: {},
  data() {
    return {
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      ydrData: [{}],
      versionType: window.baseConfig.versionType,
      isLoad: true,
      listLoad: true,
      pageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },
      headers: [],
      listData: [],
      showSelect: false,
      selected: [],
      ywxh: '',
      ywdy: {},
      searchData: {
        grqch: '',
        dqdwlb: '',
        zjhm: '',
        jyywzmzsh: '',
        hdjdydm: '',
        query: ''
      },
      btnType: {},
      zjrData: {},
      isMiddleman: false
    };
  },
  created() { },
  watch: {},
  async mounted() {
    this.isLoad = true;
    let size = Math.ceil(window.innerHeight / 50) + 2;
    console.log('pagesize', size)
    this.pageData.pageSize = size > 5 ? size : 5;
    await this.init();
  },
  async beforeRouteEnter(to, from, next) {
    next();
  },
  methods: {
    //上拉加载
    async pullLoadingFn() {
      if (this.listLoad == false) {
        await this.$loading.show();
        this.pageData.currPageNo++;
        this.listLoad = true;
        await this.getListDataFn1();
      }
    },
    //初始化
    async init() {
      if (this.$route.query.ywxh) {
        await this.$loading.show();
        this.ywxh = this.$route.query.ywxh;
        console.log('初始化...')
        this.pageData.currPageNo = 1;
        this.listData = [];
        await this.getYwdyFn(async () => {
          this.headerFn();
          await this.getListDataFn1(true);
        });
      } else {
        this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
        return false;
      }
    },
    //初始化header
    headerFn() {
      this.selected = [];
      this.headers = [
        { text: '创建时间', align: 'center', sortable: false, class: 'bit-table-header', value: 'cjsjstr' },
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', value: 'ywbh' },
        { text: '业务名称', align: 'center', sortable: false, class: 'bit-table-header', value: 'sjywmc' },
        { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zzl' },
        { text: '当前步骤', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdmc' },
        { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', value: 'btns' }
      ];

    },
    //根据ywxh获取业务定义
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

    //变更获取数据
    async getListDataFn1(btnFn) {
      let url = '/bms/search/pageSearch';
      let postData = { ...{ query: this.searchData.query }, type: 'all', zt: 1, xtmcSrc: '交易系统', ...this.pageData, };
      await this.$http.post(url, postData, { bitload: false }).then(async res => {
        console.log(res)
        if (this.pageData.currPageNo == 1) {
          this.listData = res.rows;
        } else {
          this.listData = [...this.listData, ...res.rows];
        }
        this.listLoad = false;
        if (btnFn) {
          this.btnTypeFn();
        } else {
          this.isLoad = false;
          await this.$loading.hide();
        }
      })

    },
    //搜索
    async searchFn() {
      await this.$loading.show();
      this.pageData.currPageNo = 1;
      await this.getListDataFn1();
    },
    //详情
    async goDetailFn(item) {
      console.log(item)
      await this.$loading.show();
      if (item.llywmc.indexOf('补证换证') != -1) {
        this.$bit.router.push('/detail_clf', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('资金名录关联') != -1) {
        this.$bit.router.push('/newzjjg_directory_relation', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('期转现') != -1) {
        this.$bit.router.push('/detail_qzx', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('账户管理') != -1) {
        this.$bit.router.push('/zhglDetail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (this.versionType.indexOf('汉中') != -1 && item.llywmc.indexOf('户新建') != -1) {
        this.$bit.router.push('/detail_zhxj', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('房屋权属查询证明') != -1) {
        this.$bit.router.push('/ownershipSearch', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('标注') != -1) {
        this.$bit.router.push('/detail_bz', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('测绘成果备案') != -1) {
        this.$bit.router.push('/detail_chxjsl', { ywbh: item.ywbh, ywxh: item.hddyxh });
      } else if (item.llywmc.indexOf('从业主体管理限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('从业主体管理解除限制') != -1) {
        this.$bit.router.push('/limit_detail', { ywbh: item.ywbh, ywxh: item.hddyxh })
      } else if (item.llywmc.indexOf('价格备案') != -1) {
        this.$bit.router.push('/detail_ysjgba', { ywbh: item.ywbh, ywxh: item.hddyxh })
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
    //申请业务
    async goApplyFn(item, callback) {
      if (callback == void 0) {
        callback = false;
      }
      let data = await this.$api.queryDetailData({ ywbh: item.ywbh })
      console.log(data)
      data.ywxh = this.ywxh
      data.ssywbh = data.ywbh
      data.ywbh = null
      data.hd = {};
      data.hd.ywxlxh = this.ywdy.ywdy.ywdyxh; //业务序号细类
      await this.$api.saveData(data).then(async res => {
        this.$bit.router.push('/detail_xf', { ywbh: res, ywxh: this.ywxh });
      })
    },

    //按钮判断
    btnTypeFn() {
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let tipDivHeight = (this.$refs.tipDiv && this.$refs.tipDiv.offsetHeight) ? this.$refs.tipDiv.offsetHeight : 0;
        let btnHeight = (this.$refs.btn && this.$refs.btn.$el.offsetHeight) ? this.$refs.btn.$el.offsetHeight : 0;
        let searchDivHeight = (this.$refs.searchDiv && this.$refs.searchDiv.offsetHeight) ? this.$refs.searchDiv.offsetHeight : 0;
        let selectDivHeight = (this.$refs.selectDiv && this.$refs.selectDiv.offsetHeight) ? this.$refs.selectDiv.offsetHeight : 0;
        console.log(tipDivHeight, searchDivHeight, selectDivHeight, btnHeight);
        this.$refs.resultDiv.style.height = `calc(100% - ${btnHeight + tipDivHeight + searchDivHeight + selectDivHeight + 12}px)`;
      }, 0)
      console.log("上拉加载:", this.listLoad)
      this.$loading.hide();
    }

  }
};
</script>

<style lang="scss" scoped>
.page-list {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.tip-div {
  padding: 0 16px;
  text-align: center;
  line-height: 20px;
  span {
    display: block;
  }
}
.result-div {
  width: 100%;
  overflow: hidden;
  overflow-y: scroll;
}
.create-btn-div {
  position: fixed;
  right: 60px;
  bottom: 100px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.create-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1976d2;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 1;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
  font-size: 15px;
}
.select-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 16px;
}
@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    .r {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      margin-bottom: 10px;
      .search-input {
        flex: 2;
        margin-right: 20px;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .search-div {
    .r {
      text-align: right;
    }
  }
}
</style>
