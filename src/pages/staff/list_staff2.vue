<template>
  <div class="page-list px-4 py-3" v-if="!isLoad">
    <!-- 查询 -->
    <template>
      <div class="search-div">
        <div class="r">
          <!-- 现房 -->
          <template v-if="ywdy.hddy.llywmc.indexOf('现房') != -1">
            <bit-input
              class="search-input"
              v-model="searchData.grqch"
              required
              auto-grow
              label="全称"
              placeholder="请输入全称"
            ></bit-input>
            <bit-input
              class="search-input"
              v-model="searchData.zjhm"
              required
              auto-grow
              label="证件号码"
              placeholder="请输入证件号码"
            ></bit-input>
          </template>
        </div>
        <div class="r">
          <!-- 存量房 -->
          <template v-if="ywdy.hddy.llywmc.indexOf('存量房') != -1">
            <bit-input
              class="search-input"
              v-model="searchData.grqch"
              required
              auto-grow
              label="全称"
              placeholder="请输入全称"
            ></bit-input>
            <bit-input
              class="search-input"
              v-model="searchData.zjhm"
              required
              auto-grow
              label="证件号码"
              placeholder="请输入证件号码"
            ></bit-input>
          </template>
          <!-- 现房 -->
          <template v-if="ywdy.hddy.llywmc.indexOf('现房') != -1">
            <bit-input
              class="search-input"
              v-model="searchData.hdjdydm"
              auto-grow
              label="不动产单元号"
              placeholder="请输入28位不动产单元号"
            ></bit-input>
          </template>
          <!-- 期房 -->
          <template v-if="ywdy.hddy.llywmc.indexOf('期房') != -1">
            <bit-input
              class="search-input"
              v-model="searchData.grqch"
              required
              auto-grow
              label="全称"
              placeholder="请输入全称"
            ></bit-input>
            <bit-input
              class="search-input"
              v-model="searchData.zjhm"
              required
              auto-grow
              label="证件号码"
              placeholder="请输入证件号码"
            ></bit-input>
          </template>
          <v-btn
            class="search-btn mb-1 ml-2 mt-1"
            large
            color="primary"
            @click="searchFn1"
          >
            <v-icon
              size="20"
              style="width: 10px; margin-top: 4px; margin-right: 6px"
              >mdi-card-account-details-outline</v-icon
            >
            读卡
          </v-btn>
          <v-btn
            class="search-btn mb-1 ml-2 mt-1"
            large
            color="primary"
            @click="searchFn2"
          >
            <v-icon
              size="20"
              style="width: 10px; margin-top: 4px; margin-right: 6px"
              >mdi-magnify</v-icon
            >
            搜索
          </v-btn>
        </div>
      </div>
    </template>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-1 mt-md-4 mt-lg-8">
        <v-data-table
          class="bit-table"
          :headers="headers"
          :items="listData"
          item-key="uuid"
          :page="pageData.currPageNo"
          :items-per-page="pageData.pageSize"
          mobile-breakpoint="960"
          hide-default-footer
          fixed-header
          :show-select="showSelect"
          :single-select="false"
          v-model="selected"
        >
          <!-- 多选 -->
          <template
            v-slot:top
            v-if="
              listData.length > 1 &&
              versionType.indexOf('盐城') != -1 &&
              ywdy.hddy.llywmc.indexOf('期房') == -1
            "
          >
            <div
              style="
                width: 100%;
                height: 40px;
                line-height: 40px;
                display: flex;
                justify-content: flex-end;
                align-items: center;
                margin-right: -4px;
              "
            >
              <v-switch v-model="showSelect" label="住宅+车库(车位)"></v-switch>
            </div>
          </template>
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

          <!-- 多选车位勾选抵押 -->
          <template v-slot:item.sfcjdyyw="{ item }">
            <!-- 业务办理 房 -->
            <template v-if="ywdy.hddy.sjywmc.indexOf('抵(买卖)') != -1">
              <span v-if="(item.ghyt + '').indexOf('住宅') != -1">{{
                sfcjdyywFn("是", item)
              }}</span>
              <span v-else>
                <v-radio-group v-model="item.sfcjdyyw" row>
                  <v-radio label="是" value="是"></v-radio>
                  <v-radio
                    color="#ff5252"
                    label="否"
                    value="否"
                    selected
                  ></v-radio>
                </v-radio-group>
              </span>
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
    <!-- 申请按钮 -->
    <div class="create-btn-div" v-if="showSelect">
      <span class="create-btn" title="申请" @click.prevent="goApplyFn1"
        >申请</span
      >
    </div>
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
    <template>
      <img
        style="width: 524px; height: 394px"
        class="xform"
        src="http://127.0.0.1:38088/video=stream&camidx=0"
      />
      <br />
      <br />
      <v-btn
        class="connect-btn mb-1 ml-2 mt-1"
        large
        color="warning"
        @click="GetVideoStatus()"
        >获取设备状态</v-btn
      >
      <v-btn
        class="connect-btn mb-1 ml-2 mt-1"
        large
        color="warning"
        @click="GetResolution()"
        >获取分辨率</v-btn
      >
      <v-btn
        class="connect-btn mb-1 ml-2 mt-1"
        large
        color="warning"
        @click="SetResolution()"
        >分辨率</v-btn
      >
      <v-btn
        class="connect-btn mb-1 ml-2 mt-1"
        large
        color="warning"
        @click="GrabImage()"
        >拍照</v-btn
      >
    </template>
  </div>
