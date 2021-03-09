<template>
  <div>
    <div class="modules-div" v-show="!podialog">
      <template>
        <div class="modules-content">
          <v-card outlined>
            <span
              class="headline"
              style="
                color: orange;
                display: block;
                padding: 12px 12px 0px 12px;
                font-size: 18px !important;
                text-indent: 18px;
                line-height: 26px;
              "
              >根据税务部门要求，需如实填写您的配偶及未满18周岁子女信息，否则将承担相应法律责任</span
            >
            <v-card-actions
              style="
                padding-top: 0px !important;
                padding-bottom: 0px !important;
              "
              v-if="showpo"
            >
              <v-spacer></v-spacer>
              <v-btn
                class="ma-2 white--text"
                color="primary"
                @click="visitPo"
                :disabled="!isadd"
                v-if="!gyqk"
              >
                <v-icon dark> mdi-plus </v-icon>
                邀请配偶
              </v-btn>
              <v-btn
                class="ma-2 white--text"
                color="primary"
                @click="addPo"
                :disabled="!isadd"
                v-if="gyqk"
              >
                <v-icon dark> mdi-plus </v-icon>
                添加配偶
              </v-btn>
            </v-card-actions>
            <v-card-actions
              style="
                padding-top: 0px !important;
                padding-bottom: 0px !important;
              "
            >
              <v-spacer></v-spacer>
              <v-btn
                class="ma-2 white--text"
                color="primary"
                @click="openDialog"
                :disabled="!isadd"
              >
                <v-icon dark> mdi-plus </v-icon>
                添加未成年子女
              </v-btn>
            </v-card-actions>
            <template v-if="!showpo">
              <v-chip class="ma-2" color="primary" dark label>
                <v-icon left> mdi-account-circle-outline </v-icon>
                配偶
              </v-chip>
              <v-container fluid>
                <v-row class="pa-0 ma-0">
                  <!-- 成员 -->
                  <template>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        disabled
                        auto-grow
                        label="姓名"
                        v-model="spouse.grqch"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        disabled
                        auto-grow
                        label="证件名称"
                        v-model="spouse.zjlb"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        disabled
                        auto-grow
                        label="证件号码"
                        v-model="spouse.zjhm"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        disabled
                        auto-grow
                        label="电话号码"
                        v-model="spouse.lxdh"
                      ></bit-input>
                    </v-col>
                  </template>
                </v-row>
              </v-container>
            </template>
            <template v-if="homelist.length > 0">
              <v-chip class="ma-2" color="primary" dark label>
                <v-icon left> mdi-human-child </v-icon>
                未成年子女
              </v-chip>
              <v-container v-for="(item, i) in homelist" :key="i" fluid>
                <v-row class="pa-0 ma-0">
                  <!-- 成员 -->
                  <template>
                    <v-col
                      class="pa-0 px-2"
                      cols="12"
                      style="display: flex; justify-content: flex-end"
                    >
                      <v-btn
                        class="mx-2"
                        dark
                        color="cyan"
                        @click="editCont(item.grxh)"
                        v-if="editGrxh != item.grxh"
                        style="display: block"
                      >
                        修改
                      </v-btn>
                      <v-btn
                        class="mx-2"
                        dark
                        color="green"
                        @click="
                          saveCont(item.grxh, item.grqch, item.zjhm, item.lxdh)
                        "
                        v-if="editGrxh == item.grxh"
                        style="display: block"
                      >
                        保存
                      </v-btn>
                      <v-btn
                        class="mx-2"
                        dark
                        color="error"
                        @click="deleteCont(item.grxh)"
                        style="display: block"
                      >
                        删除
                      </v-btn>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        :disabled="editGrxh != item.grxh"
                        auto-grow
                        label="姓名"
                        v-model="item.grqch"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        :disabled="editGrxh != item.grxh"
                        auto-grow
                        label="证件名称"
                        v-model="item.zjlb"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        :disabled="editGrxh != item.grxh"
                        auto-grow
                        label="证件号码"
                        v-model="item.zjhm"
                      ></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                      <bit-input
                        :disabled="editGrxh != item.grxh"
                        auto-grow
                        label="电话号码"
                        v-model="item.lxdh"
                      ></bit-input>
                    </v-col>
                  </template>
                </v-row>
              </v-container>
            </template>
          </v-card>
        </div>
      </template>
      <v-dialog v-model="dialog" max-width="90%" min-height="65%" persistent>
        <v-card>
          <v-card-title></v-card-title>
          <v-container>
            <v-row>
              <wcndata ref="children" :dialog="dialog"></wcndata>
            </v-row>
          </v-container>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              color="red darken-1"
              text
              style="font-size: 20px"
              @click="cancel"
            >
              取消
            </v-btn>
            <v-btn
              color="green darken-1"
              text
              style="font-size: 20px"
              @click="submit"
            >
              确认
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <v-dialog v-model="dialogpo" max-width="90%" min-height="65%" persistent>
        <v-card>
          <v-card-title></v-card-title>
          <v-container>
            <v-row>
              <podata ref="po" :dialog="dialogpo"></podata>
            </v-row>
          </v-container>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              color="red darken-1"
              text
              style="font-size: 20px"
              @click="pocancel"
            >
              取消
            </v-btn>
            <v-btn
              color="green darken-1"
              text
              style="font-size: 20px"
              @click="posubmit"
            >
              确认
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
      <div @touchmove.prevent class="bit-mask">
        <v-overlay
          :value="active"
          class="bit-loading"
          style="z-index: 9999"
          fixed
          ><v-progress-circular indeterminate size="50"></v-progress-circular
        ></v-overlay>
      </div>
    </div>
    <v-container
      v-show="podialog"
      class="pa-5 pa-md-6 pa-lg-10"
      style="display: flex; justify-content: center; align-items: center"
    >
      <v-card
        max-width="375"
        elevation="12"
        style="position: relative; width: 100%"
      >
        <v-row
          class="ma-0 px-5"
          justify="center"
          style="padding-top: 20px; flex-direction: column; align-items: center"
        >
          <template>
            <div class="t">
              <div class="l">
                <span style="white-space: normal; word-break: break-all"
                  >请配偶用APP扫描此二维码,加入家庭</span
                >
              </div>
            </div>
          </template>
        </v-row>
        <v-row class="ma-4" justify="center">
          <div id="qrCode" ref="qrCodeDiv"></div>
        </v-row>
        <div
          class="mt-2"
          style="
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            width: 100%;
            margin-bottom: 10px;
          "
        >
          <v-btn
            color="indigo"
            class="ma-2 white--text"
            outlined
            v-if="deviceType == 'Mobile'"
            @click="shareFn"
          >
            <v-icon right dark>mdi-share-variant</v-icon>
            分享给微信好友
          </v-btn>
          <v-btn class="px-3" large dark color="#FF9652" @click="close"
            >关闭</v-btn
          >
        </div>
      </v-card>
    </v-container>
  </div>
