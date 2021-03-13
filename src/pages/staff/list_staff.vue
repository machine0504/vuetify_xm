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
			  append-outer-icon="mdi-card-account-details-outline"
              @click:append-outer="cardOCR"
            ></bit-input>
			<v-dialog v-model="dialog" max-width="290">
              <v-list>
                <v-list-item-group color="primary">
                  <v-list-item style="relative">
                    <input
                      type="file"
                      @change="uploadFile1($event)"
                      title
                      class="upload-file"
                      ref="inputer"
                      multiple
                      :capture="platform ? ios : android"
                    />
                    <v-list-item-icon>
                      <v-icon>mdi-folder-image</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content>
                      <v-list-item-title>
                        <v-list-item-title>相册上传</v-list-item-title>
                      </v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-list-item @click="carmerFold"  v-if="cordovash">
                    <v-list-item-icon>
                      <v-icon>mdi-smoke-detector</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content style="margin-left:-32px">
                      <v-list-item-title>拍照上传</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-list-item-group>
              </v-list>
            </v-dialog>
            <canvas id="myCanvas" v-show="show"></canvas>
          </template>
        </div>
        <div class="r">
          <!-- 存量房 -->
          <template v-if="ywdy.hddy.llywmc.indexOf('存量房') != -1">
            <bit-input
              class="search-input"
              v-model="searchData.grqch"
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
              append-outer-icon="mdi-card-account-details-outline"
              @click:append-outer="cardOCR"
            ></bit-input>
            <v-dialog v-model="dialog" max-width="290">
              <v-list>
                <v-list-item-group color="primary">
                  <v-list-item style="relative">
                    <input
                      type="file"
                      @change="uploadFile1($event)"
                      title
                      class="upload-file"
                      ref="inputer"
                      multiple
                      :capture="platform ? ios : android"
                    />
                    <v-list-item-icon>
                      <v-icon>mdi-folder-image</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content>
                      <v-list-item-title>
                        <v-list-item-title>相册上传</v-list-item-title>
                      </v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-list-item @click="carmerFold"  v-if="cordovash">
                    <v-list-item-icon>
                      <v-icon>mdi-smoke-detector</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content style="margin-left:-32px">
                      <v-list-item-title>拍照上传</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-list-item-group>
              </v-list>
            </v-dialog>
            <canvas id="myCanvas" v-show="show"></canvas>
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
			  append-outer-icon="mdi-card-account-details-outline"
              @click:append-outer="cardOCR"
            ></bit-input>
			      <v-dialog v-model="dialog" max-width="290">
              <v-list>
                <v-list-item-group color="primary">
                  <v-list-item style="relative">
                    <input
                      type="file"
                      @change="uploadFile1($event)"
                      title
                      class="upload-file"
                      ref="inputer"
                      multiple
                      :capture="platform ? ios : android"
                    />
                    <v-list-item-icon>
                      <v-icon>mdi-folder-image</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content>
                      <v-list-item-title>
                        <v-list-item-title>相册上传</v-list-item-title>
                      </v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                  <v-list-item @click="carmerFold"  v-if="cordovash">
                    <v-list-item-icon>
                      <v-icon>mdi-smoke-detector</v-icon>
                    </v-list-item-icon>
                    <v-list-item-content style="margin-left:-32px">
                      <v-list-item-title>拍照上传</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-list-item-group>
              </v-list>
            </v-dialog>
            <canvas id="myCanvas" v-show="show"></canvas>
          </template>
          <v-btn
            class="search-btn mb-1 ml-2 mt-1"
            large
            color="primary"
            @click="searchFn"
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
  </div>
</template>

