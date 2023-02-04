<template>
  <div>
    <v-form ref="form" lazy-validation>
      <template v-if="data.jd_f.zhlist.length > 0">
        <div class="modules-div" v-for="(item, i) in zhuanglist" :key="i">
          <v-card flat>
            <div class="modules-content" style="margin-top: 20px">
              <v-row class="pa-0 ma-0">
                <v-expansion-panels popout>
                  <v-expansion-panel
                    style="max-width: calc(100% - 5px); margin-top: 10px"
                  >
                    <v-expansion-panel-header
                      style="margin-left: -24px"
                      @click="removeChoosed"
                    >
                      <template v-slot:default="{ open }">
                        <v-row no-gutters>
                          <div class="bit-title">
                            <bit-title title="一房一价"></bit-title>
                          </div>
                          <v-col v-if="open" dense float class="float-right">
                            <v-col class="" v-if="canEdit">
                              <v-btn
                                top
                                float
                                small
                                right
                                max-width="100"
                                class="mr-2 blue lighten-1 float-right"
                                rounded
                                dark
                                @click.stop="openQuick(i)"
                                >拟售单价</v-btn
                              >
                            </v-col>
                          </v-col>
                        </v-row>
                      </template>
                    </v-expansion-panel-header>
                    <v-expansion-panel-content
                      class="panel-content"
                      style="margin-left: -20px; margin-right: -20px"
                    >
                      <!-- 颜色表 -->
                      <div class="color-div" ref="colorDiv">
                        <v-row
                          style="
                            white-space: nowrap;
                            color: #313131;
                            margin-left: 3px;
                            margin-right: 3px;
                            margin-top: 10px;
                          "
                          cols="12"
                          align="center"
                          justify="center"
                        >
                          <v-row align="center" justify="center" cols="4">
                            <div class="a-upload">
                              <v-btn
                                style="
                                  height: 0px;
                                  color: #888;
                                  margin-left: -5px;
                                "
                                @click.stop="exportExcel(item.zxh)"
                                ><span style="margin-bottom: 3px"
                                  >导出拟售单价表</span
                                ></v-btn
                              >
                            </div>
                          </v-row>
                          <v-row align="center" justify="center" cols="4">
                            <div class="a-upload">
                              <label for="shuju"></label>
                              <input
                                type="file"
                                id="shuju"
                                @change="uploadFile1($event)"
                                accept=".csv, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                              />拟售单价表单上传
                            </div>
                          </v-row>
                        </v-row>
                      </div>
                      <v-container fluid>
                        <v-row
                          cols="12"
                          align="center"
                          justify="center"
                          no-gutters
                          style="
                            background-color: #f1f2f3;
                            margin-bottom: -13px;
                          "
                        >
                          <v-col
                            @click="chooseFangBt(i, 'all')"
                            class="pa-3"
                            cols="3"
                            style="
                              border-right: solid 1px #d1d4d6;
                              border-top: solid 1px #d1d4d6;
                              background-color: #f1f2f3;
                            "
                          >
                            楼层
                            <v-icon
                              v-if="allChoose[i] && hasChoose && canEdit"
                              color="#77b5df"
                              >mdi-check-circle-outline</v-icon
                            >
                            <v-icon
                              v-if="!allChoose[i] && hasChoose && canEdit"
                              color="#77b5df"
                              >mdi-checkbox-blank-circle-outline</v-icon
                            >
                          </v-col>
                          <v-col>
                            <v-icon
                              v-if="item.hlist.length > 1"
                              @click="reduce(i)"
                              color="#77b5e9"
                              >mdi-chevron-double-left</v-icon
                            >
                            <v-icon @click="moveLeft(i)" color="#77b5e9"
                              >mdi-chevron-left</v-icon
                            >
                          </v-col>
                          <v-col
                            @click="chooseFangBt(i, 'danyuan')"
                            class="pa-3"
                            cols="4"
                          >
                            {{ item.hlist[danyuanIndex[i]].dy }}
                            单元
                          </v-col>
                          <v-col>
                            <v-icon @click="moveRight(i)" color="#77b5e9"
                              >mdi-chevron-right</v-icon
                            >
                            <v-icon
                              v-if="item.hlist.length > 1"
                              @click="add(i)"
                              color="#77b5e9"
                              >mdi-chevron-double-right</v-icon
                            >
                          </v-col>
                        </v-row>
                      </v-container>

                      <v-carousel
                        style="
                          height: auto !important;
                          min-height: 80px;
                          max-height: 100%;
                        "
                        v-model="carouselModel"
                        hide-delimiters
                        :show-arrows="false"
                        light
                        :touch="{}"
                        :touchless="false"
                      >
                        <v-carousel-item
                          v-for="(items1, index1) in item.hlist[danyuanIndex[i]]
                            .c"
                          :key="index1"
                        >
                          <v-container
                            no-gutters
                            style="
                              height: 100%;
                              overflow-y: hidden;
                              max-width: 100%;
                            "
                          >
                            <v-row
                              id="waibu_row"
                              class="waibu_row"
                              cols="12"
                              style="
                                max-height: 100%;
                                overflow-y: scroll;
                                border: solid 1px #d1d4d6;
                                margin-top: -15px;
                              "
                              no-gutters
                            >
                              <v-col cols="3" style="border: solid 1px #d1d4d6">
                                <v-col
                                  @click="chooseFangBt(i, 'ceng', index1)"
                                  style="border: solid 1px #d1d4d6"
                                  v-for="(items1, index1) in item.hlist[
                                    danyuanIndex[i]
                                  ].c"
                                  :key="index1"
                                  >{{ items1.qsc }}层</v-col
                                >
                              </v-col>
                              <v-col
                                ref="listScrollRef"
                                class="neibu_col"
                                align="start"
                                justify="center"
                                cols="9"
                                style=""
                              >
                                <v-col
                                  id="bbb"
                                  v-for="(items1, index1) in item.hlist[
                                    danyuanIndex[i]
                                  ].c"
                                  :key="index1"
                                  style="border: solid 1px #fff"
                                >
                                  <div
                                    class="chaoChu_col"
                                    cols="3"
                                    v-for="(items2, index2) in items1.h"
                                    :key="index2"
                                  >
                                    <v-card
                                      class="classCardWu2"
                                      v-if="!items2.choose"
                                      justify="center"
                                      align="center"
                                    >
                                    </v-card>
                                    <v-card
                                      class="classCardWu"
                                      v-if="
                                        items2.choose && items2.syq == 'false'
                                      "
                                      justify="center"
                                      align="center"
                                      @click="chooseWu()"
                                    >
                                      <span class="spanZi">{{
                                        items2.fh
                                      }}</span>
                                    </v-card>
                                    <v-card
                                      color="#66CDAA"
                                      class="classCard"
                                      style="position: relative"
                                      v-if="
                                        items2.choose && items2.syq == 'true'
                                      "
                                      justify="center"
                                      align="center"
                                      @click="
                                        chooseFangHao2(
                                          i,
                                          items2.hdjdydm,
                                          index1,
                                          index2
                                        )
                                      "
                                    >
                                      <span
                                        v-if="items2.nsdj == null"
                                        class="spanZi"
                                        >{{ items2.fh }}</span
                                      >
                                      <span
                                        v-if="items2.nsdj != null"
                                        class="spanZi"
                                        style="
                                          position: absolute;
                                          top: 3%;
                                          font-size: 14px;
                                          line-height: 14px;
                                        "
                                        >{{ items2.fh }}</span
                                      >
                                      <span
                                        v-if="items2.nsdj != null"
                                        class="spanZi_jg"
                                        style="
                                          position: absolute;
                                          bottom: 2%;
                                          color: #fe9501;
                                          font-size: 10px;
                                          line-height: 14px;
                                        "
                                        >{{ items2.nsdj }}元/㎡</span
                                      >
                                      <span
                                        v-if="items2.chooseFang == true"
                                        class="spanIcon"
                                        ><v-icon dark
                                          >mdi-checkbox-marked-circle</v-icon
                                        ></span
                                      >
                                      <span
                                        @click.stop="
                                          clickFWXX(2, item.lh, items2)
                                        "
                                        style="
                                          position: absolute;
                                          right: 0%;
                                          z-index: 5;
                                        "
                                        ><v-icon dark
                                          >mdi-gesture-tap-button</v-icon
                                        ></span
                                      >
                                    </v-card>
                                  </div>
                                </v-col>
                              </v-col>
                            </v-row>
                          </v-container>
                        </v-carousel-item>
                      </v-carousel>
                      <v-row justify="center">
                        <v-dialog
                          v-model="dialogFWXX"
                          scrollable
                          max-width="90%"
                        >
                          <v-card>
                            <v-card-title style="background-color: aliceblue"
                              >房屋信息</v-card-title
                            >
                            <v-divider></v-divider>
                            <v-card-text style="height: 300px">
                              <v-radio-group v-model="dialogm1" column>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="5" class="text-left">
                                    所在起始层：
                                  </v-col>
                                  <v-col cols="7" class="text-right">
                                    {{ itemsFWXX.qsc }}
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="5" class="text-left">
                                    所在终止层：
                                  </v-col>
                                  <v-col cols="7" class="text-right">
                                    {{ itemsFWXX.zhzhc }}
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="5" class="text-left">
                                    房号：
                                  </v-col>
                                  <v-col cols="7" class="text-right">
                                    {{ itemsFWXX.fh }}
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="5" class="text-left">
                                    户型居室：
                                  </v-col>
                                  <v-col cols="7" class="text-right">
                                    {{ itemsFWXX.hx }}
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="5" class="text-left">
                                    建筑面积（㎡）：
                                  </v-col>
                                  <v-col cols="7" class="text-right">
                                    {{ itemsFWXX.jzmj }}
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="6" class="text-left">
                                    套内建筑面积（㎡）：
                                  </v-col>
                                  <v-col cols="6" class="text-right">
                                    {{ itemsFWXX.tnjzmj }}㎡
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="6" class="text-left">
                                    分摊建筑面积（㎡）：
                                  </v-col>
                                  <v-col cols="6" class="text-right">
                                    {{ itemsFWXX.ftjzmj }}㎡
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="6" class="text-left">
                                    装修类型：
                                  </v-col>
                                  <v-col cols="6" class="text-right">
                                    {{ itemsFWXX.zxsp }}
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="6" class="text-left">
                                    建面价格(元/㎡)：
                                  </v-col>
                                  <v-col cols="6" class="text-right">
                                    {{ itemsFWXX.nsdj }}元/㎡
                                  </v-col>
                                </v-row>
                                <v-row
                                  style="margin-bottom: 10px"
                                  cols="12"
                                  align="end"
                                  justify="end"
                                  no-gutters
                                >
                                  <v-col cols="6" class="text-left">
                                    套面价格(元/㎡)：
                                  </v-col>
                                  <v-col cols="6" class="text-right">
                                    {{ itemsFWXX.tmdj }}元/㎡
                                  </v-col>
                                </v-row>
                              </v-radio-group>
                            </v-card-text>
                            <v-divider></v-divider>
                            <v-card-actions>
                              <v-btn
                                color="blue darken-1"
                                style="background-color: aliceblue"
                                text
                                @click="dialogFWXX = false"
                                >取消</v-btn
                              >
                            </v-card-actions>
                          </v-card>
                        </v-dialog>
                      </v-row>
                    </v-expansion-panel-content>
                  </v-expansion-panel>
                </v-expansion-panels>
              </v-row>
            </div>
          </v-card>
        </div>
      </template>
    </v-form>
    <template>
      <v-row justify="center">
        <v-dialog v-model="dialog" max-width="600px">
          <v-card>
            <v-form ref="form_piliang" v-model="valid_piliang">
              <v-card-text class="pb-0">
                <v-row>
                  <v-col cols="12" class="py-0">
                    <bit-select
                      label="装修类型"
                      v-model="zxsp"
                      :items="$selectList.zxsp"
                      item-text="dickey"
                      item-value="dicvalue"
                    ></bit-select>
                  </v-col>
                  <v-col cols="12" class="py-0">
                    <bit-input
                      required
                      auto-grow
                      label="建面价格(元/㎡)"
                      v-model="nsdj"
                      :rules="formRules.float2Rules"
                      clearable
                    ></bit-input>
                    <bit-input
                      required
                      auto-grow
                      label="毛坯价格(元/㎡)"
                      v-model="mpjj"
                      :rules="formRules.float2Rules"
                      clearable
                    ></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
              <v-card-actions>
                <v-col class="pt-0 d-flex justify-space-around" cols="12">
                  <v-btn color="primary" @click="quickCreate(2)">保存</v-btn>
                </v-col>
              </v-card-actions>
            </v-form>
          </v-card>
        </v-dialog>
      </v-row>
    </template>
  </div>
