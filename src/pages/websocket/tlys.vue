<template>
  <div class="page-list px-4 py-3" v-if="!isLoad">
    <!-- 查询结果 -->
    <template>
      <div
        ref="resultDiv"
        class="result-div mt-1 mt-md-3 mt-lg-3"
        v-pullLoading:[listLoad]="pullLoadingFn"
      >
        <v-data-table
          class="bit-table"
          :headers="headers"
          :items="listData"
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
        >
          <template v-slot:header.data-table-select></template>
          <!-- 按钮 -->
          <template v-slot:item.btns="{ item }">
            <!-- 业务办理 房 -->
            <template
              v-if="
                ywdy.hddy.llywmc.indexOf('存量房') != -1 ||
                ywdy.hddy.llywmc.indexOf('现房') != -1
              "
            >
              <v-btn class="ml-1 l0" color="primary" @click="goApplyFn(item)">
                申请
                <v-icon style="width: 10px; margin-top: 2px"
                  >mdi-chevron-right</v-icon
                >
              </v-btn>
            </template>
            <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
              <v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
                楼盘表
                <v-icon style="width: 10px; margin-top: 2px"
                  >mdi-chevron-right</v-icon
                >
              </v-btn>
            </template>
          </template>

          <!-- 是否已查封 -->
          <template v-slot:item.sfcf="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span
                v-if="item.sfcf == '是'"
                style="color: #ff5252; font-weight: 700"
                >{{ item.sfcf }}</span
              >
              <span v-else style="font-weight: 700">{{ item.sfcf }}</span>
            </template>
          </template>

          <!-- 是否已抵押 -->
          <template v-slot:item.sfdy="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span
                v-if="item.sfdy == '是'"
                style="color: #ff5252; font-weight: 700"
                >{{ item.sfdy }}</span
              >
              <span v-else style="font-weight: 700">{{ item.sfdy }}</span>
            </template>
          </template>

          <!-- 是否已落宗 -->
          <template v-slot:item.hdjdydm="{ item }">
            <!-- 业务办理 房 -->
            <template>
              <span
                v-if="item.hdjdydm && item.hdjdydm.length == 28"
                style="font-weight: 700"
                >是</span
              >
              <span v-else style="color: #ff5252; font-weight: 700">否</span>
            </template>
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
    <!-- 单位列表 -->
    <template>
      <v-dialog v-model="dwlistDialog" scrollable width="700px">
        <v-card>
          <v-card-title>
            <span style="color: ; font-size: 16px">请选择身份</span>
            <v-spacer></v-spacer>
            <v-btn
              small
              depressed
              text
              color="error"
              @click="dwlistDialog = false"
              ><span
                style="font-weight: 500; font-size: 20px; letter-spacing: 2px"
                >关闭</span
              ></v-btn
            >
          </v-card-title>
          <v-card-text>
            <v-list>
              <v-list-item-group>
                <v-list-item
                  class="list-item"
                  v-for="(item, index) in dwlistData"
                  :key="index"
                  @click="searchFn(item)"
                >
                  <span style="display: inline-block; letter-spacing: 1px">
                    {{ item.grqch }}
                  </span>
                </v-list-item>
              </v-list-item-group>
            </v-list>
          </v-card-text>
        </v-card>
      </v-dialog>
    </template>
  </div>
</template>

