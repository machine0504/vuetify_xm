<template>
  <v-container fluid>
    <v-card outlined :disabled="!editAble">
      <div class="l">
        <span class="stripe"></span>
        <span class="title-text">
          <span
            >据税务要求,不动产交易需统计买卖双方的配偶及未满18周岁子女信息,请如实填写</span
          >
        </span>
      </div>
      <!-- 配偶信息/监护人 -->
      <v-card-actions>
        <span style="margin-left: 8px; font-size: 16px">{{ wgrqch }}</span>
        <v-spacer></v-spacer>
        <template v-if="wifeshow && editAble">
          <id-card-read-tl
            btnType="1"
            @read="idCardReadTlFn1"
          ></id-card-read-tl>
          <v-btn dark color="primary" fab x-small @click="addWife">
            <v-icon size="24">mdi-plus</v-icon>
          </v-btn>
        </template>

        <v-btn
          dark
          color="error"
          fab
          x-small
          @click="wdelete"
          v-if="!wifeshow && editAble"
        >
          <v-icon size="24">mdi-minus</v-icon>
        </v-btn>
      </v-card-actions>
      <div v-for="(item, i) in grData.jtcy" :key="i">
        <div v-if="item.grlb === '配偶'">
          <v-btn
            @click="dqspz(i)"
            title="读取身份证"
            class="search-btn mb-2 ml-2"
            large
            color="primary"
            ><v-icon
              size="18"
              style="width: 10px; margin-top: 2px; margin-right: 4px"
              >mdi-smart-card-reader-outline</v-icon
            >读取身份证</v-btn
          >
          <v-form ref="form" lazy-validation v-model="valid">
            <v-container>
              <v-row>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="关系"
                    :rules="formrules.namerules"
                    v-model="item.grlb"
                    disabled
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="姓名"
                    :rules="formrules.namerules"
                    v-model="item.grqch"
                    @change="selectPo(i, item.grqch)"
                    auto-grow
                    required
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="电话"
                    :rules="formrules.mobilerules"
                    v-model="item.lxdh"
                    auto-grow
                    required
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-select
                    label="证件名称"
                    :items="tempSelectList.zjzl_ty"
                    itemValue="dickey"
                    itemText="dicvalue"
                    v-model="item.zjlb"
                  ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="证件号码"
                    :rules="formrules.cardrules"
                    v-model="item.zjhm"
                    auto-grow
                    required
                  ></bit-input>
                </v-col>
              </v-row>
            </v-container>
          </v-form>
        </div>
      </div>
      <!-- 未成年子女信息 -->
      <v-card-actions v-if="childshow">
        <span style="margin-left: 8px">{{ cgrqch }}</span>
        <v-spacer></v-spacer>
        <template>
          <id-card-read-tl
            btnType="1"
            @read="idCardReadTlFn2"
          ></id-card-read-tl>
          <v-btn
            dark
            color="primary"
            fab
            x-small
            @click="addchild"
            v-if="editAble"
          >
            <v-icon size="24">mdi-plus</v-icon>
          </v-btn>
        </template>
      </v-card-actions>
      <div v-for="(item1, i) in grData.jtcy" :key="'index' + i">
        <div v-if="item1.grlb === '未成年子女'">
          <v-card-actions>
            <span style="margin-left: 8px">{{ cgrqch1 }}</span>
            <v-spacer></v-spacer>
            <v-btn
              dark
              color="error"
              fab
              x-small
              @click="cdelete(i)"
              v-if="!childshow && editAble"
            >
              <v-icon size="24">mdi-minus</v-icon>
            </v-btn>
          </v-card-actions>
          <v-btn
            @click="dqspz(i)"
            title="读取身份证"
            class="search-btn mb-2 ml-2"
            large
            color="primary"
            ><v-icon
              size="18"
              style="width: 10px; margin-top: 2px; margin-right: 4px"
              >mdi-smart-card-reader-outline</v-icon
            >读取身份证</v-btn
          >
          <v-form ref="cform" lazy-validation v-model="valid">
            <v-container>
              <v-row>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="关系"
                    :rules="formrules.namerules"
                    v-model="item1.grlb"
                    disabled
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="姓名"
                    :rules="formrules.namerules"
                    v-model="item1.grqch"
                    @change="selectWcn(i, item1.grqch)"
                    auto-grow
                    required
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-select
                    label="证件名称"
                    v-model="item1.zjlb"
                    :items="tempSelectList.zjzl_ty"
                    itemValue="dickey"
                    itemText="dicvalue"
                  ></bit-select>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="证件号码"
                    :rules="formrules.cardrules"
                    v-model="item1.zjhm"
                    auto-grow
                    required
                  ></bit-input>
                </v-col>
              </v-row>
            </v-container>
          </v-form>
        </div>
      </div>
      <v-card-actions v-if="!childshow">
        <span style="margin-left: 8px">{{ cgrqch }}</span>
        <v-spacer></v-spacer>
        <template>
          <id-card-read-tl
            btnType="1"
            @read="idCardReadTlFn2"
          ></id-card-read-tl>
          <v-btn
            dark
            color="primary"
            fab
            x-small
            @click="addchild"
            v-if="editAble"
          >
            <v-icon size="24">mdi-plus</v-icon>
          </v-btn>
        </template>
      </v-card-actions>
    </v-card>

    <v-dialog v-model="dialog1" persistent width="600">
      <v-card>
        <v-card-title class="headline">
          请输入一体机上面的联机编号
        </v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12">
              <v-text-field
                prefix="联机编号："
                v-model="machineCode"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="srOk"> 确定 </v-btn>
          <v-btn color="green darken-1" text @click="dialog1 = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="dialogDuQu" persistent width="600">
      <v-card>
        <v-card-title class="headline"> </v-card-title>
        <v-card-text> 点击读取身份证 </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="green darken-1" text @click="duquSFZOk">
            读取身份证
          </v-btn>
          <v-btn color="green darken-1" text @click="dialogDuQu = false">
            取消
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
import axios from "axios";
import MachineCodeUtil from "@/pages/ext-device/MachineCodeUtil";
export default {
  components: {
    idCardReadTl: () => import("@/components/idCardReadTl/idCardReadTl"),
  },
  data() {
    return {
      dialogDuQu: false,
      dialog1: false,
      machineCode: "",
      ip: "",
      http: null,
      pageInfo: "index",
      index: 0,

      grData: {},
      ydgrData: [],
      tempSelectList: JSON.parse(this.$bit.storage.getItem("tempSelectList")),
      valid: true,
      //添加配偶信息
      wifeshow: true,
      wgrqch: "添加配偶信息",
      //添加未成年子女信息
      childshow: true,
      cgrqch: "添加未成年子女信息",
      cgrqch1: "未成年子女信息",
      formrules: {
        namerules: [(v) => !!v || "姓名不能为空"],
        mobilerules: [
          (v) => !!v || "手机号不能为空",
          (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
        ],
        cardrules: [
          (v) => !!v || "身份证不能为空",
          (v) =>
            /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
            "身份证格式不正确",
        ],
      },
      n: 1,
    };
  },
  props: {
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    ydgr: {
      type: Array,
      default: () => {
        return [];
      },
    },
    editAble: {
      type: Boolean,
      default: true,
    },
  },
  async created() {
    this.grData = this.data;
    this.ydgrData = this.ydgr;
    if (this.grData.jtcy === null || !this.grData.jtcy) {
      this.grData.jtcy = [];
    }
    if (this.grData.grlb === "出让方") {
      if (this.grData.jtcy.length > 0) {
        this.grData.jtcy.forEach((v) => {
          if (v.grlb === "配偶") {
            this.wifeshow = false;
            this.wgrqch = "配偶信息";
          } else {
            this.childshow = false;
          }
        });
      }
    } else if (this.grData.grlb === "受让方") {
      if (this.grData.jtcy.length > 0) {
        this.grData.jtcy.forEach((v) => {
          if (v.grlb === "配偶") {
            this.wifeshow = false;
            this.wgrqch = "配偶信息";
          } else {
            this.childshow = false;
          }
        });
      }
    }

    //一体机有关的
    this.http = axios.create();
    this.http.interceptors.request.use(
      (config) => {
        config.headers["Content-Type"] = "text/plain";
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
        console.log(response);
        let res = response.data;
        if (res.type == "success") {
          console.log(res);
          return Promise.resolve(res.data);
        } else {
          console.log(res.msg);
          return Promise.reject(res.msg);
        }
      },
      (error) => Promise.reject(error)
    );
    this.machineCode = window.localStorage.getItem("ext-device-code");
  },
  watch: {
    data: {
      handler(nVal, oVal) {
        this.grData = nVal;
        console.log(555,this.grData)
        console.log(666,this.ydgrData)
        //出让方修改手机
        this.ydgrData.forEach((v) => {
          if (v.jtcy !== null) {
            v.jtcy.forEach((m) => {
              if (m.grqch === this.grData.grqch) {
                v.jtcy[0].lxdh = this.grData.lxdh;
              }
            });
          }
        });
        //配偶信息修改手机
        this.ydgrData.forEach((v) => {
          this.grData.jtcy.forEach(m=>{
            if(m.grqch===v.grqch&&v.qllb===this.grData.qllb){
              v.lxdh=m.lxdh
            }
          })
          // if(v.qllb===this.grData.qllb&&v.grqch===this.grData.grqch){
          //   v.lxdh=this.grData.lxdh
          // }
        });
        if (this.grData.grlb === "受让方") {
          if (this.grData.jtcy.length > 0) {
            this.grData.jtcy.forEach((v) => {
              if (v.grlb === "配偶") {
                this.wifeshow = false;
                this.wgrqch = "配偶信息";
              } else {
                this.childshow = false;
              }
            });
          } else {
            this.wifeshow = true;
          }
        }
      },
      deep: true,
    },
    ydgr: {
      handler(nVal, oVal) {
        this.ydgrData = nVal;
      },
      deep: true,
    },

    machineCode(val) {
      if (val) {
        this.ip = MachineCodeUtil(val);
        if (this.ip) {
          window.localStorage.setItem("ext-device-code", val);
        }
      }
    },
  },
  methods: {
    dqspz(index) {
      this.index = index;
      this.srOk();
    },
    srOk() {
      if (this.ip && this.machineCode) {
        this.http
          .get(this.getServerUrl("/device2/index"))
          .then((respData) => {
            this.pageInfo = "index";
            this.http
              .get(this.getServerUrl("/device2/IDCard"))
              .then((respData) => {
                this.$message.info("读取成功点击识别");
                this.pageInfo = "IDCard";
                this.dialog1 = false;
                this.dialogDuQu = true;
              });
          })
          .catch((err) => {
            this.$message.error("连接失败，请重新连接！");
            this.dialog1 = true;
          });
      } else {
        this.$message.error("请输入正确的连接码！");
        this.dialog1 = true;
      }
    },
    //身份证读取成功回显
    duquSFZOk() {
      this.http
        .get(this.getServerUrl("/IDCardInfo"))
        .then((respData) => {
          let idCardInfo = respData;
          console.log(idCardInfo);
          this.grData.jtcy[this.index].grqch = idCardInfo.name;
          this.grData.jtcy[this.index].zjhm = idCardInfo.id;
          this.pageInfo = "IDCard";
          this.dialogDuQu = false;
        })
        .catch((err) => {
          this.$message.error(err);
        });
    },
    //拼接URL
    getServerUrl(url) {
      return `http://${this.ip}:8795${url}`;
    },

    //身份证读卡器 1
    idCardReadTlFn1(res) {
      this.grData.jtcy.push({
        grlb: "配偶",
        grqch: res.partyName,
        lxdh: "",
        zjlb: "居民身份证",
        zjhm: res.certNumber,
      });
      this.wifeshow = false;
      this.$forceUpdate();
    },
    //添加配偶
    addWife() {
      console.log(426, this.grData);
      this.grData.jtcy.push({
        grlb: "配偶",
        grqch: "",
        lxdh: "",
        zjlb: "居民身份证",
        zjhm: "",
      });
      this.wifeshow = false;
      this.$forceUpdate();
    },
    //删除配偶
    wdelete() {
      let data = [];
      this.grData.jtcy.forEach((v) => {
        if (v.grlb !== "配偶") {
          data.push(v);
        }
      });
      this.grData.jtcy = data;
      this.wifeshow = true;
    },
    //身份证读卡器 2
    idCardReadTlFn2(res) {
      this.grData.jtcy.push({
        grlb: "未成年子女",
        grqch: res.partyName,
        lxdh: "",
        zjlb: "居民身份证",
        zjhm: res.certNumber,
      });
      this.childshow = false;
      this.$forceUpdate();
    },
    //添加未成年子女信息
    addchild() {
      console.log(111, this.grData);
      this.grData.jtcy.push({
        grlb: "未成年子女",
        grqch: "",
        lxdh: "",
        zjlb: "居民身份证",
        zjhm: "",
      });
      this.childshow = false;
      this.$forceUpdate();
    },
    //删除未成年信息
    cdelete(i) {
      let data = [];
      if (this.grData.jtcy.length > 0) {
        this.grData.jtcy.forEach((v, k) => {
          if (Number(k) !== i) {
            data.push(v);
          }
        });
        this.grData.jtcy = data;
        if (this.grData.jtcy.length === 0) {
          this.childshow = true;
        }
      } else {
        this.childshow = true;
      }
      this.$forceUpdate();
    },
    //搜索未成年子女
    selectWcn(i, e) {
      console.log(123, this.ydgrData);
      if (this.ydgrData.length > 1) {
        this.ydgrData.forEach((v) => {
          if (v.jtcy !== null) {
            if (v.jtcy.length > 0) {
              v.jtcy.forEach((m) => {
                if (m.grqch === e) {
                  this.grData.jtcy[i].zjhm = m.zjhm;
                }
              });
            }
          }
        });
      }
      this.$forceUpdate();
    },
    //搜索配偶
    selectPo(i, e) {
      console.log(777,this.ydgrData)
      if (this.ydgrData.length > 1) {
        this.ydgrData.forEach((v) => {
          if (v.grqch === e && v.lxdh !== ""&&v.qllb===this.grData.qllb) {
            this.grData.jtcy[i].lxdh = v.lxdh;
            this.grData.jtcy[i].zjhm = v.zjhm;
          } else if (v.grqch === e) {
            this.grData.jtcy[i].zjhm = v.zjhm;
          }
        });
      }
      this.$forceUpdate();
    },
  },
};
</script>
<style lang="scss" scoped>
.l {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex: 1;
  margin-left: 16px;
  .title-text {
    font-size: 18px;
    letter-spacing: 1px;
    line-height: 44px;
  }
  .stripe {
    display: inline-block;
    width: 6px;
    min-width: 6px;
    height: 22px;
    background-color: #f0ad4e;
    margin-right: 8px;
  }
}
</style>