</template>

<script>
import axios from "axios";
export default {
  name: "list_clf",
  components: {},
  data() {
    return {
      http: null,
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      versionType: window.baseConfig.versionType,
      isLoad: true,
      pageData: {
        currPageNo: 1, //当前页
        pageSize: 10000, //每页显示多少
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
      externalDevices: null,
      camidx: "0", // "0" 代表采集文档摄像头的图像 "1" 代表采集人像摄像头的图像 "2" 代表采集第二人像摄像头的图像
      resolutionOptions: [],
    };
  },
  created() {
    this.http = axios.create();
    this.http.interceptors.request.use(
      (config) => {
        config.headers["Content-Type"] =
          "text/plain;application/json;application/x-www-form-urlencoded; charset=UTF-8";
        if (config.method === "post") {
          config.data = JSON.stringify(config.data);
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
    this.http.interceptors.response.use(
      async (response) => {
        let res = response.data;
        if (res.code == "0") {
          return Promise.resolve(res);
        } else {
          return Promise.reject(res);
        }
      },
      (error) => Promise.reject(error)
    );
  },
  watch: {
    showSelect(val) {
      this.headerFn(val);
    },
  },
  async mounted() {
    this.isLoad = true;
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
    //获取设备状态
    async GetVideoStatus(callback) {
      let params = {};
      let url = "http://127.0.0.1:38088/video=status";
      await this.http
        .post(url, params)
        .then((res) => {
          console.log(res);
          if (res.video0 == "run") {
            if (callback) {
              callback();
            }
          } else if (res.video0 != "run") {
            this.$message.warning("高拍仪摄像头未启动!");
          } else {
            this.$confirm(JSON.stringify(res), [{ text: "知道了" }]);
          }
        })
        .catch((err) => {
          this.$message.warning("请先启动驱动程序!");
        });
    },
    //获取分辨率 resolution
    async GetResolution(callback) {
      let params = { type: "resolution", camidx: this.camidx };
      let url = "http://127.0.0.1:38088/param=get";
      await this.http.post(url, params).then((res) => {
        console.log(res);
        this.resolutionOptions = res.resolution.split("|");
        console.log(this.resolutionOptions);
      });
    },
    //设置分辨率
    async SetResolution() {
      let params = {
        camidx: this.camidx,
        resolution: {
          width: "1920",
          height: "1080",
        },
      };
      let url = "http://127.0.0.1:38088/param=set";
      await this.http.post(url, params).then((res) => {
        console.log(res);
      });
    },

    //拍照
    async GrabImage() {
      let params = {
        camidx: this.camidx,
        make_uuid: "0", //是否生成UUID
        image_storage_info: {
          xdpi: "200", //图像 dpi。默认"200"。
          ydpi: "200", //图像 dpi。默认"200"。
          jpg_quality: "72", //图片质量10-100
        },
        image_process_info: {
          cut_type: "0", //切边方式："0"不切边：即不对页面进行裁剪 "1"自动切边：主要针对文档/证件采集时，根据材料边缘进行自动裁剪 "2" 自定义切边 "3" 书刊展平：对曲面书籍进行展平处理。 该功能仅对部分型号提供支持 "4" 人脸切边：对人脸自动进行裁剪
          multi_object: "1", //是否启用多图像输出，默认不启用。当 cut_type 为"1"时，可能会裁剪出多个子图像。此时该参数指示是否同时将这些图像输出，若否，则输出最大的图像。"0"或"false"：不启用,"1"或"true"：启用
          rotate: "0", //旋转角度，必须为 90 的倍数，默认为"0"。
        },
      };
      let url = "http://127.0.0.1:38088/video=grabimage";
      this.http.post(url, params).then((res) => {
        console.log(res);
      });
    },

    //初始化
    async init() {
      if (this.$route.query.ywxh) {
        await this.$loading.show();
        this.ywxh = this.$route.query.ywxh;
        //资规发起 不初始赋值
        console.log("初始化...");
        this.pageData.currPageNo = 1;
        this.listData = [];
        await this.getYwdyFn(async () => {
          this.headerFn();
          this.isLoad = false;
          await this.$loading.hide();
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
                value: "xqyh",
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
                value: "xqyh",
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
              value: "xqyh",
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
    async getListDataCLFFn(searchObj, callback) {
      await this.$http
        .post(
          "/v2/business/bdc/house/list",
          {
            ...searchObj,
            ywxh: this.ywxh,
            houseType: "存量房",
            ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc },
          },
          { bitload: false }
        )
        .then(async (res) => {
          this.listData = res.filter((val) => {
            val.uuid = this.$bit.uuid();
            return val;
          });
          this.isLoad = false;
          await this.$loading.hide();
          if (callback) {
            callback();
          }
        });
    },
    //期房获取数据
    async getListDataQFFn(searchObj, callback) {
      await this.$http
        .post(
          "/businesslpb/getLpbZh1",
          {
            ...searchObj,
            ywxh: this.ywxh,
            ...this.pageData,
            ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc },
          },
          { bitload: false }
        )
        .then(async (res) => {
          this.listData = res.zh1.filter((val) => {
            val.uuid = this.$bit.uuid();
            return val;
          });
          this.isLoad = false;
          await this.$loading.hide();
          if (callback) {
            callback();
          }
        });
    },
    //现房获取数据
    async getListDataXFFn(searchObj, callback) {
      await this.$http
        .post(
          "/spxf/business/house/list",
          {
            ...searchObj,
            ywxh: this.ywxh,
            ...this.pageData,
            ...{ dqdwlb: this.grInfo.dqdwlb, llywmc: this.ywdy.hddy.llywmc },
          },
          { bitload: false }
        )
        .then(async (res) => {
          this.listData = res.filter((val) => {
            val.uuid = this.$bit.uuid();
            return val;
          });
          this.isLoad = false;
          await this.$loading.hide();
          if (callback) {
            callback();
          }
        });
    },
    //搜索
    async searchFn(item) {
      this.dwlistDialog = false;
      this.searchData.grqch = item.grqch;
      this.searchData.zjhm = item.zjhm;
      let searchObj = { ...this.searchData, ...item };
      console.log(searchObj);
      await this.$loading.show();
      if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
        await this.getListDataCLFFn(searchObj);
      } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
        await this.getListDataQFFn(searchObj);
      } else if (this.ywdy.hddy.llywmc.indexOf("现房") != -1) {
        await this.getListDataXFFn(searchObj);
      }
    },

    //搜索1
    //1.输入全称 证件号码
    //2.实名认证
    //3.查询单位
    //4.选择身份以人查房
    async searchFn1() {
      this.externalDevices
        .signature({ grqch: "王小天", zjhm: "513021198907262174" })
        .then((res) => {
          console.log("签字返回：", res);
        });
      // this.externalDevices.cardOCR().then(res=>{
      // 	console.log(res)
      // })
      // await this.externalDevices.cardOCR().then(res=>{
      // 	this.searchData.grqch = '潘素娟';
      // 	this.searchData.zjhm = '320902197909114543';
      // 	// this.searchData.grqch = res.grqch;
      // 	// this.searchData.zjhm = res.zjhm;
      // 	//console.log(this.externalDevices.deviceType)
      // 	if(this.externalDevices.deviceType=='pingban'){
      // 		this.externalDevices.wsAccept().then(res1=>{
      // 			//返回格式
      // 			// {
      // 			// 	name:'cardOCR',
      // 			// 	value:{
      // 			// 		grqch:'xxx',
      // 			// 		zjhm:'xxxx'
      // 			// 	},
      // 			// 	uuid:'xxxx'
      // 			// }
      // 		})
      // 	}else{
      // 		this.searchData.zjhm = res.zjhm;
      // 	    this.searchFn(this.searchData);
      // 	}
      // })
    },
    //搜索2
    async searchFn2() {
      if (
        !this.searchData.grqch ||
        this.searchData.grqch == "" ||
        this.searchData.grqch == " " ||
        this.searchData.grqch == null ||
        this.searchData.grqch == undefined
      ) {
        await this.$message.warning("请输入全称!");
        return false;
      }
      if (
        !this.searchData.zjhm ||
        this.searchData.zjhm == "" ||
        this.searchData.zjhm == " " ||
        this.searchData.zjhm == null ||
        this.searchData.zjhm == undefined
      ) {
        await this.$message.warning("请输入证件号码!");
        return false;
      }
      await this.getDwListByZjhmFn(this.searchData);
    },
    //申请业务
    async goApplyFn(item) {
      let yzData = {};
      yzData.ywxh = this.ywxh;
      yzData.fwxx = [
        {
          hxh: item.hxh ? item.hxh : "",
          fbm: item.fbm ? item.fbm : "",
          bdcdyh: item.hdjdydm ? item.hdjdydm : "",
        },
      ];
      if (this.versionType.indexOf("连云港") != -1) {
        if (!item.hdjdydm || item.hdjdydm.length != 28) {
          await this.$confirm(`该房产尚未落宗,请先点击在线匹配前去落宗!`, [
            { text: "知道了" },
          ]);
          return false;
        }
      }
      //判断能否做业务
      if (item.infoComplete && item.infoComplete == true) {
        if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
          item.sfcjdyyw = "是";
        }
        await this.$http
          .post("/v2/business/validateCanDone", yzData)
          .then(async (res) => {
            if (this.$route.query.ywxlxh) {
              this.$bit.router.push(
                `/applyzy_staff?ywxlxh=${this.$route.query.ywxlxh}`,
                { ywxh: this.ywxh, ...this.searchData, houseArr: [item] },
                true
              );
            } else {
              this.$bit.router.push(
                "/applyzy_staff",
                { ywxh: this.ywxh, ...this.searchData, houseArr: [item] },
                true
              );
            }
          });
      } else {
        await this.$confirm(`${item.infoCompleteTips}`, [{ text: "知道了" }]);
      }
    },
    //申请多套
    async goApplyFn1() {
      //判断：（选择长度大于1时）
      //1. 有且只有一个是住宅 其他的为车库或则车位
      //2.排序，将住宅放在第一个 以确保申请时，生成的业务编号第一个是住宅的，后续车库/车位的关联业务编号是住宅的，
      //即车库挂在住宅上
      if (this.selected.length > 1) {
        let iszz = false;
        let zzNo = 0;
        let hasQT = false;
        this.selected.forEach((val) => {
          if (val.ghyt && val.ghyt.indexOf("住宅") != -1) {
            iszz = true;
            zzNo++;
          } else if (
            (val.ghyt &&
              val.ghyt.indexOf("车库") == -1 &&
              val.ghyt.indexOf("车位") == -1) ||
            !val.ghyt
          ) {
            hasQT = true;
          }
        });

        if (!iszz) {
          await this.$confirm(`请选择一套住宅!`, [{ text: "知道了" }]);
          return false;
        }
        if (zzNo != 1) {
          await this.$confirm(`只能有一套住宅!`, [{ text: "知道了" }]);
          return false;
        }
        if (hasQT) {
          await this.$confirm(`只能选择住宅和车库(或车位)!`, [
            { text: "知道了" },
          ]);
          return false;
        }
        this.selected.sort((a) => {
          if (a.ghyt.indexOf("住宅") != -1) {
            return -1;
          } else {
            return 1;
          }
        });
      }
      //判断能否出售
      if (this.selected.length > 0) {
        let canNext = true;
        let tipTxt = "";
        this.selected.forEach((val, index) => {
          if (!val.infoComplete || val.infoComplete != true) {
            canNext = false;
            tipTxt = val.infoCompleteTips;
          }
          if (this.ywdy.hddy.sjywmc.indexOf("抵(买卖)") != -1) {
            if (
              !val.sfcjdyyw ||
              (val.sfcjdyyw != "是" && val.sfcjdyyw != "否")
            ) {
              canNext = false;
              tipTxt = "请勾选车位是否抵押!";
            }
          }
          //多套时,权利人必须一致
          if (index > 0) {
            if (this.$bit.isGRFn(val)) {
              if (
                !(
                  this.$bit.isAequalB(val.grqch, this.selected[0].grqch) &&
                  this.$bit.isAequalB(val.zjlb, this.selected[0].zjlb) &&
                  this.$bit.isAequalB(val.zjhm, this.selected[0].zjhm)
                )
              ) {
                canNext = false;
                tipTxt = "多套不动产的权利人应一致!";
              }
            } else {
              if (!this.$bit.isAequalB(val.grqch, this.selected[0].grqch)) {
                canNext = false;
                tipTxt = "多套不动产的权利人应一致!";
              }
            }
          }
        });
        if (canNext) {
          let yzData = {};
          yzData.ywxh = this.ywxh;
          yzData.fwxx = [...this.selected];
          await this.$http
            .post("/v2/business/validateCanDone", yzData)
            .then(async (res) => {
              this.$bit.router.push(
                "/applyzy_staff",
                {
                  ywxh: this.ywxh,
                  ...this.searchData,
                  houseArr: this.selected,
                },
                true
              );
            });
        } else {
          await this.$confirm(`${tipTxt}`, [{ text: "知道了" }]);
        }
      } else {
        await this.$confirm(`请选择不动产!`, [{ text: "知道了" }]);
      }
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
    //住宅+车位是否抵押
    sfcjdyywFn(sfcj, item) {
      item.sfcjdyyw = sfcj;
      return sfcj;
    },
    //根据身份证查单位列表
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
          this.dwlistData = [
            ...res,
            { dwlb: "", grqch: gr.grqch, zjhm: gr.zjhm },
          ];
          if (this.dwlistData.length == 1) {
            this.searchFn(this.dwlistData[0]);
          } else if (this.dwlistData.length > 1) {
            this.dwlistDialog = true;
          }
        });
    },
    //实名认证
    async smrzFn(callback) {
      if (callback) {
        callback();
      }
    },
    //身份证识别
    async sfzFn(callback) {},
  },
};
</script>

<style lang="scss" scoped>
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
.upload-file {
  width: 258px !important;
  height: 56px !important;
  opacity: 0;
  padding-top: 0px !important;
  margin-top: 0px !important;
  z-index: 1;
  cursor: pointer;
  position: absolute;
}
</style>
