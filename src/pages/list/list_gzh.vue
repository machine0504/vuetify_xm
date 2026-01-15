<template>
  <div class="bit-page-container" v-if="!isLoad">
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
            <template v-if="pageSetData.searchArea.keywordArr.length==1">
              <bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :required="search.required" :key="index" class="search-input  bit-search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label">
                <template v-slot:bitappend>
                  <template>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                      <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                      搜索
                    </v-btn>
                  </template>
                </template>
              </bit-input>
            </template>
            <template v-if="pageSetData.searchArea.keywordArr.length>1">
              <bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :required="search.required" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                搜索
              </v-btn>
            </template>
          </div>
        </div>
      </div>
      <!-- 切换区域 -->
      <div class="switch-area" ref="switchRef">
        <div class="switch-div" v-if="pageSetData.switchArea.show">
          <!-- <v-switch :disabled="listData.length<2" class="bit-list-switch" label="住宅+车库(车位)" v-model="multipleMode"></v-switch> -->
        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" :mobile-breakpoint="959" item-key="uuid" hide-default-footer fixed-header single-expand :expanded.sync="expanded" disable-pagination disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn">
          <!-- 多选 -->
          <template v-slot:item.multipleSelect="{item}">
            <template v-if="multipleMode">
              <bit-checkbox v-model="listSelectArr" :items="[{text:'',value:item}]"></bit-checkbox>
            </template>
          </template>
          <!-- 业务名称 -->
          <template v-slot:item.sjywmc="{ item }">
            <span>{{nameExit(item.sjywmc)}}</span>
          </template>

          <!-- 操作 -->
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="applyFn(item)">
              申请
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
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
    </div>
  </div>
</template>