</template>

<script>
import Vue from "vue";
import { nameExit } from '@/pages/apply/name';
import { formRules,NOEmpty,mjRulesCanNull } from '@/common/validate-rules.js';
export default {
  components: {  },
  name: "jiagebeian",
  props: {
    canEdit:{
        type:Boolean,
        default:()=>{
            return false
        }
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    ywbh: {
      type: [String, Number],
      default: "",
    },
  },
  mounted() {
    this.zhuanglist = JSON.parse(JSON.stringify(this.data.jd_f.zhlist));
    for (let i = 0; this.zhuanglist.length > i; i++) {
      let a = this.$bit.housesGroupFn(this.zhuanglist[i].hlist).dy;
      this.zhuanglist[i].hlist = a;
      for (let l = 0; this.zhuanglist[i].hlist.length > l; l++) {
        for (let j = 0; this.zhuanglist[i].hlist[l].c.length > j; j++) {
          for (let k = 0; this.zhuanglist[i].hlist[l].c[j].h.length > k; k++) {
            Vue.set(this.zhuanglist[i].hlist[l].c[j].h[k], "chooseFang", false);
            Vue.set(this.zhuanglist[i].hlist[l].c[j].h[k], "choose", true);
            Vue.set(this.zhuanglist[i].hlist[l].c[j].h[k], "syq", "true");
            this.bcysts++;
            this.bcysmj += this.zhuanglist[i].hlist[l].c[j].h[k].jzmj;
          }
        }
        this.danyuanIndex[i] = 0;
        this.allChoose[i] = false;
      }
    }
  },
  data() {
    return {
      formRules,
	  nameExit,
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      dialogm1: "",
      choosedArr: [
        {
          hlist: [],
        },
      ],
      choosedArrIndex: 0,
      allurl: "",

      carouselModel: 0,

      danYuanHao: 0,
      hasChoose: true,
      dialogFWXX: false,

      dialog: false,
      nsdj: null,
      mpjj: null,

      itemsFWXX: {
        ywxl: "",
      },

      valid_piliang: true,

      zxsp: null,
      zhuanglist: [],
      danyuanIndex: [],
      allChoose: [],
    };
  },
  methods: {
    openQuick(i) {
      if (this.choosedArr[0].hlist.length != 0) {
        this.dialog = !this.dialog;
        this.zh1Ix = i;
      } else {
        this.$message.error("请选择房屋!");
      }
    },
    removeChoosed() {
      for (let i = 0; this.zhuanglist.length > i; i++) {
        for (let l = 0; this.zhuanglist[i].hlist.length > l; l++) {
          for (let j = 0; this.zhuanglist[i].hlist[l].c.length > j; j++) {
            for (
              let k = 0;
              this.zhuanglist[i].hlist[l].c[j].h.length > k;
              k++
            ) {
              Vue.set(
                this.zhuanglist[i].hlist[l].c[j].h[k],
                "chooseFang",
                false
              );
              // Vue.set(this.zhuanglist[i].hlist[l].c[j].h[k],"choose",false);
            }
          }
        }
      }
    },
    exportExcel(zxh) {
      console.log("zxh", zxh);

      this.allurl = `${window.baseConfig.baseUrl.replace(
        "ii/#",
        "ii-ui"
      )}/export/downloadTableFile?parameter=1203_ywbh:${this.ywbh}_zxh:${zxh}`;
      console.log("allurl", this.allurl);

      function checkMobile() {
        var pda_user_agent_list = new Array(
          "2.0 MMP",
          "240320",
          "AvantGo",
          "BlackBerry",
          "Blazer",
          "Cellphone",
          "Danger",
          "DoCoMo",
          "Elaine/3.0",
          "EudoraWeb",
          "hiptop",
          "IEMobile",
          "KYOCERA/WX310K",
          "LG/U990",
          "MIDP-2.0",
          "MMEF20",
          "MOT-V",
          "NetFront",
          "Newt",
          "Nintendo Wii",
          "Nitro",
          "Nokia",
          "Opera Mini",
          "Opera Mobi",
          "Palm",
          "Playstation Portable",
          "portalmmm",
          "Proxinet",
          "ProxiNet",
          "SHARP-TQ-GX10",
          "Small",
          "SonyEricsson",
          "Symbian OS",
          "SymbianOS",
          "TS21i-10",
          "UP.Browser",
          "UP.Link",
          "Windows CE",
          "WinWAP",
          "Android",
          "iPhone",
          "iPod",
          "iPad",
          "Windows Phone",
          "HTC" /*, "GTB"*/
        );
        var pda_app_name_list = new Array("Microsoft Pocket Internet Explorer");
        var user_agent = navigator.userAgent.toString();
        for (let i = 0; i < pda_user_agent_list.length; i++) {
          if (user_agent.indexOf(pda_user_agent_list[i]) >= 0) {
            return true;
          }
        }
        var appName = navigator.appName.toString();
        for (let i = 0; i < pda_app_name_list.length; i++) {
          if (user_agent.indexOf(pda_app_name_list[i]) >= 0) {
            return true;
          }
        }
        return false;
      }
      if (checkMobile()) {
        //移动端------
        let u = navigator.userAgent;
        let isAndroid = u.indexOf("Android") > -1 || u.indexOf("Linux") > -1; //g
        let isIOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        if (isAndroid) {
          //这个是安卓操作系统
          window.location.href = this.allurl;
        }
        if (isIOS) {
          //这个是ios操作系统
          this.dialog_xiazai = true; //使用复制链接的方法
        }
      } else {
        //pc端------------
        window.open(this.allurl);
      }
    },

    async uploadFile1(e) {
      let file = Array.from(e.target.files);
      file.forEach((v) => {
        if (
          v.type.split("/")[1].indexOf("sheet") != -1 ||
          v.type.split("/")[1].indexOf("excel") != -1
        ) {
          let reader = new FileReader();
          reader.readAsDataURL(v);
          const that = this;
          reader.onload = async function () {
            that.valueUrl = this.result;
            await that.$http
              .post("/saveHuNsdjByBatchImport", {
                ywbh: that.ywbh,
                fileName: v.name,
                fileData: that.valueUrl.split(",")[1],
              })
              .then((res) => {
                let zlist = that.zhuanglist;
                if (res.hList) {
                  for (let i = 0; zlist.length > i; i++) {
                    for (let j = 0; zlist[i].hlist.length > j; j++) {
                      for (let k = 0; zlist[i].hlist[j].c.length > k; k++) {
                        for (
                          let l = 0;
                          zlist[i].hlist[j].c[k].h.length > l;
                          l++
                        ) {
                          for (let f = 0; res.hList.length > f; f++) {
                            if (
                              zlist[i].hlist[j].c[k].h[l].hdjdydm ==
                              res.hList[f].hdjdydm
                            ) {
                              console.log("===4=====", 4);
                              zlist[i].hlist[j].c[k].h[l].nsdj =
                                res.hList[f].nsdj;
                              zlist[i].hlist[j].c[k].h[l].zxsp =
                                res.hList[f].zxsp;
                            }
                          }
                        }
                      }
                    }
                  }
                  that.$message.success("导入成功!");
                }
              });
          };
        } else {
          this.$message.error("上传格式不正确.014MDX");
        }
      });
    },
    chooseFangHao2(zh1Index, Hdjdydm, index1, index2) {
      //單選
      console.log(this.hasChoose);
      if (this.hasChoose) {
        this.chooseFangBt(zh1Index, "fang", index1, index2);
      } else {
        this.$router.push({
          path: "/apply",
          query: { hdjdydm: Hdjdydm, ...this.$route.query },
        });
      }
    },
    chooseFangBt(zh1Index, type, louCengIndex, fangIndex) {
      console.log("11111");
      if (type == "all") {
        if (this.allChoose[zh1Index]) {
          for (let i = 0; this.zhuanglist[zh1Index].hlist.length > i; i++) {
            for (
              let j = 0;
              this.zhuanglist[zh1Index].hlist[i].c.length > j;
              j++
            ) {
              for (
                let k = 0;
                this.zhuanglist[zh1Index].hlist[i].c[j].h.length > k;
                k++
              ) {
                if (
                  this.zhuanglist[zh1Index].hlist[i].c[j].h[k].syq == "true"
                ) {
                  //未做过预售许可的才能被点击
                  if (this.zhuanglist[zh1Index].hlist[i].c[j].h[k].chooseFang) {
                    //是要取消，所以要从打勾的数组中去掉
                    for (
                      let f = 0;
                      this.choosedArr[this.choosedArrIndex].hlist.length > f;
                      f++
                    ) {
                      if (
                        this.choosedArr[this.choosedArrIndex].hlist[f]
                          .hdjdydm ==
                        this.zhuanglist[zh1Index].hlist[i].c[j].h[k].hdjdydm
                      ) {
                        this.choosedArr[this.choosedArrIndex].hlist.splice(
                          f,
                          1
                        );
                        break;
                      }
                    }
                  }
                  Vue.set(
                    this.zhuanglist[zh1Index].hlist[i].c[j].h[k],
                    "chooseFang",
                    false
                  );
                }
              }
              Vue.set(
                this.zhuanglist[zh1Index].hlist[i].c[j],
                "chooseLouCeng",
                false
              );
            }
          }
          this.allChoose[zh1Index] = false;
        } else {
          for (let i = 0; this.zhuanglist[zh1Index].hlist.length > i; i++) {
            for (
              let j = 0;
              this.zhuanglist[zh1Index].hlist[i].c.length > j;
              j++
            ) {
              for (
                let k = 0;
                this.zhuanglist[zh1Index].hlist[i].c[j].h.length > k;
                k++
              ) {
                if (
                  this.zhuanglist[zh1Index].hlist[i].c[j].h[k].syq == "true"
                ) {
                  //未做过预售许可的才能被点击
                  if (
                    !this.zhuanglist[zh1Index].hlist[i].c[j].h[k].chooseFang
                  ) {
                    this.choosedArr[this.choosedArrIndex].hlist.push(
                      this.zhuanglist[zh1Index].hlist[i].c[j].h[k]
                    );
                  }
                  Vue.set(
                    this.zhuanglist[zh1Index].hlist[i].c[j].h[k],
                    "chooseFang",
                    true
                  );
                }
              }
              Vue.set(
                this.zhuanglist[zh1Index].hlist[i].c[j],
                "chooseLouCeng",
                true
              );
            }
          }
          this.allChoose[zh1Index] = true;
        }
      }
      if (type == "danyuan") {
        if (
          this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
            .chooseDanYuan
        ) {
          for (
            let i = 0;
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c
              .length > i;
            i++
          ) {
            for (
              let j = 0;
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i]
                .h.length > j;
              j++
            ) {
              if (
                this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                  i
                ].h[j].syq == "true"
              ) {
                //未做过预售许可的才能被点击
                if (
                  this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
                    .c[i].h[j].chooseFang
                ) {
                  for (
                    let f = 0;
                    this.choosedArr[this.choosedArrIndex].hlist.length > f;
                    f++
                  ) {
                    if (
                      this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm ==
                      this.zhuanglist[zh1Index].hlist[
                        this.danyuanIndex[zh1Index]
                      ].c[i].h[j].hdjdydm
                    ) {
                      this.choosedArr[this.choosedArrIndex].hlist.splice(f, 1);
                      break;
                    }
                  }
                }
                Vue.set(
                  this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
                    .c[i].h[j],
                  "chooseFang",
                  false
                );
              }
            }
            Vue.set(
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],
              "chooseLouCeng",
              false
            );
          }
          Vue.set(
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]],
            "chooseDanYuan",
            false
          );
        } else {
          for (
            let i = 0;
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c
              .length > i;
            i++
          ) {
            for (
              let j = 0;
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i]
                .h.length > j;
              j++
            ) {
              if (
                this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                  i
                ].h[j].syq == "true"
              ) {
                //未做过预售许可的才能被点击
                if (
                  !this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
                    .c[i].h[j].chooseFang
                ) {
                  this.choosedArr[this.choosedArrIndex].hlist.push(
                    this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
                      .c[i].h[j]
                  );
                }
                Vue.set(
                  this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
                    .c[i].h[j],
                  "chooseFang",
                  true
                );
              }
            }
            Vue.set(
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[i],
              "chooseLouCeng",
              true
            );
          }
          Vue.set(
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]],
            "chooseDanYuan",
            true
          );
        }
      }
      if (type == "ceng") {
        if (
          this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
            louCengIndex
          ].chooseLouCeng
        ) {
          for (
            let i = 0;
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
              louCengIndex
            ].h.length > i;
            i++
          ) {
            if (
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                louCengIndex
              ].h[i].syq == "true"
            ) {
              //未做过预售许可的才能被点击
              if (
                this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                  louCengIndex
                ].h[i].chooseFang
              ) {
                for (
                  let f = 0;
                  this.choosedArr[this.choosedArrIndex].hlist.length > f;
                  f++
                ) {
                  if (
                    this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm ==
                    this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
                      .c[louCengIndex].h[i].hdjdydm
                  ) {
                    this.choosedArr[this.choosedArrIndex].hlist.splice(f, 1);
                    break;
                  }
                }
              }
              Vue.set(
                this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                  louCengIndex
                ].h[i],
                "chooseFang",
                false
              );
            }
          }
          Vue.set(
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
              louCengIndex
            ],
            "chooseLouCeng",
            false
          );
        } else {
          for (
            let i = 0;
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
              louCengIndex
            ].h.length > i;
            i++
          ) {
            if (
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                louCengIndex
              ].h[i].syq == "true"
            ) {
              //未做过预售许可的才能被点击
              if (
                !this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                  louCengIndex
                ].h[i].chooseFang
              ) {
                this.choosedArr[this.choosedArrIndex].hlist.push(
                  this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]]
                    .c[louCengIndex].h[i]
                );
              }
              Vue.set(
                this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                  louCengIndex
                ].h[i],
                "chooseFang",
                true
              );
            }
          }
          Vue.set(
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
              louCengIndex
            ],
            "chooseLouCeng",
            true
          );
        }
      }
      if (type == "fang") {
        console.log(
          this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
            louCengIndex
          ].h[fangIndex]
        );
        if (
          this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
            louCengIndex
          ].h[fangIndex].syq == "true"
        ) {
          //未做过预售许可的才能被点击
          if (
            this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
              louCengIndex
            ].h[fangIndex].chooseFang
          ) {
            for (
              let f = 0;
              this.choosedArr[this.choosedArrIndex].hlist.length > f;
              f++
            ) {
              if (
                this.choosedArr[this.choosedArrIndex].hlist[f].hdjdydm ==
                this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                  louCengIndex
                ].h[fangIndex].hdjdydm
              ) {
                this.choosedArr[this.choosedArrIndex].hlist.splice(f, 1);
                break;
              }
            }
            Vue.set(
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                louCengIndex
              ].h[fangIndex],
              "chooseFang",
              false
            );
          } else {
            Vue.set(
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                louCengIndex
              ].h[fangIndex],
              "chooseFang",
              true
            );
            this.choosedArr[this.choosedArrIndex].hlist.push(
              this.zhuanglist[zh1Index].hlist[this.danyuanIndex[zh1Index]].c[
                louCengIndex
              ].h[fangIndex]
            );
          }
        }
      }
    },

    reduce(i) {
      if (this.zhuanglistt[i].hlist.length < 2) {
        //单元数量少于2时，不切换
        return;
      }

      if (this.carouselModel == 0) {
        this.carouselModel = this.zhuanglistt[i].hlist.length - 1;
      } else {
        this.carouselModel--;
      }
      if (this.danyuanIndex[i] == 0) {
        this.danyuanIndex[i] = this.zhuanglistt[i].hlist.length - 1;
      } else {
        this.danyuanIndex[i]--;
      }
      // this.danYuanHao = this.zhuanglistt[i][this.danyuanIndex[i]].dy;
    },
    moveRight(zh1Index) {
      this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft =
        this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft + 88;
    },
    moveLeft(zh1Index) {
      this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft =
        this.$refs.listScrollRef[this.danyuanIndex[zh1Index]].scrollLeft - 88;
    },
    chooseWu() {
      this.$message.error("该房屋不能选择！");
    },
    quickCreate(value) {
      let changeData = {
        hxh: [],
      };
      for (let i = 0; this.choosedArr.length > i; i++) {
        for (let j = 0; this.choosedArr[i].hlist.length > j; j++) {
          if (value == 1) {
            this.choosedArr[i].hlist[j].bkslb = this.bkslb;
          } else {
            this.choosedArr[i].hlist[j].nsdj = this.nsdj;
            this.choosedArr[i].hlist[j].zxsp = this.zxsp;
            this.choosedArr[i].hlist[j].nszj = this.roundFun(
              this.nsdj * this.choosedArr[i].hlist[j].jzmj,
              2
            );
            this.choosedArr[i].hlist[j].tmdj = this.roundFun(
              (this.nsdj * this.choosedArr[i].hlist[j].jzmj) /
                this.choosedArr[i].hlist[j].tnjzmj,
              2
            );
          }
          changeData.hxh.push(this.choosedArr[i].hlist[j].hxh);
        }
        this.choosedArr[i].hlist = [];
      }
      if (value == 1) {
        changeData.bkslb = this.bkslb;

        this.$http.post("/updateYsxkBkslb", changeData);
      } else {
        changeData.nsdj = this.nsdj;
        changeData.zxsp = this.zxsp;
        changeData.mpjj = this.mpjj;

        this.$http.post("/updateYsxkNsdj", changeData);
      }
      this.zxsp = "";
      this.nsdj = "";
      this.removeChoosed();
      this.dialog = !this.dialog;
    },
    clickFWXX(value, lh, items2) {
      console.log("房屋信息", items2);
      this.itemsFWXX = items2;
      this.itemsFWXX.lh = lh;
      this.itemsFWXX.tmdj = this.roundFun(
        (items2.nsdj * items2.jzmj) / items2.tnjzmj,
        2
      );
      this.dialogFWXX = true;
    },
    roundFun(value, n) {
      return Math.round(value * Math.pow(10, n)) / Math.pow(10, n);
    },
  },
};
</script>

