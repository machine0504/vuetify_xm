<template>
  <div class="modules-div">
    <div class="bit-title">
      <bit-title :title="`项目-幢-销售计划`"></bit-title>
    </div>
    <div
      v-for="(zh, index) in data.jd_f.zhlist"
      :key="'indexzh_' + index"
      :style="{ marginTop: index > 0 ? '12px' : '' }"
    >
      <v-card flat>
        <v-card outlined>
          <v-card-text class="pa-2 pb-3 pt-1">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                ><bit-input
                  label="幢号"
                  disabled
                  auto-grow
                  clearable
                  v-model="zh.lh"
                ></bit-input
              ></v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                ><bit-input
                  label="幢坐落"
                  disabled
                  auto-grow
                  clearable
                  v-model="zh.zl"
                ></bit-input
              ></v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                ><bit-date
                  label="开盘日期"
                  date
                  auto-grow
                  placeholder="请选择日期"
                  v-model="zh.kprq"
                ></bit-date
              ></v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                ><bit-input
                  label="开盘地点"
                  clearable
                  v-model="zh.kpdd"
                ></bit-input
              ></v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-select
                  label="选房方式"
                  :items="$selectList.xffs"
                  item-text="dickey"
                  item-value="dickey"
                ></bit-select>
              </v-col>
            </v-row>
            <!-- 销售企业 -->
            <div class="modules-div">
              <div class="bit-title">
                <bit-title title="销售企业">
                  <template slot="btn">
                    <v-btn
                      title="添加"
                      class="add-btn px-0"
                      depressed
                      text
                      color="primary"
                      @click="xsqyAddFn(zh)"
                      ><v-icon size="36">mdi-plus-circle</v-icon></v-btn
                    >
                  </template>
                </bit-title>
              </div>
              <div
                v-for="(xsqy, index1) in data.jd_gr"
                :key="'indexxsqy_' + index1"
                :style="{ marginTop: index1 > 0 ? '12px' : '' }"
              >
                <v-card
                  outlined
                  v-if="
                    (xsqy.dwlb == '自销企业' || xsqy.dwlb == '代销企业') &&
                    xsqy.xsxx[0] &&
                    xsqy.xsxx[0].zhdjdydm == zh.zhdjdydm
                  "
                >
                  <div class="del-btn-div">
                    <v-btn
                      title="移除"
                      class="del-btn"
                      depressed
                      text
                      color="error"
                      @click="xsqyDelFn(xsqy)"
                      ><v-icon size="36">mdi-minus-circle</v-icon></v-btn
                    >
                  </div>
                  <v-card-text class="pa-2 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-select
                          label="销售方式"
                          noDefault
                          :items="$selectList.xsfs"
                          item-text="dickey"
                          item-value="dickey"
                          v-model="xsqy.xsfs"
                          @change="xsfsChangeFn($event, xsqy)"
                        ></bit-select>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                        ><bit-input
                          label="企业全称"
                          auto-grow
                          clearable
                          v-model="xsqy.dwqch"
                        ></bit-input
                      ></v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                        ><bit-input
                          label="企业信用代码"
                          auto-grow
                          clearable
                          v-model="xsqy.zjhm"
                        ></bit-input
                      ></v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                        ><bit-input
                          label="企业地址"
                          auto-grow
                          clearable
                          v-model="xsqy.dz"
                        ></bit-input
                      ></v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                        ><bit-input
                          label="企业电话号码"
                          auto-grow
                          clearable
                          v-model="xsqy.lxdh"
                        ></bit-input
                      ></v-col>
                      <template v-for="(grxx, indexfddbr) in xsqy.grxx">
                        <template v-if="grxx.grlb == '法定代表人'">
                          <v-col
                            :key="'indexfddbr1_' + indexfddbr"
                            class="pa-0 px-2"
                            cols="12"
                            sm="12"
                            md="6"
                            lg="4"
                            ><bit-input
                              label="法人代表全称"
                              auto-grow
                              clearable
                              v-model="grxx.grqch"
                            ></bit-input
                          ></v-col>
                          <v-col
                            :key="'indexfddbr2_' + indexfddbr"
                            class="pa-0 px-2"
                            cols="12"
                            sm="12"
                            md="6"
                            lg="4"
                            ><bit-input
                              label="法人代表身份证号码"
                              auto-grow
                              clearable
                              v-model="grxx.zjhm"
                            ></bit-input
                          ></v-col>
                          <v-col
                            :key="'indexfddbr3_' + indexfddbr"
                            class="pa-0 px-2"
                            cols="12"
                            sm="12"
                            md="6"
                            lg="4"
                            ><bit-input
                              label="法人代表电话号码"
                              auto-grow
                              clearable
                              v-model="grxx.lxdh"
                            ></bit-input
                          ></v-col>
                        </template>
                      </template>
                    </v-row>
                    <div class="modules-div">
                      <div class="bit-title">
                        <bit-title title="销售负责人">
                          <template slot="btn">
                            <v-btn
                              title="添加"
                              class="add-btn px-0"
                              depressed
                              text
                              color="primary"
                              @click="xsfzrAddFn(xsqy)"
                              ><v-icon size="36">mdi-plus-circle</v-icon></v-btn
                            >
                          </template>
                        </bit-title>
                      </div>
                      <div
                        v-for="(xsfzr, index2) in xsqy.grxx"
                        :key="'indexxsfzr_' + index2"
                        :style="{ marginTop: index2 > 0 ? '12px' : '' }"
                      >
                        <v-card outlined v-if="xsfzr.grlb == '销售负责人'">
                          <div class="del-btn-div">
                            <v-btn
                              title="移除"
                              class="del-btn"
                              depressed
                              text
                              color="error"
                              @click="xsfzrDelFn(xsfzr, xsqy)"
                              ><v-icon size="36"
                                >mdi-minus-circle</v-icon
                              ></v-btn
                            >
                          </div>
                          <v-card-text class="pa-2 pb-3 pt-1">
                            <v-row class="pa-0 ma-0">
                              <v-col
                                class="pa-0 px-2"
                                cols="12"
                                sm="12"
                                md="6"
                                lg="4"
                                ><bit-input
                                  label="负责人全称"
                                  auto-grow
                                  clearable
                                  v-model="xsfzr.grqch"
                                ></bit-input
                              ></v-col>
                              <v-col
                                class="pa-0 px-2"
                                cols="12"
                                sm="12"
                                md="6"
                                lg="4"
                                ><bit-input
                                  label="负责人身份证号码"
                                  auto-grow
                                  clearable
                                  v-model="xsfzr.zjhm"
                                ></bit-input
                              ></v-col>
                              <v-col
                                class="pa-0 px-2"
                                cols="12"
                                sm="12"
                                md="6"
                                lg="4"
                                ><bit-input
                                  label="负责人电话号码"
                                  auto-grow
                                  clearable
                                  v-model="xsfzr.lxdh"
                                ></bit-input
                              ></v-col>
                            </v-row>
                          </v-card-text>
                        </v-card>
                      </div>
                    </div>
                  </v-card-text>
                </v-card>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-card>
    </div>
  </div>