</template>
<script>
import wcndata from "../addmyhome/wcndata.vue";
import podata from "../addmyhome/podata.vue";
import QRCode from "qrcodejs2";
export default {
  name: "qrCode",
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      homelist: [],
      dialog: false,
      isadd: true,
      showpo: false,
      versionType: window.baseConfig.versionType,
      active: true,
      spouse: {},
      podialog: false,
      deviceType: "",
      shareUrl: "",
      //未成年子女更改
      editGrxh: null,
      //共有情况-单独所有可以手动录入配偶信息
      gyqk: false,
      dialogpo: false,
    };
  },
  props: {
    addmember: {
      type: Boolean,
      default: true,
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    hddy:{
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  components: {
    wcndata,podata
  },
  async created() {
    this.deviceType = this.$bit.deviceType;
    if(JSON.stringify(this.hddy)!='{}'){
      if(this.hddy.llywmc.indexOf('期房')!=-1&&this.hddy.sjywmc.indexOf('注销')!=-1){
        this.isadd=false
      }else{
        this.isadd=this.addmember
      }
    }else{
      this.isadd=this.addmember
    }
    await this.$http
      .post("/family/getSpouseAndChildren", {
        zjhm: this.grInfo.zjhm,
        grqch: this.grInfo.grqch,
      })
      .then(async (res) => {
        this.active = false;
        if (res.spouse) {
          this.showpo = false;
          this.spouse = res.spouse;
        } else {
          this.showpo = true;
        }
        if (res.children) {
          this.homelist = res.children;
        }
      });
  },
  watch: {
    addmember(nval) {
      this.isadd = nval;
    },
    "data.jd_ql": {
      deep: true,
      handler(nVal, oVal) {
        if (nVal.syq.length > 0) {
          console.log(nVal);
          if (
            nVal.syq.length == 1 &&
            nVal.syq[0].gyqk == "单独所有" &&
            this.showpo
          ) {
            this.gyqk = true;
          } else {
            this.gyqk = false;
          }
        }
      },
    },
  },
  mounted: function () {
    this.$nextTick(function () {
      this.bindQRCode();
    });
  },
  methods: {
    editCont(grxh) {
      this.editGrxh = grxh;
    },
    async deleteCont(grxh) {
      await this.$http
        .post("/family/deleteUnderAgeChild", {
          grxh: grxh,
        })
        .then((res) => {
          this.getFamily();
        });
    },
    async saveCont(grxh, grqch, zjhm, lxdh) {
      await this.$http
        .post("/family/updateUnderAgeChild", {
          grqch: grqch,
          zjhm: zjhm,
          lxdh: lxdh,
          grxh: grxh,
        })
        .then((res) => {
          this.editGrxh = null;
          this.getFamily();
        });
    },
    bindQRCode: function () {
      //承载页
      let shareContent = `bitscan/user/joinunit?dwid=${this.grInfo.dwinfo.dwid}&dwqch=${this.grInfo.dwinfo.dwqch}`;
      let sharePageURL = window.baseConfig.versionUrl.replace(
        "/apk/version.json",
        "/html/index.html"
      );
      let codeContent = encodeURIComponent(
        `${sharePageURL}?scheme_param=${encodeURIComponent(shareContent)}`
      );
      //字符串
      let codeUrl =
        window.baseConfig.baseUrl +
        `/common/QRCode?content=${encodeURIComponent(this.shareContent)}`;
      if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
        this.shareUrl = codeUrl;
      } else {
        this.shareUrl =
          window.baseConfig.baseUrl + `/common/QRCode?content=${codeContent}`;
      }
      new QRCode(this.$refs.qrCodeDiv, {
        text: encodeURIComponent(shareContent),
        width: 200,
        height: 200,
        colorDark: "#333333", //二维码颜色
        colorLight: "#ffffff", //二维码背景色
        correctLevel: QRCode.CorrectLevel.L, //容错率，L/M/H
      });
    },
    openDialog() {
      this.dialog = true;
    },
    cancel() {
      this.dialog = false;
    },
    pocancel(){
      this.dialogpo=false
    },
    visitPo() {
      this.podialog = true;
    },
    //添加配偶-单独所有
    addPo() {
      this.dialogpo = true;
    },
    async getFamily() {
      await this.$http
        .post("/family/getSpouseAndChildren", {
          zjhm: this.grInfo.zjhm,
          grqch: this.grInfo.grqch,
        })
        .then(async (res) => {
          if (res.spouse) {
            this.showpo = false;
            this.spouse = res.spouse;
          } else {
            this.showpo = true;
          }
          if (res.children) {
            this.homelist = res.children;
          } else {
            this.homelist = [];
          }
        });
    },
    async submit() {
        if (this.$refs.children.saveData()) {
          await this.$http
            .post("/family/saveUnderAgeChildren", {
              children: this.$refs.children.children,
            })
            .then((res) => {
              this.dialog = false;
              this.getFamily();
            });
        }
    },
    async posubmit(){
        if (this.$refs.po.saveData()) {
          await this.$http
            .post("/family/saveFamilyMember", {
              gr: this.$refs.po.po,
            })
            .then((res) => {
              this.dialogpo = false;
              this.getFamily();
            });
        }
    },
    async close() {
      await this.$http
        .post("/family/getSpouseAndChildren", {
          zjhm: this.grInfo.zjhm,
          grqch: this.grInfo.grqch,
        })
        .then(async (res) => {
          this.podialog = false;
          if (res.spouse) {
            this.showpo = false;
            this.spouse = res.spouse;
          } else {
            this.showpo = true;
          }
          if (res.children) {
            this.homelist = res.children;
          }
        });
    },
    shareFn() {
      window.bitPlugins.bitShare({ imageUrl: this.shareUrl });
    },
  },
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
  position: relative;
}
.bit-mask {
  position: relative;
}
.t {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  line-height: 22px;
  .l {
    white-space: nowrap;
    letter-spacing: 5px;
  }
  .r {
    word-break: break-all;
    margin-bottom: 8px;
    letter-spacing: 0.5px;
  }
}
</style>