<style lang="scss" scoped>
.modules-content.pt-3 {
  margin-bottom: 20px;
}
.modules-content {
  width: 100%;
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
  margin-bottom: -12px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
.step-tools {
  position: fixed;
  right: 10px;
  bottom: 150px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .tool {
    display: flex;
    justify-content: center;
    align-items: center;
    background-image: linear-gradient(to left, #ffc35e, #ffa15b, #fb8633);
    color: #fff;
    width: 50px;
    height: 50px;
    border-radius: 50px;
    overflow: hidden;
    opacity: 0.8;
    position: relative;
    cursor: pointer;
    margin-top: 1px;
  }
  .tool_none {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
    border-radius: 50px;
    overflow: hidden;
    opacity: 0.8;
    position: relative;
    cursor: pointer;
    margin-top: 1px;
  }
  .tool:hover {
    background-image: linear-gradient(to left, #fb8633, #fb8633, #fb8633);
  }
  .tool > i {
    color: #fff;
    font-size: 22px;
  }
}
.info-box {
  width: 100%;
  .info-box-item {
    height: 172px;
    width: 100%;
    padding-left: 20px;
    box-sizing: border-box;
    .info-title {
      width: 100%;
      height: 24px;
      span {
        display: inline-block;
        width: 6px;

        height: 13px;
        background-color: #ffb25a;
        margin-right: 8px;
      }
    }
    .info-file {
      padding: 12px;
      margin: 0 40px;

      height: 126px;
      box-sizing: border-box;
      position: relative;
      .input {
        position: absolute;
        z-index: 10;
        left: 12px;
        top: 12px;
        width: 102px;
        height: 102px;
        background: none;
        cursor: pointer;
        input {
          display: none;
        }
        label {
          display: inline-block;
          width: 100%;
          height: 100%;
          cursor: pointer;
        }
      }
      .upload-file {
        width: 102px;
        height: 102px;
        border: 1px dashed #8a8a8a;
        padding-top: 0px;
        box-sizing: border-box;
        margin-top: 0px;
        border-radius: 10px;
        position: relative;
        img {
          width: 100px;
          height: 100px;
        }
        .file-title {
          position: absolute;
          bottom: -30px;
          left: 50%;
          height: 30px;
          text-align: center;
          font-size: 16px;
          line-height: 30px;
          width: 200px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          transform: translate(-50%, 0);
        }
        .delete-img {
          position: absolute;
          top: -15px;
          right: -15px;
          width: 30px;
          height: 30px;
          cursor: pointer;
        }
      }
    }
  }
}
.a-upload {
  width: 150px;
  padding: 4px 10px;
  height: 30px;
  line-height: 20px;
  position: relative;
  cursor: pointer;
  color: #888;
  background: rgb(241, 242, 243);
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
  display: inline-block;
  text-align: center;
  *display: inline;
  *zoom: 1;
}

.a-upload input {
  position: absolute;
  font-size: 100px;
  right: 0;
  top: 0;
  opacity: 0;
  filter: alpha(opacity=0);
  cursor: pointer;
}

.a-upload:hover {
  color: #444;
  background: #eee;
  border-color: #ccc;
  text-decoration: none;
}

//楼盘表的-----
.stepper1 {
  .error--text {
    color: rgb(85, 85, 85) !important;
  }
}
.stepperA {
  .v-carousel__item {
    height: auto !important;
    min-height: 80px;
    // max-height:calc(100% - 100px);
    max-height: calc(100vh - 100px);
    // max-height: 400x;
  }
}

.ps__rail-x {
  display: block;
  z-index: 99; /*大于fixed table 的z-index*/
}
.aaa {
  color: #3b8347;
  border: solid 1px #d1d4d6;
  text-align: center;
  background-color: #f56839;
  overflow-x: hidden;
}
.chaoChu {
  white-space: nowrap;
  overflow-x: scroll;
}
.chaoChu_col {
  display: inline-block;
  width: 100px;
  margin-right: 10px;
  margin-top: 12px;
}

.neibu_col {
  position: relative;
  top: 0;
  height: 100%;
  overflow-x: scroll;
  white-space: nowrap;
  padding: 0;
}
.classCard {
  /* background-color: #007ae1!important;
		  color: #000; */
  width: 100px;
  height: 30px;
}
.classCardWu {
  width: 100px;
  height: 26px;
  background-color: #eae9e8 !important;
  border: dashed 1px #abf1ca;
}
.classCardWu2 {
  width: 100px;
  height: 26px;
}
.spanZi {
  position: absolute;
  top: 10%;
  bottom: 0%;
  left: 0;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}
.spanZi_jg {
  position: absolute;
  bottom: 10%;
  left: 5%;
  right: 0%;
  z-index: 4;
  font-weight: bold;
  color: #313131;
}

.spanIcon {
  position: absolute;
  left: 0%;
  z-index: 5;
}
#bbb {
  padding: 0;
  //   margin-top: 15.9px;
  margin-left: 10px;
  /*  */
  height: 50px;
}
.checkBox {
  display: inline;
}
.paddingbox {
  padding-bottom: 100px !important;
}
</style>