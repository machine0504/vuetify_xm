<template>
  <div class="page-list px-4 py-3" v-if="!isLoad">
    <!-- 提示信息 -->
    <template>
      <div class="tip-div" ref="tipDiv">
        <template v-if="isMiddleman">
          <span>{{zjrData.userinfo.grqch}}({{zjrData.dwinfo.dwqch}})邀请您授权!</span>
          <span>{{nameExit(ywdy.hddy.sjywmc)}}</span>
        </template>
      </div>
    </template>
    <!-- 查询-->
    <template>
      <div class="search-div" ref="searchDiv">
        <template v-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1">
          <div class="r" v-if="ywdy.hddy.hdczqllb!='抵押权'">
            <template v-if="versionType.indexOf('铜陵')>=0">
              <template v-if="$route.query.ywxh=='92300'">

              </template>
              <template v-else>
                <bit-input class="search-input" required v-model="searchData.grqch" auto-grow label="全称" placeholder="请输入全称"></bit-input>
                <bit-input class="search-input" required v-model="searchData.zjhm" auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
                <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
                <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
                  <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
                  搜索
                </v-btn>
              </template>
            </template>
            <template v-else>
              <bit-input class="search-input bit-search-input" v-model="searchData.query" auto-grow label="关键词" placeholder="请输入关键词">
                <template v-slot:bitappend>
                  <template>
                    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="esSearchFn">
                      <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                      搜索
                    </v-btn>
                  </template>
                </template>
              </bit-input>
            </template>
          </div>
          <div class="r" v-else>
              <bit-input v-if="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'" class="search-input" :disabled="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'?false:true"  v-desensitize="{ type: 'name', value: searchData.grqch }" auto-grow label="全称" placeholder="请输入全称"></bit-input>
              <bit-input v-if="versionType.indexOf('铜陵')<0||grInfo.dqdwlb != '有房家庭'" class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>

              <bit-input v-if="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'" class="search-input" :disabled="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'?false:true"   v-desensitize="{ type: 'idCard', value: searchData.zjhm }" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <bit-input v-if="versionType.indexOf('铜陵')<0||grInfo.dqdwlb != '有房家庭'" class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>

            <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入28位不动产单元号"></bit-input>
            <bit-input v-if=" versionType.indexOf('铜陵') != -1" class="search-input" v-model="searchData.jyywzmzshm"  auto-grow label="备案号" placeholder="请输入备案号"></bit-input>
            <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
              <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
              搜索
            </v-btn>
          </div>
        </template>

        <template v-if="versionType.indexOf('铜陵')>=0&&ywdy.hddy.sjywmc.indexOf('期房买卖')>=0">
          <div class="r" >
            <template>
              <bit-input v-if="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'" class="search-input" :disabled="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'?false:true"   v-desensitize="{ type: 'name', value: searchData.grqch }" auto-grow label="全称" placeholder="请输入全称"></bit-input>
              <bit-input v-if="versionType.indexOf('铜陵')<0||grInfo.dqdwlb != '有房家庭'" class="search-input" v-model="searchData.grqch" required auto-grow label="全称" placeholder="请输入全称"></bit-input>

              <bit-input v-if="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'" class="search-input" :disabled="versionType.indexOf('铜陵')>=0&&grInfo.dqdwlb == '有房家庭'?false:true"   v-desensitize="{ type: 'idCard', value: searchData.zjhm }" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>
              <bit-input v-if="versionType.indexOf('铜陵')<0||grInfo.dqdwlb != '有房家庭'" class="search-input" v-model="searchData.zjhm" required auto-grow label="证件号码" placeholder="请输入证件号码"></bit-input>

              <bit-input class="search-input" v-model="searchData.hdjdydm" auto-grow label="不动产单元号" placeholder="请输入不动产单元号"></bit-input>
              <bit-input class="search-input" v-model="searchData.jyywzmhm" auto-grow label="备案号" placeholder="请输入备案号"></bit-input>
              <bit-input class="search-input" v-model="searchData.djywzmzshm" auto-grow label="所有权证号" placeholder="输入所有权证号,可精确查找"></bit-input>
              <bit-input class="search-input" v-model="searchData.fwzl" auto-grow label="坐落" placeholder="输入坐落,可精确查找"></bit-input>
              <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="getListDataFn_tl">
                <v-icon size="20" style="width: 10px;margin-top: 4px;margin-right: 6px;">mdi-magnify</v-icon>
                搜索
            </v-btn>
            </template>
          </div>
    
        </template>
      </div>
    </template>
    <!-- 多选 暂无多选-->
    <template>
      <div ref="selectDiv" class="select-div">
        <!-- <v-switch v-if="!isMiddleman" class="bit-list-switch" v-model="showSelect" label="住宅+车库(车位)" @change="headerFn"></v-switch> -->
      </div>
    </template>
    <!-- 查询结果 -->
    <template>
      <div ref="resultRef" class="result-div mt-1 mt-md-3 mt-lg-3">
        <v-data-table
        	class="bit-table-2" 
        	ref="bitTable2Ref" 
        	:headers="headers" 
        	:items="listData" 
        	:height="resultRefH-1" 
        	item-key="uuid" 
        	:mobile-breakpoint="959" 
        	hide-default-footer 
        	fixed-header 
        	disable-pagination 
        	disable-filtering 
        	disable-sort 
        	:show-select="showSelect" 
        	:single-select="false" 
        	v-model="selected" 
        	v-tablePullLoading:[listLoad]="pullLoadingFn"
        >
          <template v-slot:header.data-table-select></template>
          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <!-- 注销业务 房 -->
            <v-btn v-if="
                  ywdy.hddy.sjywmc == '期房预抵押注销' " 
                  class="ml-1 l0" color="primary" @click="createDYZXYWFn(item)">
                  申请
                <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
            </v-btn>
            <template v-else-if="ywdy.hddy.sjywmc.indexOf('注销')!=-1||grInfo.dwinfo.dwlb.indexOf('有房家庭')!=-1">
              <v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
                申请
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <!-- 业务办理 幢 -->
            <template v-else>
              <v-btn class="ml-1 l0" color="primary" @click="goLpbFn(item)">
                楼盘表
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
          </template>

          <!-- 是否已查封 -->
          <template v-slot:item.sfcf="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.sfcf == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfcf }}</span>
              <span v-else style="font-weight: 700;">{{ item.sfcf }}</span>
            </template>
          </template>

          <!-- 是否已抵押 -->
          <template v-slot:item.sfdy="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.sfdy == '是'" style="color: #ff5252;font-weight: 700;">{{ item.sfdy }}</span>
              <span v-else style="font-weight: 700;">{{ item.sfdy }}</span>
            </template>
          </template>

          <!-- 备注 -->
          <template v-slot:item.bz="{ item }">
            <template>
              <span v-if="item.bz" style="color: #ff5252;">{{item.bz}}</span>
            </template>
          </template>

          <!-- 权利人列 -->
          <template v-slot:item.grqch="{ item }">
            <span v-desensitize="{ type: 'name', value: item.grqch }"></span>
          </template>
          <!-- 是否已落宗 -->
          <template v-slot:item.hdjdydm="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span v-if="item.hdjdydm && item.hdjdydm.length == 28" style="font-weight: 700;">是</span>
              <span v-else style="color: #ff5252;font-weight: 700;">否</span>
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
  name: 'list_qf',
  components: {},
  data() {
    return {
      nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      isLoad: true,
      listLoad: true,
			resultRefH:0,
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
    this.searchData = this.$getSearch('list_qf')
    this.isLoad = true;
    let size = Math.ceil(window.innerHeight / 40) + 2;
    console.log('pagesize', size)

    this.pageData.pageSize = size > 50 ? size : 50;
    
    if (this.$route.query) {
      if (this.$route.query.type == 'middleman') {
        this.isMiddleman = true;
      }
    }
    console.log(this.isMiddleman)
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
        if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
          await this.getListDataFn1();
        } else {
          await this.getListDataFn();
        }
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
          //搜索条件赋值登录人
          if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
            if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
              this.searchData.grqch = this.grInfo.grqch;
              this.searchData.zjhm = this.grInfo.zjhm;
              this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
            } else if (this.grInfo.dwinfo.dwlb.indexOf('开发企业') != -1) {
              this.searchData.grqch = this.grInfo.dwinfo.dwqch;
              this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
              this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
            }
          } else {
            if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
              this.searchData.grqch = this.grInfo.grqch;
              this.searchData.zjhm = this.grInfo.zjhm;
              this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
            } else if (this.grInfo.dwinfo.dwlb.indexOf('开发企业') != -1) {
              this.searchData.grqch = this.grInfo.dwinfo.dwqch;
              this.searchData.zjhm = this.grInfo.dwinfo.zjhm;
              this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
            }
          }
          this.headerFn();
          await this.getZJRDataFn(async () => {
            if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
              if (this.ywdy.hddy.hdczqllb == '抵押权') {
                this.btnTypeFn();
              } else {
                await this.getListDataFn1(true);
              }
            } else {
              if (this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
                if (this.versionType.indexOf('马鞍山') != -1) {
                  await this.$loading.hide();
                  let inputConfig = [{ text: '合同编号', value: 'htbh', type: 'input' }]
                  this.$inputDialog({...inputConfig,},async res => {
                    console.log(res)
                    this.searchData = { ...res }
                    await this.getListDataFn2(true);
                  })
                } else {
                  await this.getListDataFn2(true);
                }
              } else {
                await this.getListDataFn(true);
              }
            }
          })
        });
      } else {
        this.$confirm('业务序号不能为空!', [{ text: '知道了' }]);
        return false;
      }
    },
    //初始化header
    headerFn() {
      this.selected = [];
      if (this.ywdy.hddy.sjywmc.indexOf('注销') != -1 || this.grInfo.dwinfo.dwlb.indexOf('有房家庭') != -1) {
        this.headers = [
          { text: '权利人', align: 'center', sortable: false, class: 'bit-table-header', value: 'grqch' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
          { text: '是否已查封', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfcf' },
          { text: '是否已抵押', align: 'center', sortable: false, class: 'bit-table-header', value: 'sfdy' },
          { text: '是否已落宗', align: 'center', sortable: false, class: 'bit-table-header', value: 'hdjdydm' },
          { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', value: 'ghyt' },
          { text: '备注', align: 'center', sortable: false, class: 'bit-table-header', value: 'bz' },
          { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', width: '10%', value: 'btns' }
        ];
      } else if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
        this.headers = [
          { text: '小区/院号', align: 'center', sortable: false, class: 'bit-table-header', value: 'xq' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
          { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', value: 'btns' }
        ];
      } else {
        this.headers = [
          { text: '小区/院号', align: 'center', sortable: false, class: 'bit-table-header', value: 'xq' },
          { text: '坐落', align: 'center', sortable: false, class: 'bit-table-header', value: 'zl' },
          { text: '操作', align: 'center', sortable: false, class: 'bit-table-header', value: 'btns' }
        ];
      }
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
    //期房获取数据
    getListDataFn_tl(){
      this.$loading.show()
      this.getListDataFn()
    },
    async getListDataFn(btnFn) {
      await this.$http.post('/businesslpb/getLpbZh1', { ...this.searchData, ywxh: this.ywxh, ...this.pageData, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }, { bitload: false }).then(async res => {
        if (this.pageData.currPageNo == 1) {
          this.listData = res.zh1.filter(val => { val.uuid = this.$bit.uuid(); return val });
        } else {
          this.listData = [...this.listData, ...res.zh1.filter(val => { val.uuid = this.$bit.uuid(); return val })];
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
    //注销获取数据
    async getListDataFn1(btnFn) {
      let url, postData;
      if (this.ywdy.hddy.hdczqllb == '抵押权') {
        url = '/zxyw/business/dyzx/list';
        postData = { ...this.searchData, ywxh: this.ywxh, ...this.pageData, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } };
        await this.$http.post(url, postData, { bitload: false }).then(async res => {
          if (this.pageData.currPageNo == 1) {
            this.listData = res.filter(val => { val.uuid = this.$bit.uuid(); return val });
          } else {
            this.listData = [...this.listData, ...res.filter(val => { val.uuid = this.$bit.uuid(); return val })];
          }
          this.listLoad = false;
          if (btnFn) {
            this.btnTypeFn();
          } else {
            this.isLoad = false;
            await this.$loading.hide();
          }
        })
      } else {
        //不动产预购商品房注销登记 2025.6.27
        if(versionType.indexOf('铜陵')>=0&&this.$route.query.ywxh=='92300'){
          await this.$http.post('/spqf/business/house/list',{
            ...this.searchData,
            ywxh: this.ywxh,
            ...this.pageData,
            houseType: "",
            ...{
              dqdwlb: this.grInfo.dqdwlb,
              llywmc: this.ywdy.hddy.llywmc
            },
          },{
            bitload: false
          }).then(async res=>{
            console.log(res)
              this.listData = res.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              });
            this.isLoad = false;
            this.listLoad = false;
            await this.$loading.hide();
          })
        }else{
          url = '/bms/search/queryFangInEs';
          postData = { ...{ dwqch: this.searchData.grqch, dwzjhm: this.searchData.zjhm, query: this.searchData.query }, ywxh: this.ywxh, ...this.pageData, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } };
          await this.$http.post(url, postData, { bitload: false }).then(async res => {
            if (this.pageData.currPageNo == 1) {
              this.listData = res.rows.filter(val => { val.uuid = this.$bit.uuid(); return val });
            } else {
              this.listData = [...this.listData, ...res.rows.filter(val => { val.uuid = this.$bit.uuid(); return val })];
            }
            this.listLoad = false;
            if (btnFn) {
              this.btnTypeFn();
            } else {
              this.isLoad = false;
              await this.$loading.hide();
            }
          })
        }
      }
    },
    //中途上车 购房人发起
    async getListDataFn2(btnFn) {
      if(this.versionType.indexOf('铜陵') != -1 &&this.ywxh&&this.ywxh=='15851'){
        //铜陵期房预抵押
        await this.$http.post('/spqf/business/house/list',{
          ...this.searchData,
          zl: this.searchData.fwzl,
          ywxh: this.ywxh,
          ...this.pageData,
          houseType: "",
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
        },{
          bitload: false
        }).then(async res=>{
          console.log(res)
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
          this.isLoad = false;
          this.listLoad = false;
          await this.$loading.hide();
        })
      }else{
        await this.$http.post('/businesswqba/getwqbalist', { ...this.searchData, ywxh: this.ywxh, ...this.pageData, ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc } }, { bitload: false }).then(async res => {
          this.listData = res.filter(val => { val.uuid = this.$bit.uuid(); return val });
          console.log(this.listData)
          this.listLoad = false;
          if (btnFn) {
            this.btnTypeFn();
          } else {
            this.isLoad = false;
            await this.$loading.hide();
          }
          if (this.listData.length === 0) {
            this.$confirm('该用户名下未查询到新建商品房备案信息,无法申请办理该业务!', [{
              text: '知道了',
              onPress: () => {
                this.$bit.router.back();
              }
            }]);
          }
        })
      }
    },
    //搜索 现在只有注销的有搜索
    async searchFn() {
      await document.activeElement.blur();
      if (!this.searchData.grqch) {
        await this.$message.warning('请输入全称');
        return false;
      }
      if (!this.searchData.zjhm) {
        await this.$message.warning('请输入证件号码');
        return false;
      }
      await this.$loading.show();
      this.$setSearch('list_qf',this.searchData)
      this.pageData.currPageNo = 1;
      await this.getListDataFn1();
    },
    //搜索
    async esSearchFn() {
      await this.$loading.show();
      this.$setSearch('list_qf',this.searchData)
      this.pageData.currPageNo = 1;
      await this.getListDataFn1();
    },

    //跳转楼盘表
    goLpbFn(item) {
      if (this.isMiddleman) {
        this.$bit.router.push('/louPanBiao', { ...this.$route.query, ywxh: this.ywxh, ...this.searchData, ...item }, true)
      } else {
        this.$bit.router.push('/louPanBiao', { ywxh: this.ywxh, ...this.searchData, ...item }, true)
      }
    },
    //申请业务
    async goApplyFn(item, callback) {
      if (callback == void 0) {
        callback = false;
      }
      let yzData = {};
      yzData.ywxh = this.ywxh;
      yzData.fwxx = [
        {
          ...item
        }
      ];
      //判断能否做业务
      if (item.infoComplete && item.infoComplete == true) {
        if (this.ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1) {
          item.sfcjdyyw = '是';
        }
        await this.$http.post('/v2/business/validateCanDone', yzData).then(async res => {
          console.log(callback)
          if (callback) {
            callback();
          } else {
            if (this.$route.query.ywxlxh) {
              this.$bit.router.push(`/applyzy_qf?ywxlxh=${this.$route.query.ywxlxh}`, { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
            } else {
              this.$bit.router.push('/applyzy_qf', { ywxh: this.ywxh, ...this.searchData, houseArr: [item] }, true);
            }
          }
        })
      } else {
        await this.$confirm(`${item.infoCompleteTips}`, [{ text: '知道了' }]);
      }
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
        this.$refs.resultRef.style.height = `calc(100% - ${btnHeight + tipDivHeight + searchDivHeight + selectDivHeight + 12}px)`;
				this.resultRefH = this.$refs.resultRef.offsetHeight;
      }, 0)
      console.log("上拉加载:", this.listLoad)
      this.$loading.hide();
    },
    //获取经纪人信息
    async getZJRDataFn(callback) {
      if (this.isMiddleman) {
        await this.$http.post('/v2/business/getInfoByToken', { tokenInfo: this.$route.query.tokenInfo }, { bitload: false }).then(async res => {
          this.zjrData = res;
          if (callback) {
            callback();
          }
        })
      } else {
        if (callback) {
          callback();
        }
      }
    },
    async createDYZXYWFn(item) {
      await this.$loading.show();
      let houseArr = [item];
      for (var index = 0; index < houseArr.length; index++) {
        let url = "/zxyw/business/dyzx/info"
        let val = houseArr[index]
        let data = {
          ...this.paramData,
          ywxh: this.ywxh,
          ...val,
          ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc
          },
        }
        await this.$http
          .post(url, data, {
            bitload: false
          })
          .then(async (res) => {
            let indexModulesData = await this.$bit.modulesDataFn(res);
            //注销
            if (this.ywdy.hddy.sjywmc.indexOf("注销") != -1) {
              if (this.$bit.isJDFn(indexModulesData, this.ywdy.hddy) == "是") {
                indexModulesData = await this.$bit.addDLRFn(
                  indexModulesData,
                  this.ywdy.hddy,
                  "jd"
                );
              }
              if (this.$bit.isYDFn(indexModulesData, this.ywdy.hddy) == "是") {
                indexModulesData = await this.$bit.addDLRFn(
                  indexModulesData,
                  this.ywdy.hddy,
                  "yd"
                );
              }
              if (
                indexModulesData.jd_ql &&
                indexModulesData.jd_ql.dyq &&
                indexModulesData.jd_ql.dyq.length > 0
              ) { }
            }
            indexModulesData.ywxh = this.ywxh;
            if (this.sjly) {
              indexModulesData.hd.sjly = this.sjly;
            }
            if (this.$route.query.ywxlxh) {
              indexModulesData.hd.ywxlxh = this.$route.query.ywxlxh;
              indexModulesData.hd.ywxlxhAbled = false;
            } else {
              indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            }
            indexModulesData.sfcjdyyw = val.sfcjdyyw;
            //获取联系信息
            console.log(111231323, indexModulesData);
            await this.$bit
              .getLxxxFn(indexModulesData, this.ywdy.hddy)
              .then(async (resModulesData) => {
                indexModulesData = resModulesData;
                //初始化快递信息
                indexModulesData = this.$bit.initKDXXFn(indexModulesData);
                //获取房屋信息之后先保存一次,即先生成业务编号
                if (index == 0) {
                  this.modulesData = indexModulesData;
                } else {
                  indexModulesData.glywbh = this.ywbh;
                }
                console.log("初次保存的数据:", indexModulesData);
                await this.$bit
                  .saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "")
                  .then(async (res1) => {
                    if (index == 0) {
                      this.ywbh = res1;
                    }
                    if (index == houseArr.length - 1) {
                      await this.$loading.hide();
                      await this.$message.success("业务生成成功!");
                      await this.$bit.router.push("/detail_staff", {
                        ywbh: this.ywbh,
                        ywxh: this.ywxh,
                      });
                    }
                  });
              });
          })
          .catch(async (err) => {
            await this.$loading.hide();
          });
      }
    },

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
