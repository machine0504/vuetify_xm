<div></div><template>
    <div class="page-list px-4 py-3" v-if="!isLoad">
      <!-- 提示信息 -->
    <template>
        <div class="tip-div" ref="tipDiv"></div>
    </template>
      <!-- 查询 -->
    <template>
        <div class="search-div" ref="searchDiv">
            <template >
                <div class="r">
                <!-- 面对面 -->
                <template>
                    <bit-input class="search-input" v-model="searchData.xmmc" auto-grow label="项目名称" placeholder="请输入项目名称"></bit-input>
                    <!-- <bit-input class="search-input" v-model="searchData.xmzl" auto-grow label="项目坐落" placeholder="项目坐落"></bit-input> -->
                </template>
                <v-btn class="search-btn mb-1 ml-2 mt-1" large color="primary" @click="searchFn">
                    <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                    搜索
                </v-btn>
                </div>
            </template>
        </div>
    </template>
    <div class="create-btn-div" >
        <span  class="create-btn" title="申请" @click.prevent="wxzjsq">申请</span>
    </div>
      <!-- 查询结果 -->
      <template>
        <div ref="resultRef" class="result-div mt-1 mt-md-4 mt-lg-6">
          <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH - 1" item-key="uuid" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort :expanded.sync="expanded" :show-select="showSelect" :single-select="false" v-model="selected" v-tablePullLoading:[listLoad]="pullLoadingFn">
            <template v-slot:header.data-table-select></template>
            <!-- 按钮 -->
            <template v-slot:item.btns="{ item }">
              <template>
                <v-btn class="ml-1 l0" color="primary" @click="switchExpandFn(item)">
                  楼盘表
                  <v-icon style="width: 10px; margin-top: 2px">mdi-chevron-right</v-icon>
                </v-btn>
              </template>
            </template>
            <template v-slot:expanded-item="{ headers, item }">
              <td :colspan="headers.length" class="py-3 px-3 pt-2">
                <lpb :hddy="ywdy.hddy" :zl="item.zl" :data="item.lpb" :height="+resultRefH - 150" ref="lpb" :showSelectMs="showSelectMs"></lpb>
              </td>
            </template>
     
  
            <!-- 备注 -->
            <template v-slot:item.bz="{ item }">
              <template>
                <span v-if="item.bz" style="color: #ff5252">{{ item.bz }}</span>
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
      </template>

  
    </div>
  </template>
  
  <script>
  import {
    formRules
  } from "@/common/validate-rules.js";
  import lpb from "@/components/modules/lpb.vue";
  export default {
    name: "wxzj_s_f",
    components: {
      lpb
    },
    data() {
      return {
        formRules,
        grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
        versionType: window.baseConfig.versionType,
        xzqhdmArr: [],
        isLoad: true,
        listLoad: true,
        resultRefH: 0,
        selectDivShow: false,
        jfjfz: false,
        xmmc: "",
        pageData: {
          currPageNo: 1, //当前页
          pageSize: 20, //每页显示多少
          pageTotal: 0, //总页数
          total: 0, //总数
        },
        headers: [],
        listData: [],
        showSelect: false,
        selected: [],
        ywxh: "",
        ywdy: {},
        searchData: {
          grqch: "",
          dqdwlb: "",
          zjhm: "",
          zl: "",
        },
        dwlistDialog: false,
        dwlistData: [],
        //读卡时带入yd地址
        ydgr_dz: "",
        multipleModel: false,
        expanded: [],
        showSelectMs:true,
      
      };
    },
    created() { 
  
    },
    watch: {},
    async mounted() {
      this.isLoad = true;
      let size = Math.ceil(window.innerHeight / 50) + 2;
      console.log("pagesize", size);
      this.pageData.pageSize = size > 5 ? size : 5;
      this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
      if (this.$root.$children[0].$refs.externalDevices) {
        this.externalDevices = this.$root.$children[0].$refs.externalDevices;
      }
    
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
          this.searchFn(true)
        }
      },
      //初始化
      async init() {
        if (this.$route.query.ywxh) {
          await this.$loading.show();
          this.ywxh = this.$route.query.ywxh;
          //资规发起 不初始赋值
          this.pageData.currPageNo = 1;
          this.listData = [];
          await this.getYwdyFn(async () => {
            this.headerFn();
            this.isLoad = false;
            this.listLoad = false;
            await this.$loading.hide();
            this.btnTypeFn();
          });
        } else {
          this.$confirm("业务序号不能为空!", [{
            text: "知道了"
          }]);
          return false;
        }
      },
      //初始化header
      headerFn() {
        this.selected = [];
        this.headers = [{
            text: "小区/院号",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            width: "20%",
            value: "xq",
            },
            {
            text: "坐落",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            width: "30%",
            value: "zl",
            },
            {
            text: "操作",
            align: "center",
            sortable: false,
            class: "bit-table-header",
            width: "20%",
            value: "btns",
            },
        ];
      },
      //根据ywxh获取业务定义
      async getYwdyFn(callback) {
        await this.$api.getYwdy({
          ywmcxh: this.ywxh
        }).then(async (res) => {
          this.ywdy = res;
          if (this.ywdy.ywxl.length == 0) {
            this.ywdy.ywxl.push(this.ywdy.hddy);
          }
          if (callback) {
            callback();
          }
        });
      },
      //搜索
      async searchFn(connect) {
        this.$http.post('/businesslpb/getLpbZh1', {...this.searchData,ywxh: this.ywxh,...this.pageData,...{dqdwlb: this.grInfo.dqdwlb,llywmc: this.ywdy.hddy.llywmc,sjywmc: this.ywdy.hddy.sjywmc,},}, {bitload: false}).then(res=>{
            if (connect == true) {
                this.listData = [...this.listData,...res.zh1.filter((val) => {val.uuid = this.$bit.uuid();return val;}),];
            } else {
                this.listData = res.zh1.filter((val) => {val.uuid = this.$bit.uuid();return val;});
                this.isLoad = false;
            }
           this.$loading.hide();
           this.listLoad = false;
        })
      },
      //按钮判断
      btnTypeFn() {
        this.isLoad = false;
        //动态设置高度
        let timer = setTimeout(() => {
          clearTimeout(timer);
          let tipDivHeight =
            this.$refs.tipDiv && this.$refs.tipDiv.offsetHeight ?
              this.$refs.tipDiv.offsetHeight :
              0;
          let btnHeight =
            this.$refs.btn && this.$refs.btn.$el.offsetHeight ?
              this.$refs.btn.$el.offsetHeight :
              0;
          let searchDivHeight =
            this.$refs.searchDiv && this.$refs.searchDiv.offsetHeight ?
              this.$refs.searchDiv.offsetHeight :
              0;
          let selectDivHeight =
            this.$refs.selectDiv && this.$refs.selectDiv.offsetHeight ?
              this.$refs.selectDiv.offsetHeight :
              0;
          console.log(tipDivHeight, searchDivHeight, selectDivHeight, btnHeight);
          this.$refs.resultRef.style.height = `calc(100% - ${
            btnHeight + tipDivHeight + searchDivHeight + selectDivHeight + 12
            }px)`;
          this.resultRefH = this.$refs.resultRef.offsetHeight;
        }, 0);
        this.$loading.hide();
      },
      async switchExpandFn(item) {
        this.$loading.show()
        let index = this.expanded.findIndex((val) => val.uuid === item.uuid);
        if (item.lpb) {
          await this.$loading.show();
          if (index != -1) {
            this.expanded.splice(index, index > -1 ? 1 : 0);
          } else {
            if (this.singleExpand) {
              this.expanded = [];
              setTimeout(() => {
                this.expanded.push(item);
              }, 0);
            } else {
              setTimeout(() => {
                this.expanded.push(item);
              }, 0);
            }
          }
          await this.$loading.hide();
        } else {
          await this.$loading.show();
          await this.$http
          let obj = {
            ywxh: this.ywxh,
            ...item,
            xmmc: item.xmmc,
            grqch: item.dwqch ? item.dwqch : this.grInfo.dwinfo.dwqch,
            zjhm: item.dwzjhm ? item.dwzjhm : this.grInfo.dwinfo.zjhm,
            dqdwlb: this.grInfo.dwinfo.dwlb,
            llywmc: this.ywdy.hddy.llywmc,
            sjywmc: this.ywdy.hddy.sjywmc,
          }
          this.$http.post(
              "/businesslpb/getlpb", {
              ...obj
            }, {
              bitload: false
            }
            )
            .then(async (res) => {
              if (res.lpb) {
                item.lpb = this.$bit.housesGroupFn(
                  res.lpb, {},
                  this.resultRefW - 24
                );
                if (index != -1) {
                  this.expanded.splice(index, index > -1 ? 1 : 0);
                } else {
                  if (this.singleExpand) {
                    this.expanded = [];
                    setTimeout(() => {
                      this.expanded.push(item);
                    }, 0);
                  } else {
                    setTimeout(() => {
                      this.expanded.push(item);
                    }, 0);
                  }
                }
                await this.$loading.hide();
              } else {
                await this.$loading.hide();
                await this.$confirm("未查询到该幢下户信息!", [{
                  text: "知道了"
                },]);
              }
            })
            .catch(async (err) => {
              await this.$loading.hide();
              await this.$confirm("该幢下还未建户信息,请先建户!", [{
                text: "知道了"
              },]);
            });
        }
      },
      //处理选择的房屋信息
      dealSelectHFn() {
        let returnData = [];
        this.listData.forEach((zh) => {
          let lszh = Object.assign({}, zh);
          delete lszh.hList;
          delete lszh.hlist;
          delete lszh.lpb;
          lszh.hlist = [];
          if (zh.lpb) {
            zh.lpb.dy.forEach((dy) => {
              dy.c.forEach((c) => {
                c.h.forEach((h) => {
                  if (h.sfyx == "1") {
                    let hObj = {
                      ...h
                    };
                    lszh.hlist.push(hObj);
                  }
                });
              });
            });
            if (lszh.hlist && lszh.hlist.length > 0) {
              returnData.push(lszh);
            }
          }
        });
        return returnData;
      },

      async wxzjsq() {
        this.$loading.show();
        let zhlist = this.dealSelectHFn();
        console.log(zhlist);
        if (zhlist.length < 1) {
            this.$loading.hide();
            this.$message.warning("请先选择不动产!");
            return false;
        }
        let data = {
            ywxh: this.ywxh,
            ...zhlist[0].hlist[0],
            dwqch:zhlist[0].dwqch,
            grqch:zhlist[0].dwqch,
            zjhm:zhlist[0].dwzjhm,
            ...{
            dqdwlb: this.grInfo.dqdwlb,
            llywmc: this.ywdy.hddy.llywmc,
            sjywmc: this.ywdy.hddy.sjywmc,
           
            },
        };
        this.$http.post("/businesslpb/getHouseDetail", data, {bitload: false}).then(async (res) => {
            let indexModulesData = await this.$bit.modulesDataFn(res);
            console.log(123545552,indexModulesData)
            indexModulesData.ywxh = this.ywxh;
            indexModulesData.businessinfo.wqxtywzt = zhlist[0].hlist[0].ywxl ?
                zhlist[0].hlist[0].ywxl :
                "";
            indexModulesData.hd.ywxlxh = this.ywdy.ywxl[0].ywdyxh;
            indexModulesData = this.$bit.addJDGRFn(
                indexModulesData,
                this.ywdy.hddy
            );
            indexModulesData = this.$bit.addJDQLFn(
                indexModulesData,
                this.ywdy.hddy,
                this.grInfo
            );
            
            //加入多个房子
            indexModulesData.yd_f.zhlist = zhlist;
            //初始化快递信息
            indexModulesData = this.$bit.initKDXXFn(indexModulesData);
            //生成业务
            await this.$bit.saveFn(indexModulesData, this.ywdy.hddy, this.ywxh, "").then(async (res) => {
                await this.$loading.hide();
                await this.$message.success("业务创建成功!");
                await this.$bit.router.replace("/detail_wxzj", {
                    ywbh: res,
                    ywxh: this.ywxh,
                });
                });
            });
        },
     
    },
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
  
  .list-item {
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    min-height: initial;
    line-height: 22px;
    padding: 10px;
    font-size: 16px;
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