<script>
export default {
  name: "list_clf",
  components: {},
  data() {
    return {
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
      //新增
      valueUrl: "",
      loading: {
        uploadIsLoading: false,
      },
      show: false,
      platform: true, //终端判断
      android: "camera",
      ios: false,
      dialog: false,
      cordovash: true,
      compressNum: 0.1, //压缩比列,
    };
  },
  created() {
    //新增
    this.cordovash = this.$app();
    if (/iphone/i.test(navigator.userAgent)) {
      this.platform = true;
    } else if (/Android/i.test(navigator.userAgent)) {
      this.platform = false;
    }
    //回车事件
    if (this.$bit.deviceType == "PC") {
      this.$nextTick(() => {
        document.onkeydown = (e) => {
          if (e.keyCode == 13) {
            this.searchFn();
          }
        };
      });
    }
  },
  watch: {
    showSelect(val) {
      this.headerFn(val);
    },
  },
  async mounted() {
    this.isLoad = true;
    this.searchData.dqdwlb = this.grInfo.dwinfo.dwlb;
    await this.init();
  },
  async beforeRouteEnter(to, from, next) {
    next();
  },
  methods: {
    //初始化
    async init() {
      if (this.$route.query.ywxh) {
        await this.$loading.show();
        this.ywxh = this.$route.query.ywxh;
        //资规发起 不初始赋值
        //this.searchData.zjhm = '320902196408060028';
        console.log("初始化...");
        this.pageData.currPageNo = 1;
        this.listData = [];
        await this.getYwdyFn(async () => {
          this.headerFn();
          this.isLoad = false;
          await this.$loading.hide();
          //await this.getListDataFn();
        });
      } else {
        this.$confirm("业务序号不能为空!", [{ text: "知道了" }]);
        return false;
      }
    },
    //身份证识别
    cardOCR() {
      //判断是否是盐城app
      if (
        window.baseConfig.versionType.indexOf("盐城") != -1 &&
        this.$bit.deviceType == "Mobile" &&
        !this.cordovash
      ) {
        window.bitPlugins.uploadFile().then((data) => {
          data.forEach(async (v) => {
            await this.$http
              .post("/idcardorc/idcardOrc", {
                idcardstr: v,
              })
              .then((res) => {
				  this.searchData.grqch=res.name.result
		  		this.searchData.zjhm=res.idcard_number.result
			  });
          });
        });
      } else {
        this.dialog = true;
      }
    },
    //拍照上传
    carmerFold() {
	/*eslint-disable*/
      this.dialog = false;
      let cordova = window.cordova;
      const that = this;
      if (cordova) {
        navigator.camera.getPicture(takeSuccess, onFail, {
          quality: 50, //像素质量[0,100]
          destinationType: Camera.DestinationType.DATA_URL,
        });
        //成功回调
        function takeSuccess(imageData) {
          that.$http
            .post("/idcardorc/idcardOrc", {
              idcardstr: imageData,
            })
            .then((res) => {
				this.searchData.grqch=res.name.result
		  		this.searchData.zjhm=res.idcard_number.result
			});
        }
        //失败回调
        function onFail(message) {
          that.$message.error("拍照失败.014MDX");
        }
      } else {
        that.$message.error("请在app中进行操作.014MDX");
      }
    },
    //上传图片
    uploadFile1(e) {
      this.dialog = false;
      let file = e.target.files;
      file.forEach((v) => {
        let type = v.type.split("/")[1];
        if (type == "png" || type == "jpg" || type == "jpeg") {
          if (Math.floor(v.size / 512) > 512) {
            if (
              Math.floor(v.size / 512) > 512 &&
              Math.floor(v.size / 512) < 1024
            ) {
              this.compressNum = 0.9;
            } else if (
              Math.floor(v.size / 512) > 1024 &&
              Math.floor(v.size / 512) < 1024 * 2
            ) {
              this.compressNum = 0.7;
            } else if (
              Math.floor(v.size / 512) > 1024 * 2 &&
              Math.floor(v.size / 512) < 1024 * 3
            ) {
              this.compressNum = 0.5;
            } else if (
              Math.floor(v.size / 512) > 1024 * 3 &&
              Math.floor(v.size / 512) < 1024 * 4
            ) {
              this.compressNum = 0.3;
            } else {
              this.compressNum = 0.1;
            }
            let reader = new FileReader();
            reader.readAsDataURL(v);
            const that = this;
            reader.onload = function () {
              that.valueUrl = this.result;
              let img = new Image();
              img.src = that.valueUrl;
              img.onload = function () {
                that.compressEvent(img, (dataurl) => {
                  that.uploadImg(dataurl);
                });
              };
            };
          } else {
            let reader = new FileReader();
            reader.readAsDataURL(v);
            const that = this;
            reader.onload = async function () {
              that.valueUrl = this.result;
              await that.$http
                .post("/idcardorc/idcardOrc", {
                  idcardstr: that.valueUrl.split(",")[1],
                })
                .then((res) => {
                    that.loading.uploadIsLoading = false;
                    that.$refs.inputer.value = "";
				  	that.searchData.grqch=res.name.result
		  			that.searchData.zjhm=res.idcard_number.result
                });
            };
          }
        } else {
          this.$message.error("上传格式不正确.014MDX");
        }
      });
    },
    //压缩文件
    compressEvent(img, callback) {
      let that = this;
      let canvas = document.getElementById("myCanvas");
      let ctx = canvas.getContext("2d");
      let width = img.width;
      let height = img.height;
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      let dataURL = canvas.toDataURL("image/jpeg", that.compressNum);
      callback ? callback(dataURL) : null; //调用回调函数
    },
    //压缩后上传
    async uploadImg(dataURL) {
      await this.$http
        .post("/idcardorc/idcardOrc", {
          idcardstr: dataURL.split(",")[1],
        })
        .then((res) => {
          this.loading.uploadIsLoading = false;
          this.$refs.inputer.value = "";
		  this.searchData.grqch=res.name.result
		  this.searchData.zjhm=res.idcard_number.result
        });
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
    async getListDataCLFFn(callback) {
      await this.$http
        .post(
          "/v2/business/bdc/house/list",
          { ...this.searchData, ywxh: this.ywxh, houseType: "存量房" },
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
    async getListDataQFFn(callback) {
      await this.$http
        .post(
          "/businesslpb/getLpbZh1",
          { ...this.searchData, ywxh: this.ywxh, ...this.pageData },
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
    async getListDataXFFn(callback) {
      await this.$http
        .post(
          "/spxf/business/house/list",
          { ...this.searchData, ywxh: this.ywxh, ...this.pageData },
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
    async searchFn() {
      await document.activeElement.blur();
      if (this.ywdy.hddy.llywmc.indexOf("存量房") != -1) {
        if (this.searchData.zjhm == "" || !this.searchData.zjhm) {
          await this.$message.warning("请输入证件号码!");
          return false;
        }
        await this.$loading.show();
        this.pageData.currPageNo = 1;
		//增加人脸识别
		await this.$bit.bitKycFn(this.ywdy.hddy, this.searchData).then(async (res1) => {
			await this.getListDataCLFFn();
		})
      } else if (this.ywdy.hddy.llywmc.indexOf("期房") != -1) {
        if (this.searchData.grqch == "" || !this.searchData.grqch) {
          await this.$message.warning("请输入证件号码!");
          return false;
        }
        if (this.searchData.zjhm == "" || !this.searchData.zjhm) {
          await this.$message.warning("请输入证件号码!");
          return false;
        }
        await this.$loading.show();
        this.pageData.currPageNo = 1;
		//增加人脸识别
		await this.$bit.bitKycFn(this.ywdy.hddy, this.searchData).then(async (res1) => {
			await this.getListDataQFFn();
		})
      } else if (this.ywdy.hddy.llywmc.indexOf("现房") != -1) {
        if (this.searchData.grqch == "" || !this.searchData.grqch) {
          await this.$message.warning("请输入全称!");
          return false;
        }
        if (this.searchData.zjhm == "" || !this.searchData.zjhm) {
          await this.$message.warning("请输入证件号码!");
          return false;
        }
        await this.$loading.show();
        this.pageData.currPageNo = 1;
		//增加人脸识别
		await this.$bit.bitKycFn(this.ywdy.hddy, this.searchData).then(async (res1) => {
			await this.getListDataXFFn();
		})
      }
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
    //连云港  在线匹配
    gozxppFn(item) {
      if (this.versionType.indexOf("连云港") != -1) {
        window.bitPlugins.bitWebView(
          `http://www.lygsbdcdjzx.com/lygbdc/index.html`
        );
      }
    },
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