</template>
<script>
export default {
  name: "xsfa",
  props: {
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    dwinfoData: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
    };
  },
  watch: {},
  async created() {

  },
  methods: {
    //销售方式xsfsChangeFn
    xsfsChangeFn(e, xsqy) {
      console.log("销售方式:", e, xsqy);
      if (e === "代销") {
        xsqy.dwlb = "代销企业";
        xsqy.js = "代销企业";
      } else if (e === "自销") {
        xsqy.dwlb = "自销企业";
        xsqy.js = "自销企业";
      }
      this.$forceUpdate();
    },
    //销售企业添加
    xsqyAddFn(zh) {
      console.log(999988877, zh);
      this.data.jd_gr.push({
        xsfs: "自销",
        dwqch: this.dwinfoData.dwqch,
        zjlb: this.dwinfoData.zjlb,
        zjhm: this.dwinfoData.zjhm,
        lxdh: this.dwinfoData.lxdh,
        dz: this.dwinfoData.dz,
        dwlb: "自销企业",
        js: "自销企业",
        xsxx: [
          {
            zl: zh.zl,
            zhdjdydm: zh.zhdjdydm,
          },
        ],
        grxx: [
          {
            grlb: "法定代表人",
            js: "法定代表人",
            grqch: this.dwinfoData.fddbr.grqch,
            zjhm: this.dwinfoData.fddbr.zjhm,
            zjlb: this.dwinfoData.fddbr.zjlb,
            lxdh: this.dwinfoData.fddbr.lxdh,
            wxno: this.dwinfoData.fddbr.wxno,
          },
          {
            grlb: "销售负责人",
            js: "销售负责人",
            grqch: this.grInfo.grqch,
            zjlb: this.grInfo.zjlb,
            zjhm: this.grInfo.zjhm,
            lxdh: this.grInfo.lxdh,
          },
        ],
      });
      this.$forceUpdate();
    },
    //销售企业删除
    xsqyDelFn(xsqy, zh) {
      xsqy.sfyx = "0";
      let delIndex = this.data.jd_gr.findIndex(
        (val) => val.sfyx && val.sfyx == "0"
      );
      this.data.jd_gr.splice(delIndex, delIndex > -1 ? 1 : 0);
      this.$forceUpdate();
    },
    //销售负责人添加
    xsfzrAddFn(xsqy) {
      xsqy.grxx.push({
        grlb: "销售负责人",
        js: "销售负责人",
        grqch: "",
        zjlb: "居民身份证",
        zjhm: "",
        lxdh: "",
      });
      this.$forceUpdate();
    },
    //销售负责人删除
    xsfzrDelFn(xsfzr, xsqy) {
      xsfzr.sfyx = "0";
      let delIndex = xsqy.grxx.findIndex((val) => val.sfyx && val.sfyx == "0");
      xsqy.grxx.splice(delIndex, delIndex > -1 ? 1 : 0);
      this.$forceUpdate();
    },
  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
  margin-right: 4px;
}
.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -16px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
</style>