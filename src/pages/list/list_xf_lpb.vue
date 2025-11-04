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
              <bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input  bit-search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label">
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
              <bit-input v-for="(search,index) in pageSetData.searchArea.keywordArr" :key="index" class="search-input" v-model="searchData[search.value]" auto-grow :label="search.label" :placeholder="search.placeholder?search.placeholder:'请输入'+search.label"></bit-input>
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

        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" :mobile-breakpoint="959" item-key="uuid" hide-default-footer fixed-header :single-expand="singleExpand" :expanded.sync="expanded" disable-pagination disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn">
          <!-- 操作 -->
          <template v-slot:item.btns="{ item }">
            <v-btn   class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="switchExpandFn(item)">
              楼盘表
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>

            <!-- <v-btn v-if="versionType.indexOf('盐城')>=0" class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="goLpbFn(item)">
              楼盘表
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn> -->
          </template>
          <!-- 楼盘表 -->
          <template v-slot:expanded-item="{ headers,item }">
            <td :colspan="headers.length" class="py-3 px-3 pt-2">
              <lpb :jzhwzht="item.jzhwzht" :hddy="ywdy.hddy" :zl="item.zl" :data="item.lpb" :showSelectMs="selectMs" :height="+resultRefH-150" :width="resultRefW-24" ref="lpb"></lpb>
            </td>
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
import lpb from '@/components/modules/lpb.vue';
import { nameExit } from '@/pages/apply/name';
export default {
  name: 'list_f',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: { notice, lpb },
  data() {
    return {
      nameExit,
      paramId: null,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      isLoad: true,
      urlObj: {},
      searchData: {},
      pageSetData: {},
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },
      resultRefH: 0,
      resultRefW: 0,
      listLoad: false,
      headers: [],
      listData: [],
      listSelectArr: [],
      ywdy: {},
      ywxh: '',
      expanded: [],
      singleExpand: true,
      isMiddleman: false,
      isAgent: false,
      jfjfz: false,
      hasDy:false,
      selectMs:true,
    };
  },
  async mounted() {
    if (this.$route.query && this.$route.query.ywxh) {
      this.ywxh = this.$route.query.ywxh;
      if (this.$route.query.type == 'middleman') {
        this.isMiddleman = true;
      } else if (this.$route.query.type == 'agent') {
        this.isAgent = true;
      }
      if (+this.$route.query.jfjfz == 1) {
        this.jfjfz = true;
      }
      await this.init()
    } else {
      await this.$confirm('缺少ywxh!', [{ text: '知道了', onPress: () => { this.$bit.router.back() } }])
    }
  },
  methods: {
    goLpbFn(item) {
      this.$bit.router.push('/louPanBiao', { ...this.$route.query, ywxh: this.ywxh, ...this.searchData, ...item }, true)
    },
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
      this.isLoad = true;
      this.listLoad = true;
      let size = Math.ceil(window.innerHeight / 50) + 2;
      console.log('pagesize', size);
      this.tablePageData.pageSize = size > 5 ? size : 5;
      await this.getYwdyFn(async () => {
        await this.headersFn();
        await this.pageSetAreaShowFn();
        if (this.$bit.isStaffFn({}, this.ywdy.hddy) === '是') {
          this.searchData.grqch = '';
          this.searchData.zjhm = '';
          this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
        } else if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
          this.searchData.grqch = this.grInfo.grqch;
          this.searchData.zjhm = this.grInfo.zjhm;
          this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
        } else {
          this.searchData.grqch = this.grInfo.dwinfo.dwqch;
          this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
          this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
        }
        if (this.$bit.isStaffFn({}, this.ywdy.hddy) === '是') {
          this.listLoad = false;
          this.isLoad = false;
        } else {
          await this.getListDataFn();
        }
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
              label: '幢坐落',
              value: 'zl',
              type: 'input'
            }
          ]
        },
        switchArea: {
          show: false
        },
        btnArea: {
          show: true,
          tip: '请先选择不动产!',
          btns: [
            {
              text: '申请',
              fn: async () => {
                await this.validateFwsflz();
              }
            }
          ]
        }
      }
      if(this.versionType.indexOf('铜陵') != -1){
        if(this.ywxh == '15951' || this.ywxh == '17709'){
          this.pageSetData.searchArea.keywordArr.push({
            label: '备案号',
            value: 'jyywzmzshm',
            type: 'input'
          })
        }
        
      }
      if (this.$bit.isStaffFn({}, this.ywdy.hddy) === '是') {
        if (this.versionType.indexOf('延安') != -1) {
          this.pageSetData.searchArea = {
            show: true,
            keywordArr: [
              {
                label: '开发企业全称',
                value: 'grqch',
                type: 'input'
              },
              {
                label: '坐落',
                value: 'zl',
                type: 'input'
              },
              {
                label: '项目名称',
                value: 'xmmc',
                type: 'input'
              }
            ]
          }
        } else {
          this.pageSetData.searchArea = {
            show: true,
            keywordArr: [
              {
                label: '全称',
                value: 'grqch',
                type: 'input'
              },
              {
                label: '幢坐落',
                value: 'zl',
                type: 'input'
              }
            ]
          }
        }

      }
      // if(this.versionType.indexOf('盐城') != -1&&(this.ywdy.hddy.sjywmc == '现房买卖'||this.ywdy.hddy.sjywmc == '现房买卖抵')){
      //   this.pageSetData.btnArea.show = false
      // }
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
      if (this.versionType.indexOf('延安') != -1) {
        this.headers = [
          { text: '项目名称', align: 'center', value: 'xmmc' },
          { text: '建筑物名称', align: 'center', value: 'lh' },
          { text: '坐落', align: 'center', value: 'zl' },
          { text: '操作', align: 'center nowrap', value: 'btns' },
        ];
      } else {
        this.headers = [
          { text: '幢', align: 'center', value: 'lh' },
          { text: '坐落', align: 'center', value: 'zl' },
          { text: '操作', align: 'center nowrap', value: 'btns' },
        ];
      }
    },
    //switchExpandFn
    async switchExpandFn(item) {
      let index = this.expanded.findIndex(val => val.uuid === item.uuid);
      if (item.lpb) {
        if (index != -1) {
          this.expanded.splice(index, index > -1 ? 1 : 0);
        } else {
          if (this.singleExpand) {
            this.expanded = [];
            setTimeout(() => {
              this.expanded.push(item)
            }, 0)
          } else {
            setTimeout(() => {
              this.expanded.push(item)
            }, 0)
          }
        }
      } else {
        await this.$loading.show();
        await this.$http.post("/businesslpb/getlpb", { ...this.searchData, ywxh: this.ywxh, ...item }, { bitload: false }).then(async res => {
          if (res.lpb) {
            //20241219zh要求添加 全部房屋能够发起业务
            let changelpb = res.lpb
            let sfgb = false
            if(this.$route.query.ywxh == 15951&&this.$route.query.ywxlxh&&this.$route.query.ywxlxh=='18297'){
              sfgb = true
            }
            if(this.$route.query.ywxh == 15951&&this.$route.query.ywxlxh&&this.$route.query.ywxlxh=='18298'){
              sfgb = true
            }
            if(this.$route.query.ywxh == 15951&&this.$route.query.jfjfz&&this.$route.query.jfjfz=='1'){
              sfgb = true
            }
            if(this.$route.query.ywxh == 17709&&this.$route.query.jfjfz&&this.$route.query.jfjfz=='1'){
              sfgb = true
            }
            if(this.versionType.indexOf('延安')>=0&&sfgb){
              changelpb.forEach(h=>{
                h.syq = "true"
                // h.dyq = "true"
                // h.xzq = "true"
                h.ywxl = '可售'
              })
            }
            item.lpb = this.$bit.housesGroupFn(changelpb, this.ywdy.hddy);
            if (index != -1) {
              this.expanded.splice(index, index > -1 ? 1 : 0);
            } else {
              if (this.singleExpand) {
                this.expanded = [];
                setTimeout(() => {
                  this.expanded.push(item)
                }, 0)
              } else {
                setTimeout(() => {
                  this.expanded.push(item)
                }, 0)
              }
            }
            await this.$loading.hide();
          } else {
            await this.$loading.hide();
            await this.$confirm('未查询到该幢下户信息!', [{ text: '知道了' }])
          }
        }).catch(async err => {
          console.log(err)
          await this.$loading.hide();
          await this.$confirm('该幢下还未建户信息,请先建户!', [{ text: '知道了' }])
        })
      }
    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await this.getListDataFn();
    },
    //根据ywxh获取业务定义
    async getYwdyFn(callback) {
      await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
        this.ywdy = res;
        if(this.versionType.indexOf('盐城')>=0&&this.ywdy.hddy.sjywmc.indexOf('现房买卖')>=0){
					this.selectMs = false
				}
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
      if(this.versionType.indexOf('铜陵') != -1){
        if(this.ywxh == '15951' || this.ywxh == '17709'){
          if(this.searchData.jyywzmzshm == ''||this.searchData.jyywzmzshm == null||this.searchData.jyywzmzshm == null){
            this.searchData.jyywzmzshm = 0
          }
        }
      }
      let url = '';
      let getListData = {};
      getListData = { ...this.searchData, ...this.tablePageData, ywxh: this.ywxh, dqdwlb: this.grInfo.dwinfo.dwlb, llywmc: this.ywdy.hddy.llywmc }
     
      url = '/businesslpb/getLpbZh1';

      await this.$http.post(url, getListData, { bitload: false }).then(async res => {
        if (this.tablePageData.currPageNo == 1) {
          this.listData = res.zh1.filter(val => { val.uuid = this.$bit.uuid(); return val });

        } else {
          this.listData = [...this.listData, ...res.zh1.filter(val => { val.uuid = this.$bit.uuid(); return val })];

        }
        this.listLoad = false;
        this.isLoad = false;
        await this.$loading.hide();
      })
    },
    //处理选择的房屋信息
    dealSelectHFn() {
      let returnData = [];
      this.listData.forEach(zh => {
        let lszh = Object.assign({}, zh);
        delete lszh.hList;
        delete lszh.hlist;
        delete lszh.lpb;
        lszh.hlist = [];
        if (zh.lpb) {
          zh.lpb.dy.forEach(dy => {
            dy.c.forEach(c => {
              c.h.forEach(h => {
                if (h.sfyx == '1') {
                  let hObj = { ...h };
                  lszh.hlist.push(hObj);
                }
              })
            })
          })
          if (lszh.hlist && lszh.hlist.length > 0) {
            returnData.push(lszh);
          }
        }
      })
      return returnData;
    },
	//校验房屋是否可申请
	async validateFwsflz(){
	  if(this.ywxh=='15951' && this.versionType.indexOf('北海') >= 0){//北海现房买卖新建校验不动产落宗情况20230927
		  let postZhArr = this.dealSelectHFn();
		  if (postZhArr.length < 1) {
			await this.$loading.hide();
			await this.$message.warning('请先选择不动产!');
		  } else {
			let validateArr = [];
			postZhArr.forEach(val => {
			  validateArr = [...validateArr, ...val.hlist];
			})
			let sendData = {};
			sendData.ywxh = this.ywxh;
			sendData.fwxx = [];
			for(let i = 0; validateArr.length > i; i++){
				let bbb = {};
				bbb.fbm = validateArr[i].fbm;
				bbb.fh = validateArr[i].fh;
				sendData.fwxx.push(bbb);
			}	
			this.$http.post("/v2/business/validate/checkFwlzzt", sendData).then(async res => {//校验房屋状态
				if(res && res.indexOf('请确认是否继续提交业务') != -1){
					 this.$confirm(res, [
						  {
							text: '取消'
						  },
						  {
							text: '确认',
							onPress: async () => {
								await  this.applyFn();
							}
						  }
					  ])
				}else{
					await  this.applyFn();
				}
			}).catch(async err => {
			  console.log("err",err);
			  await this.$loading.hide();
			});
		  }
	  }else{
		await this.applyFn();
	  }
	},
    //申请业务
    async applyFn() {
      await this.$loading.show();
      let postZhArr = this.dealSelectHFn();
      if (postZhArr.length < 1) {
        await this.$loading.hide();
        await this.$message.warning('请先选择不动产!');
      } else {
        let validateArr = [];
        postZhArr.forEach(val => {
          validateArr = [...validateArr, ...val.hlist];
        })
        //校验 选择房屋 状态ywxl一致
        let canNext = true;
        for (let val of validateArr) {
          if (val.ywxl != validateArr[0].ywxl) {
            canNext = false;
            break;
          }
        }
        if(this.versionType.indexOf('邢台')>=0&&this.ywdy.hddy.sjywmc == '现房抵押'){
          canNext = true
        }
        if (canNext) {
          let zjrObj = null;
          //判断登录人是否是将登权利人
          if (this.isAgent) {
            zjrObj = {
              dwlb: this.grInfo.dwinfo.dwlb,
              dwqch: this.grInfo.dwinfo.dwqch,
              dwxh: this.grInfo.dwinfo.dwxh,
              grqch: this.grInfo.grqch,
              grxh: this.grInfo.grxh,
              zjhm: this.grInfo.zjhm,
              zjlb: this.grInfo.zjlb,
              zjrlb: '代理人'
            }
          }
		  //校验是否可申请
          await this.$http.post("/v2/business/validateCanDone", { ywxh: this.ywxh, fwxx: validateArr }, { bitload: false }).then(async response => {
            await this.$loading.hide();
            await this.inputDialogFn(async inputRes => {
              //获取每个房子的七大段 应校验权利人是否一致~
              await this.$loading.show();
              await this.$http.all(this.postArrFn(validateArr, inputRes)).then(async res => {
                let jdqlsyqArr = [];
                let jdgrArr = [];
                res.forEach(modulesData => {
                  if (modulesData.jd_gr && modulesData.jd_gr.length > 0) {
                    modulesData.jd_gr.forEach(gr => {
                      if (gr.qllb == this.ywdy.hddy.hdczqllb && (gr.grlb == '受让方' || gr.js == '受让方')) {
                        jdgrArr.push(gr)
                      }
                    })
                  }
                  if (modulesData.jd_ql && modulesData.jd_ql.syq && modulesData.jd_ql.syq.length > 0) {
                    modulesData.jd_ql.syq.forEach(syq => {
                      syq.fbm = modulesData.yd_f.zhlist[0].hlist[0].fbm;
                      syq.hdjdydm = modulesData.yd_f.zhlist[0].hlist[0].hdjdydm;
                      syq.zl = modulesData.yd_f.zhlist[0].hlist[0].zl;
                      jdqlsyqArr.push(syq);
                    })
                    postZhArr.forEach(zh => {
                      if (zh.hlist) {
                        zh.hlist.forEach(h => {
                          if ((h.fbm && h.fbm == modulesData.yd_f.zhlist[0].hlist[0].fbm) || (h.hdjdydm && h.hdjdydm == modulesData.yd_f.zhlist[0].hlist[0].hdjdydm) || (h.zl && h.zl == modulesData.yd_f.zhlist[0].hlist[0].zl)) {
                            h.cjjg = modulesData.jd_ql.syq[0].cjjg;
                          }
                        })
                      }
                    })
                  }
                })
                let indexModulesData = await this.$bit.modulesDataFn(res[0]);
                indexModulesData.yd_f.zhlist = postZhArr;
                indexModulesData.jd_ql.syq = jdqlsyqArr;
                indexModulesData.jd_gr = jdgrArr;
                indexModulesData.ywxh = this.ywxh;
                indexModulesData.businessinfo.wqxtywzt = validateArr[0].ywxl ? validateArr[0].ywxl : '';
                if (this.$route.query.ywxlxh) {
                  indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
                  indexModulesData.hd.ywxlxhAbled = false;
                } else {
                  indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
                }
                indexModulesData = await this.$bit.modulesDataFn(indexModulesData);
                if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
                  indexModulesData.sfcjdyyw = '是';
                }
                //交房即发证
                if (+this.jfjfz) {
                  indexModulesData.hd.jfjfz = '是';
                }
                //获取联系信息
                await this.$bit.getLxxxFn(indexModulesData, this.ywdy.hddy).then(async (resModulesData) => {
                  indexModulesData = resModulesData;
                  //添加当前人为代理人...
                  if (this.zjrData && this.$bit.isJDFn(indexModulesData, this.ywdy.hddy) != '是') {
                    indexModulesData.zjr.push(zjrObj);
                  }
                  //添加代理人
                  if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') == -1) {
                    indexModulesData = this.$bit.addDLRFn(indexModulesData, this.ywdy.hddy, 'yd');
                  }
                  //初始化快递信息
                  indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                  //获取房屋信息之后先保存一次,即先生成业务编号
                  //await this.$loading.hide();
                  console.log('初次保存的数据:', indexModulesData)
                  //北海 现房 带押交易
							    if((this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('邢台')!=-1)&&this.ywxh=='15951'){
                    let dq_grqch=''
                    let dq_zjhm=''
                    let dq_fbm=''
                    let dq_fh=''
                    let dq_bdcdyh=''
                    let dq_zl=''
                    indexModulesData.yd_gr.map( val => {
                      if ( val.grlb=='出让方' ) {
                        dq_grqch=val.grqch
                        dq_zjhm=val.zjhm
                        return
                      }
                    });
                    indexModulesData.yd_f.zhlist.forEach(v=>{
                        v.hlist.forEach(m=>{
                          dq_fbm=m.fbm
                          dq_fh=m.fh
                          dq_zl=m.zl
                          dq_bdcdyh=m.hdjdydm
                        })
                    })
                    await this.$http.post('/v2/business/validate/validateCheckFwDyzt',{
                      fwxx:[{
                        fbm:dq_fbm,
                        fh:dq_fh,
                        zl:dq_zl,
                        bdcdyh:dq_bdcdyh,
                        grqch:dq_grqch,
                        zjhm:dq_zjhm,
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
                      if(this.hasDy&&(this.versionType.indexOf('北海')!=-1||this.versionType.indexOf('邢台')!=-1)){
                        delete indexModulesData.hd.ywxlxh
                      }
                        await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                          await this.$loading.hide();
                          await this.$message.success('业务生成成功!');
                          if (this.$bit.isStaffFn({}, this.ywdy.hddy) === '是') {
                            await this.$bit.router.push('/detail_staff', { ywbh: res1, ywxh: this.ywxh });
                          } else {
                            await this.$bit.router.push('/detail_xf', { ywbh: res1, ywxh: this.ywxh });
                          }
                        })
                    })
                  }else{
                    await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, '').then(async res1 => {
                      await this.$loading.hide();
                      await this.$message.success('业务生成成功!');
                      if (this.$bit.isStaffFn({}, this.ywdy.hddy) === '是') {
                        await this.$bit.router.push('/detail_staff', { ywbh: res1, ywxh: this.ywxh });
                      } else {
                        await this.$bit.router.push('/detail_xf', { ywbh: res1, ywxh: this.ywxh });
                      }
                    })
                  }			  
                });
              })
            })
          })
        } else {
          await this.$loading.hide();
          await this.$confirm('选择的房屋状态不一致,无法申请!', [{ text: '知道了' }]);
        }
      }

    },
    //生成请求
    postArrFn(validateArr, postObj) {
      let postArr = [], postObjData = { xfcxtj: {} };
      if (postObj === void 0) {
        postObj = {};
      }
      validateArr.forEach(h => {
        let url, dqdwlb;
        if (this.versionType.indexOf('延安') != -1) {
          url = '/v1/business/getJfjfzDetail';
          dqdwlb = this.grInfo.dqdwlb;
          postObjData.xfcxtj.jyywzmzshm = postObj.jyywzmzshm;
          postObjData.xfcxtj.zjhm = postObj.zjhm;
          postObjData.xfcxtj.zl = h.zl;
        } else {
          url = '/spxf/business/house/info';
          if(this.versionType.indexOf('盐城')>=0){
            url = '/businesslpb/getHouseDetail'
          }
          dqdwlb = this.grInfo.dqdwlb;
        }
        let data = { ...this.searchData, ywxh: this.ywxh, ...h, ...postObjData,jzhwzht:3, ...{ dqdwlb: dqdwlb, llywmc: this.ywdy.hddy.llywmc, sjywmc: this.ywdy.hddy.sjywmc } };
        postArr.push(this.$http.post(url, data, { bitload: false }));
      })
      return postArr;
    },
    //交房即发证 延安
    //输入合同号 买方证件号码
    inputDialogFn(callback) {
      if (this.jfjfz) {
        let inputConfig = [{ text: '合同号', value: 'jyywzmzshm', type: 'input' }, { text: '证件号码', value: 'zjhm', type: 'input', placeholder: '请输入任意一位买方证件号码', ocr: true }];
        this.$inputDialog(inputConfig, async res => {
          callback(res);
        }, async colse => {
          return false;
        })
      } else {
        callback({})
      }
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