<script>
export default {
  name: "tlys",
  components: {},
  data() {
    return {
    //   grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      isLoad: true,
      listLoad: true,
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
      wsserver: null,
      uuid: "",
    };
  },
  created() {
    if (window.cordova) {
      this.wsserver = window.cordova.plugins.wsserver;
    }
    if (this.$route.query.uuid) {
      this.uuid = this.$route.query.uuid;
    }
  },
  watch: {},
  async mounted() {
    this.isLoad = true;
    let size = Math.ceil(window.innerHeight / 50) + 2;
    console.log("pagesize", size);
    this.pageData.pageSize = size > 5 ? size : 5;
    // this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;//websocket未登录 取不到个人信息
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
        if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
          await this.getListDataCLFFn(this.searchData, true);
        } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
          await this.getListDataQFFn(this.searchData, true);
        } else if (this.ywdy.hddy.llywmc.indexOf("现房") != -1) {
          await this.getListDataXFFn(this.searchData, true);
        }
      }
    },
    //初始化
    async init() {
        alert(this.$route.query)
        alert(JSON.stringify(this.$route.query.gr))
      if (this.$route.query.gr.ywxh) {
        await this.$loading.show();
        this.ywxh = this.$route.query.gr.ywxh;
        //资规发起 不初始赋值
        console.log("初始化...");
        this.pageData.currPageNo = 1;
        this.listData = [];
        await this.getYwdyFn(async () => {
          this.headerFn();
          this.isLoad = false;
          this.listLoad = false;
          await this.$loading.hide();
          this.btnTypeFn();
          let gr = this.$route.query.gr;
          this.getDwListByZjhmFn(gr);
        });
      } else {
        this.$confirm("业务序号不能为空!", [{ text: "知道了" }]);
        return false;
      }
    },
    //初始化header
    headerFn(val) {
      this.selected = [];
      if (val == void 0) {
        val = false;
      }
      if (val) {
        if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
          if (
            this.ywdy.hddy.llywmc.indexOf("存量房") != -1 ||
            this.ywdy.hddy.llywmc.indexOf("现房") != -1
          ) {
            this.headers = [
              {
                text: "权利人",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "grqch",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "zl",
              },
              {
                text: "是否已查封",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "sfcf",
              },
              {
                text: "是否已抵押",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "sfdy",
              },
              {
                text: "是否已落宗",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "hdjdydm",
              },
              {
                text: "规划用途",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "ghyt",
              },
              {
                text: "备注",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "bz",
              },
              {
                text: "是否抵押",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "sfcjdyyw",
              },
            ];
          } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
            this.headers = [
              {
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
          }
        } else {
          if (
            this.ywdy.hddy.llywmc.indexOf("存量房") != -1 ||
            this.ywdy.hddy.llywmc.indexOf("现房") != -1
          ) {
            this.headers = [
              {
                text: "权利人",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "grqch",
              },
              {
                text: "坐落",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "zl",
              },
              {
                text: "是否已查封",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "sfcf",
              },
              {
                text: "是否已抵押",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "sfdy",
              },
              {
                text: "是否已落宗",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "hdjdydm",
              },
              {
                text: "规划用途",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "ghyt",
              },
              {
                text: "备注",
                align: "center",
                sortable: false,
                class: "bit-table-header",
                value: "bz",
              },
            ];
          } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
            this.headers = [
              {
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
          }
        }
      } else {
        if (
          this.ywdy.hddy.llywmc.indexOf("存量房") != -1 ||
          this.ywdy.hddy.llywmc.indexOf("现房") != -1
        ) {
          this.headers = [
            {
              text: "权利人",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "grqch",
            },
            {
              text: "坐落",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "zl",
            },
            {
              text: "是否已查封",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "sfcf",
            },
            {
              text: "是否已抵押",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "sfdy",
            },
            {
              text: "是否已落宗",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "hdjdydm",
            },
            {
              text: "规划用途",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "ghyt",
            },
            {
              text: "备注",
              align: "center",
              sortable: false,
              class: "bit-table-header",
              value: "bz",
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
        } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
          this.headers = [
            {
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
        }
      }
    },
    //根据ywxh获取业务定义
    async getYwdyFn(callback) {
      await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async (res) => {
        this.ywdy = res;
        if (this.ywdy.ywxl.length == 0) {
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        if (callback) {
          callback();
        }
      });
    },
    //存量房获取数据
    async getListDataCLFFn(searchObj, connect) {
      let url;
      url = "/v2/business/bdc/house/list";
      await this.$http
        .post(
          url,
          {
            ...searchObj,
            ywxh: this.ywxh,
            ...this.pageData,
            houseType: "存量房",
            // ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc },/*websocket是没用登陆的 取不到个人信息*/
          },
          { bitload: false }
        )
        .then(async (res) => {
          if (connect == true) {
            this.listData = [
              ...this.listData,
              ...res.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
          } else {
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
          }
          this.isLoad = false;
          this.listLoad = false;
          await this.$loading.hide();
        });
    },
    //期房获取数据
    async getListDataQFFn(searchObj, connect) {

      await this.$http
        .post(
          "/businesslpb/getLpbZh1",
          {
            ...searchObj,
            ywxh: this.ywxh,
            ...this.pageData,
            // ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc },
          },
          { bitload: false }
        )
        .then(async (res) => {
          if (connect == true) {
            this.listData = [
              ...this.listData,
              ...res.zh1.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
          } else {
            this.listData = res.zh1.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
            this.isLoad = false;
          }
          await this.$loading.hide();
          this.listLoad = false;
        });
    },
    //现房获取数据
    async getListDataXFFn(searchObj, connect) {
      await this.$http
        .post(
          "/spxf/business/house/list",
          {
            ...searchObj,
            ywxh: this.ywxh,
            ...this.pageData,
            // ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc },
          },
          { bitload: false }
        )
        .then(async (res) => {
          if (connect == true) {
            this.listData = [
              ...this.listData,
              ...res.filter((val) => {
                val.uuid = this.$bit.uuid();
                return val;
              }),
            ];
            console.log(this.listData);
          } else {
            this.listData = res.filter((val) => {
              val.uuid = this.$bit.uuid();
              return val;
            });
            this.isLoad = false;
          }
          await this.$loading.hide();
          this.listLoad = false;
        });
    },
    //搜索
    async searchFn(item) {
      this.dwlistDialog = false;
      this.searchData.grqch = item.grqch;
      this.searchData.zjhm = item.zjhm;
      await this.$loading.show();
      if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
        await this.getListDataCLFFn(this.searchData);
      } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
        await this.getListDataQFFn(this.searchData);
      } else if (this.ywdy.hddy.llywmc.indexOf("现房") != -1) {
        await this.getListDataXFFn(this.searchData);
      }
    },
    //发送websocket
    async goApplyFn(item) {
      this.wsserver.send(
        { uuid: this.uuid },
        JSON.stringify({
          name: "tlys",
          value: {
            item: item,
          },
          uuid: this.$route.query.uuid1,
        })
      );
      this.$confirm(`操作成功`, [
        {
          text: "知道啦",
          onPress: () => {
            this.$router.replace("/websocket");
          },
        },
      ]);
    },
    //楼盘表
    goLPBFn(item) {
      this.$bit.router.push(
        "/louPanBiao",
        {
          ywxh: this.ywxh,
          ...this.searchData,
          ...item,
          toRouter: "applyzy_staff",
        },
        true
      );
    },
    //根据证件号码查单位列表
    async getDwListByZjhmFn(gr) {
      await this.$http
        .post("/businesszy/getDwListByZjhm", { zjhm: gr.zjhm })
        .then(async (response) => {
          let res = [];
          response.forEach((val) => {
            res.push({
              dwlb: val.dwlb,
              grqch: val.dwqch ? val.dwqch : val.grqch ? val.grqch : "",
              zjhm: val.zjhm,
            });
          });
          let arr = [...res, { dwlb: "1", grqch: gr.grqch, zjhm: gr.zjhm }];
          this.dwlistData = this.$bit.objArrayUniqueFn(arr, ["grqch", "zjhm"]);
          console.log(arr, this.dwlistData);
          if (this.dwlistData.length == 1) {
            this.pageData.currPageNo = 1;
            this.searchFn(this.dwlistData[0]);
          } else if (this.dwlistData.length > 1) {
            this.dwlistDialog = true;
          }
        });
    },
    //按钮判断
    btnTypeFn() {
      this.isLoad = false;
      //动态设置高度
      let timer = setTimeout(() => {
        clearTimeout(timer);
        let tipDivHeight =
          this.$refs.tipDiv && this.$refs.tipDiv.offsetHeight
            ? this.$refs.tipDiv.offsetHeight
            : 0;
        let btnHeight =
          this.$refs.btn && this.$refs.btn.$el.offsetHeight
            ? this.$refs.btn.$el.offsetHeight
            : 0;
        let searchDivHeight =
          this.$refs.searchDiv && this.$refs.searchDiv.offsetHeight
            ? this.$refs.searchDiv.offsetHeight
            : 0;
        let selectDivHeight =
          this.$refs.selectDiv && this.$refs.selectDiv.offsetHeight
            ? this.$refs.selectDiv.offsetHeight
            : 0;
        console.log(tipDivHeight, searchDivHeight, selectDivHeight, btnHeight);
        this.$refs.resultDiv.style.height = `calc(100% - ${
          btnHeight + tipDivHeight + searchDivHeight + selectDivHeight + 12
        }px)`;
      }, 0);
      this.$loading.hide();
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