<script>
import notice from '@/components/notice/notice.vue';
import { nameExit } from '@/pages/apply/name';
export default {
  name: 'list_gzh',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { notice },
  data() {
    return {
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      isLoad: true,
      urlObj: {},
      searchData: {},
      pageSetData: {},
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少

      },
      resultRefH: 0,
      resultRefW: 0,
      multipleMode: false,
      listLoad: false,
      headers: [],
      listData: [],
      listSelectArr: [],
      ywdy: {},
      ywxh: '',
      expanded: [],
      singleExpand: true,

    };
  },
  async mounted() {
    this.urlObj = this.$route.query;
    console.log(99999999, this.urlObj);
    await this.init()
  },
  methods: {
    //上拉加载
    async pullLoadingFn() {
      if (!this.listLoad) {
        await document.activeElement.blur();
        await this.$loading.show()
        this.listLoad = true;
        this.tablePageData.currPageNo++;
        await this.getListDataFn();
      }
    },
    //初始化
    async init() {
      await this.$loading.show();
      this.ywxh = this.urlObj.ywxh;
      this.isLoad = true;
      this.listLoad = true;
      if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
        this.searchData.grqch = this.grInfo.grqch;
        this.searchData.zjhm = this.grInfo.zjhm;
        this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
      } else if (this.grInfo.dwinfo.dwlb.indexOf('有房单位') != -1) {
        this.searchData.grqch = this.grInfo.dwinfo.dwqch;
        this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
        this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
      } else {
        this.searchData.grqch = '';
        this.searchData.zjhm = '';
        this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
      }
      let size = Math.ceil(window.innerHeight / 50) + 2;
      console.log('pagesize', size);
      this.tablePageData.pageSize = size > 5 ? size : 5;
      await this.headersFn();
      await this.pageSetAreaShowFn();
      await this.getYwdyFn(async () => {
        await this.getListDataFn();
        let timer = setTimeout(() => {
          clearTimeout(timer);
          this.pageSetAreaHeightFn();
          this.$loading.hide();
        }, 0)
      })
    },
    //页面区域显示设置
    pageSetAreaShowFn() {
      this.pageSetData = {
        scrollArea: {
          show: false,
          text: ''
        },
        tipArea: {
          show: false,
          text1: '',
          text2: '',
        },
        searchArea: {
          show: true,
          keywordArr: [
            {
              label: '全称',
              value: 'grqch',
              required: true,
              type: 'input'
            },
            {
              label: '证件号码',
              value: 'zjhm',
              required: true,
              type: 'input'
            }
          ]
        },
        switchArea: {
          show: false
        },
        btnArea: {
          show: false
        }
      }
      this.pageSetData.searchArea = false;
      if (this.ywxh == '15821') {
        this.pageSetData = {
          scrollArea: {
            show: false,
            text: ''
          },
          tipArea: {
            show: false,
            text1: '',
            text2: '',
          },
          searchArea: {
            show: true,
            keywordArr: [
              {
                label: '',
                value: 'query',
                required: true,
                type: 'input'
              },
            ]
          },
          switchArea: {
            show: false
          },
          btnArea: {
            show: false
          }
        }
      }

    },
    //页面区域高度设置
    pageSetAreaHeightFn() {
      let scrollRefH = this.$refs.scrollRef ? this.$refs.scrollRef.offsetHeight : 0,
        tipRefH = this.$refs.tipRef ? this.$refs.tipRef.offsetHeight : 0,
        searchRefH = this.$refs.searchRef ? this.$refs.searchRef.offsetHeight : 0,
        switchRefH = this.$refs.switchRef ? this.$refs.switchRef.offsetHeight : 0,
        btnRef = this.$refs.btnRef ? this.$refs.btnRef.offsetHeight : 0;
      this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH}px)`;
      this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH + tipRefH + searchRefH + switchRefH + btnRef}px)`;
      this.resultRefH = this.$refs.resultRef.offsetHeight;
      this.resultRefW = this.$refs.resultRef.offsetWidth;
      if (this.$bit.deviceType === 'PC') {
        try {
          this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `calc(100% + 17px)`;
        } catch (e) {
          //TODO handle the exception
        }
      } else {
        try {
          this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
        } catch (e) {
          //TODO handle the exception
        }
      }

    },
    //列表头部
    headersFn() {
      this.headers = [
        { text: '业务编号', align: 'center nowrap', value: 'ywbh' },
        { text: '业务名称', align: 'center', value: 'sjywmc' },
        { text: '转出方', align: 'center', value: 'yd' },
        { text: '转入方', align: 'center', value: 'jd' },
        { text: '坐落', align: 'center', value: 'zl' },
        { text: '操作', align: 'center nowrap', value: 'btns' }
      ];
    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1 && this.grInfo.dwinfo.dwlb.indexOf('有房单位') == -1 && this.ywxh != '15821') {
        if (!this.searchData.grqch) {
          await this.$message.warning('请输入全称');
          return false;
        }
        if (!this.searchData.zjhm) {
          await this.$message.warning('请输入证件号码');
          return false;
        }
      }
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await this.getListDataFn();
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
    //获取列表数据
    async getListDataFn(btnFn) {
      let url = '';
      let getListData = {};
      url = '/bms/search/pageQueryBaywSimple';
      getListData = { ...this.tablePageData }
      await this.$http.post(url, { ...getListData, ...this.searchData,ywxh:this.ywxh }, { bitload: false }).then(async res => {
        if (this.tablePageData.currPageNo == 1) {
          this.listData = res.rows.filter(val => { val.uuid = this.$bit.uuid(); return val });
        } else {
          this.listData = [...this.listData, ...res.rows.filter(val => { val.uuid = this.$bit.uuid(); return val })];
        }
        this.listLoad = false;
        this.isLoad = false;
        console.log(51, this.listData)
        await this.$loading.hide();
      })
    },
    //生成业务
    async applyFn(item) {
      await this.$loading.show();
      //根据一体化YWBH 查询七大段
      await this.$api.queryDetailData({ ywbh: item.ywbh }).then(async res => {
        //更内容
        if (this.ywxh == '15821'||this.ywxh=='15981') {
          let indexModulesData = await this.$bit.modulesDataFn({}, this.ywdy.hddy);
          let yd_gr = [];
          let jd_gr = [];
          res.yd_gr.forEach(val => {
            if (val.grlb == '出让方' || val.grlb == '抵押人' || val.grlb == '出租方' || val.grlb == '被限制方') {
              yd_gr.push(val);
            }
          })
          res.jd_gr.forEach(val => {
            if (val.grlb == '受让方' || val.grlb == '抵押权人' || val.grlb == '承租方' || val.grlb == '限制方') {
              jd_gr.push(val);
            }
          })
          indexModulesData.ssywbh = res.ywbh;
          indexModulesData.yd_f = res.yd_f;
          indexModulesData.yd_gr = yd_gr;
          indexModulesData.yd_ql = res.yd_ql;
          indexModulesData.jd_gr = jd_gr;
          indexModulesData.jd_ql = res.jd_ql;
          indexModulesData.ywxh = this.ywxh;
          indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;

          //添加代理人
          if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
            indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
            indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'jd');
          }

          //添加当前人为中间人...
          if (this.grInfo.dwinfo.dwlb === '经纪企业') {
            indexModulesData.zjr.push({
              dwlb: this.grInfo.dwinfo.dwlb,
              dwqch: this.grInfo.dwinfo.dwqch,
              dwxh: this.grInfo.dwinfo.dwxh,
              grqch: this.grInfo.userinfo.grqch,
              grxh: this.grInfo.userinfo.grxh,
              zjhm: this.grInfo.userinfo.zjhm,
              zjlb: this.grInfo.userinfo.zjlb,
              zjrlb: '经纪企业'
            });
          }
          console.log(indexModulesData)
          //保存
          await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
            await this.$message.success('业务生成成功!');
            await this.$loading.hide();
            if(this.ywxh=='15981'){
              await this.$bit.router.push('/detail_xf', { ywbh: res1, ywxh: this.ywxh });
              return false
            }
            await this.$bit.router.push('/detail_qf', { ywbh: res1, ywxh: this.ywxh });
          })
        } else {
          //更人
          if (this.ywxh == 15802) {
            res.ywbh = ''
            res.hd.ywbh = ''
            res.ywxh = 15802
            res.hd.ywxlxh = 15801
            res.ssywbh = item.ywbh
          } else if (this.ywxh == 15811) {
            //更物
            res.ywbh = ''
            res.hd.ywbh = ''
            res.jd_f = res.yd_f
            res.ywxh = 15811
            res.hd.ywxlxh = 15810
            res.ssywbh = item.ywbh
          }
          //保存
          await this.$bit.saveFn(res, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
            await this.$message.success('业务生成成功!');
            await this.$loading.hide();
            await this.$bit.router.push('/detail_qf', { ywbh: res1, ywxh: this.ywxh });
          })
        }
      })
    }

  }
};
</script>

<style lang="scss" scoped>
.bit-page-container {
  position: fixed;
  top: 60px;
  padding: 0 !important;
  height: calc(100% - 60px) !important;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  z-index: 1;
}
.content-area {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  overflow: hidden;
}
.tip-area {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  .tip-div {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    span {
      text-align: center;
    }
  }
}
.search-area {
  width: 100%;
}
.switch-area {
  width: 100%;
  .switch-div {
    display: flex;
    justify-content: flex-end;
  }
}
.result-area {
  width: 100%;
  flex: 1;
  box-sizing: border-box;
}
.btn-area {
  width: 100%;
  .btn-tip {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    color: #f0ad4e;
    span {
      margin-top: 3px;
    }
  }
  .btn-div {
    display: flex;
    justify-content: center;
    align-items: center;
    .font-size-16 {
      font-size: 16px;
    }
  }
}
@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    margin-top: 6px;
    .r {
      width: 80%;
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
    margin-top: 6px;
    .r {
      text-align: right;
    }
  }
}
</style>
