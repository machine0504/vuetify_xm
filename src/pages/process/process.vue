<template>
  <div class="page-process px-3 py-4" v-if="!isLoad">
    <!-- 业务基本信息 -->
    <template>
      <div class="bit-title">
        <bit-title title="业务基本信息">
          <template slot="btn">
            <v-btn depressed text color="primary" @click="refreshFn">
              <v-icon size="18">mdi-refresh</v-icon>
              <span style="line-height: 20px">刷新</span>
            </v-btn>
          </template>
        </bit-title>
      </div>
      <div class="process-content">
        <div class="process-div mb-3">
          <v-card>
            <v-card-text class="py-2 px-0 pb-0" elevation="5">
              <v-row class="pa-0 ma-0">
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    disabled
                    auto-grow
                    label="业务名称"
                    :value="ywmc"
                  ></bit-input>
                </v-col>
                <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"
                  ><bit-input
                    disabled
                    auto-grow
                    label="业务编号"
                    :value="ywbh"
                  ></bit-input
                ></v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </div>
      </div>
    </template>
    <!-- 业务流程进度 -->
    <template>
      <div class="bit-title">
        <bit-title :title="'业务流程进度' + '(共用时:' + zongYongShi + ')'">
        </bit-title>
      </div>
      <div class="process-content">
        <div class="process-div my-3">
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
            <v-col
              class="pa-0 px-0"
              cols="12"
              sm="12"
              md="10"
              lg="10"
              v-if="processData.length > 0"
            >
              <v-stepper vertical class="bit-stepper">
                <div v-for="(lc, index) in processData" :key="index">
                  <template v-if="lc.zt + '' == '1'">
                    <!-- 已完成的业务 -->
                    <v-stepper-step complete step="">
                      <span class="bz"
                        >{{ index + 1 }}.{{ lc.hdmc
                        }}<span v-if="lc.yongShi"
                          >(用时{{ lc.yongShi }})</span
                        ></span
                      >
                    </v-stepper-step>
                    <v-stepper-content step="" class="py-0">
                      <div
                        v-for="(ht, htIndex) in processHtData"
                        :key="htIndex"
                      >
                        <div
                          v-if="
                            lc.hdmc == ht.jd &&
                            (lc.zt == '1' || lc.hdmc == '申请')
                          "
                        >
                          <v-btn
                            v-for="(htBt, htBtIndex) in ht.wj"
                            :key="htBtIndex"
                            style="margin: 5px"
                            dark
                            small
                            color="indigo"
                            @click="goPdfViewFn(htBt.lj)"
                          >
                            <span>{{ htBt.mc }}</span>
                          </v-btn>
                        </div>
                      </div>
                      <v-btn
                        style="margin: 5px"
                        dark
                        color="indigo"
                        :disabled="lc.zt != '1'"
                        v-if="lc.hdmc == '出证' && ifTL"
                        small
                        @click="bdcqzBt()"
                        >不动产权证</v-btn
                      >
                      <div class="sj">开始时间: {{ lc.cjsj }}</div>
                      <div class="sj">完成时间: {{ lc.wcsj }}</div>
                      <!-- 审批意见 -->
                      <!-- <div v-for="(itemSp,indexSp) in spyjData" :key="indexSp">
												<div class="sj" v-if="(lc.hdmc == '审批') && lc.yjnr">
													<span >{{itemSp}}</span>
												</div>
											</div> -->
                    </v-stepper-content>
                  </template>
                  <template v-if="lc.zt + '' == '0'">
                    <!-- 进行中的业务 -->
                    <v-stepper-step complete complete-icon="" step="">
                      <span class="bz"
                        >{{ index + 1 }}.{{ lc.hdmc
                        }}<span v-if="lc.yongShi"
                          >(用时{{ lc.yongShi }})</span
                        ></span
                      >
                      <!-- <span @click="goPayPay()" style="color:#1976dc;">请去完成交款</span> -->
                      <v-btn
                        :disabled="lc.zt != '0'"
                        v-if="lc.hdmc == '交款'"
                        small
                        outlined
                        color="primary"
                        @click="goToPay()"
                        >去支付</v-btn
                      >
                    </v-stepper-step>
                    <v-stepper-content step="" class="py-0">
                      <div
                        v-for="(ht, htIndex) in processHtData"
                        :key="htIndex"
                      >
                        <div
                          v-if="
                            lc.hdmc == ht.jd &&
                            (lc.zt == '1' || lc.hdmc == '申请')
                          "
                        >
                          <v-btn
                            v-for="(htBt, htBtIndex) in ht.wj"
                            :key="htBtIndex"
                            style="margin: 5px"
                            dark
                            small
                            color="indigo"
                            @click="goPdfViewFn(htBt.lj)"
                          >
                            <span>{{ htBt.mc }}</span>
                          </v-btn>
                        </div>
                      </div>
                      <div class="sj">开始时间: {{ lc.cjsj }}</div>
                      <div class="sj" v-if="!lc.tips">业务进行中</div>
                      <bit-tip
                        v-if="lc.tips"
                        :tip="'温馨提示: ' + lc.tips"
                      ></bit-tip>
                    </v-stepper-content>
                  </template>
                  <!-- 未进行的业务 -->
                  <template v-if="lc.zt + '' == 'null'">
                    <v-stepper-step step="">
                      <span class="bz"
                        >{{ index + 1 }}.{{ lc.hdmc
                        }}<span v-if="lc.yongShi"
                          >(用时{{ lc.yongShi }})</span
                        ></span
                      >
                    </v-stepper-step>
                    <v-stepper-content step="" class="py-0">
                      <div class="zw"></div>
                    </v-stepper-content>
                  </template>
                  <v-divider
                    v-if="index < processData.length - 1"
                    style="display: none !important"
                  ></v-divider>
                </div>
              </v-stepper>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="0" md="1" lg="1"></v-col>
          </v-row>
        </div>
      </div>
    </template>

    <v-dialog
      v-model="dialog"
      fullscreen
      hide-overlay
      transition="fab-transition"
    >
      <v-card>
        <v-toolbar dark color="primary">
          <v-btn icon dark @click="closeDialog">
            <v-icon large>mdi-close</v-icon>
          </v-btn>
          <v-spacer></v-spacer>
        </v-toolbar>
        <v-list three-line subheader>
          <v-row justify="start" class="wrap">
            <iframe
              class="pdf-iframe"
              :src="allUrlBazm"
              id="pdfIframe"
              ref="pdfIframe"
            ></iframe>
          </v-row>
        </v-list>
        <v-divider></v-divider>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
import Vue from "vue";
export default {
  components: {},
  data() {
    return {
      zongYongShi: 0,
      jysp: "",
      swsp: "",
      djsp: "",
      allUrlBazm: null,
      dialog: false,
      isLoad: true,
      paramData: null,
      ywbh: "",
      ywmc: "",
      spyjData: [],
      ifTL: false,
      processData: [
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: "申请",
          tips: "", //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: "", //业务序号
          zt: null, //状态
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: "受理",
          tips: "", //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: "", //业务序号
          zt: null, //状态
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: "交款",
          tips: "", //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: "", //业务序号
          zt: null, //状态
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: "审批",
          tips: "", //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: "", //业务序号
          zt: null, //状态
        },
        {
          cjrmc: null, //名称
          cjsj: null, //开始时间
          hdmc: "出证",
          tips: "", //备注
          tjfx: null,
          wcrmc: null, //名称
          wcsj: null, //结束时间
          yjnr: null, //同意
          ywxh: "", //业务序号
          zt: null, //状态
        },
      ],
      processHtData: [],
      indexBz: 0,
    };
  },
  async mounted() {
    await this.$loading.show();
    if (window.baseConfig.versionType.indexOf("铜陵") != -1) {
      this.ifTL = true;
    }
    if (this.$route.query) {
      this.paramData = this.$route.query;
      await this.getProcessFn();
      await this.getProcessHt();
    }
    await this.$loading.hide();
  },
  created() {},
  methods: {
    async bdcqzBt() {
      
    },
    directionGet(index) {
      if (index == this.processData.length - 1) {
        //最后一个
        return "top";
      } else {
        return "bottom";
      }
    },
    btPositionGet(index) {
      if (index == "0") {
        //第一个
        return "btPositionOne";
      } else {
        return "btPositionNoOne";
      }
    },
    closeDialog() {
      this.dialog = false;
    },
    wqHeTong(id) {
      //http://111.38.12.221/ii-ui/export/file/download?id=1005&ywbh=2020063000024
      let viewerUrlBazm =
        window.location.href.replace(window.location.hash, "") +
        "/pdfjs/web/viewer.html";
      let pdfUrlBazm =
        window.baseConfig.baseUrl +
        `/export/file/download?id=${id}&ywbh=${this.paramData.ywbh}`;
      console.log("pdfUrlBazm", pdfUrlBazm);
      this.allUrlBazm =
        viewerUrlBazm + "?file=" + window.encodeURIComponent(pdfUrlBazm);
      this.dialog = true;
    },
    //去支付
    goPayPay() {
      // this.$router.push({
      // 	path: "/goPay",
      // 	query: {
      // 		ywbh:this.paramData.ywbh,
      // 		ywxh:this.paramData.ywxh
      // 	}
      // });
    },
    goToPay() {
      //人脸识别----
      // let grInfo = JSON.parse(this.$bit.storage.getItem('_userinfo'));
      // window.bitPlugins.bitKyc({
      // grqch: grInfo.grqch,//姓名
      // zjhm: grInfo.zjhm//身份证号
      // }).then(res=>{
      // if(res.msg == "活体核验成功"){
      // 	if(window.baseConfig.version == "test"){
      // 		this.$router.push({
      // 		path: "/goPay",
      // 		query: {
      // 			ywbh:this.paramData.ywbh,
      // 			ywxh:this.paramData.ywxh
      // 		}
      // 		});
      // 	}else{
      // 		this.$bit.router.push('/pay',{ywbh:this.paramData.ywbh})
      // 	}
      // }else{
      // 	this.$message.error(res.msg);
      // }
      // }).catch(err=>{
      // this.$message.error(res);

      // })
      // if(window.baseConfig.version == "test"){
      //     this.$router.push({
      //     path: "/goPay",
      //     query: {
      // 		ywbh:this.paramData.ywbh,
      // 		ywxh:this.paramData.ywxh
      //     }
      //     });
      // }else{
      //     this.$router.push({
      //     path: "/pay",
      //     query: {
      // 		ywbh:this.paramData.ywbh,
      // 		ywxh:this.paramData.ywxh
      //     }
      //     });
      // }

      if (window.baseConfig.versionType.indexOf("连云港") != -1) {
        //连云港
        this.$router.push({
          path: "/goPay_lyg",
          query: {
            ywbh: this.paramData.ywbh,
            ywxh: this.paramData.ywxh,
          },
        });
      } else {
        this.$router.push({
          path: "/goPay",
          query: {
            ywbh: this.paramData.ywbh,
            ywxh: this.paramData.ywxh,
          },
        });
      }
    },
    //获取流程合同信息
    async getProcessHt() {
      await this.$http
        .post("/v1/business/queryPdfForWorkflow", { ywbh: this.paramData.ywbh })
        .then((res) => {
          console.log("流程合同信息=====");
          console.log(res);
          this.processHtData = res;
          for (let i = 0; this.processHtData.length > i; i++) {
            // this.processHtData[i].fab = false;
            Vue.set(this.processHtData[i], "fab", false);
          }
        });
    },
    //获取流程
    async getProcessFn() {
      await this.$api
        .getProcess({ ywbh: this.paramData.ywbh })
        .then(async (res) => {
          console.log("res");
          console.log(res);
          for (let i = 0; res.ywlc.length > i; i++) {
            if (res.ywlc[i].hdmc == "申请") {
              this.processData[0] = JSON.parse(JSON.stringify(res.ywlc[i]));
            }
            if (res.ywlc[i].hdmc == "交款") {
              this.processData[2] = JSON.parse(JSON.stringify(res.ywlc[i]));
            }
            if (res.ywlc[i].hdmc == "出证") {
              this.processData[4] = JSON.parse(JSON.stringify(res.ywlc[i]));
            }
            if (res.ywlc[i].hdmc == "受理") {
              //交易受理
              this.processData[1] = JSON.parse(JSON.stringify(res.ywlc[i]));
            }
            if (res.ywlc[i].hdmc == "审批") {
              //登记审批
              this.processData[3] = JSON.parse(JSON.stringify(res.ywlc[i]));
            }
          }
          this.zongYongShi = 0;
          for (let i = 0; this.processData.length > i; i++) {
            if (this.processData[i].wcsj) {
              let dateA = this.processData[i].cjsj.slice();
              dateA = dateA.replace(/-/g, "/");
              let dateB = this.processData[i].wcsj.slice();
              dateB = dateB.replace(/-/g, "/");
              dateA = new Date(dateA);
              dateB = new Date(dateB);
              // this.processData[i].yongShi = (new Date(this.processData[i].wcsj) - new Date(this.processData[i].cjsj))/1000;
              console.log("dateA");
              console.log(dateA);
              console.log("dateB");
              console.log(dateB);
              this.processData[i].yongShi = (dateB - dateA) / 1000;
              this.zongYongShi = this.zongYongShi + this.processData[i].yongShi;

              // this.processData[i].yongShi = (this.processData[i].yongShi/60).toFixed(2) + "分钟";
              if (this.processData[i].yongShi > 60) {
                this.processData[i].yongShi =
                  parseInt(this.processData[i].yongShi / 60) +
                  "分钟" +
                  (this.processData[i].yongShi % 60) +
                  "秒";
              } else {
                this.processData[i].yongShi =
                  this.processData[i].yongShi + "秒";
              }
            } else {
              this.processData[i].yongShi = null;
            }
          }
          // this.zongYongShi = (this.zongYongShi/60).toFixed(2) + "分钟";
          if (this.zongYongShi > 60) {
            this.zongYongShi =
              parseInt(this.zongYongShi / 60) +
              "分钟" +
              (this.zongYongShi % 60) +
              "秒";
          } else {
            this.zongYongShi = this.zongYongShi + "秒";
          }
          this.spyjData = [];
          if (this.processData[3].zt) {
            if (this.processData[3].zt == 1 && this.processData[3].yjnr) {
              let spyjStr = this.processData[3].yjnr.slice();
              spyjStr = spyjStr.split("/");
              for (let i = 0; spyjStr.length > i; i++) {
                if (spyjStr[i]) {
                  this.spyjData.push(spyjStr[i]);
                }
              }
            }
          }
          console.log("processData");
          console.log(this.processData);

          this.ywbh = res.jbxx.ywbh;
          this.ywmc = res.jbxx.llywmc;
          this.isLoad = false;
          await this.$loading.hide();
        });
    },
    //刷新
    async refreshFn() {
      await this.$loading.show();
      await this.getProcessFn();
    },
    //查看合同
    goPdfViewFn(url) {
      this.$bit.router.push("/pdf-view", {
        pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + url),
      });
    },
    wqHeTong1() {
      // let viewerUrlBazm = window.location.href.replace(window.location.hash, '') + '/pdfjs/web/viewer.html'
      // let pdfUrlBazm = window.baseConfig.baseUrl + `/export/file/download?id=1023&qlzl=ygdj&ywbh=${this.paramData.ywbh}`
      // console.log("pdfUrlBazm",pdfUrlBazm)
      // this.allUrlBazm = viewerUrlBazm + '?file=' + window.encodeURIComponent(pdfUrlBazm);
      // this.dialog = true;

      let mbid = 1023;
      this.$bit.router.push("/pdf-view", {
        pdfUrl: encodeURIComponent(
          window.baseConfig.baseUrl +
            `/export/file/download?id=${mbid}&qlzl=ygdj&ywbh=${this.paramData.ywbh}`
        ),
      });
    },
    wqHeTong2() {
      let mbid = 1023;
      this.$bit.router.push("/pdf-view", {
        pdfUrl: encodeURIComponent(
          window.baseConfig.baseUrl +
            `/export/file/download?id=${mbid}&qlzl=dyyg&ywbh=${this.paramData.ywbh}`
        ),
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.bz {
  font-size: 17px;
  font-weight: 600;
  line-height: 24px;
}
.sj {
  font-size: 15px;
  opacity: 0.85;
  margin-bottom: 6px;
  padding: 0 3px;
}
.zw {
  min-height: 30px;
}
.pdf-iframe {
  width: 100%;
  height: calc(100vh - 60px);
  padding: 0;
  margin: 0;
  background-color: black;
}
.btPosition {
  display: block;
  position: absolute;
  right: 0;
  max-width: 65%;
}
.btPosition2 {
  position: absolute;
  right: 0;
  // z-index: 11!important;
}
.btPositionOne {
  position: absolute;
  right: 0;
  z-index: 11;
}
.btPositionNoOne {
  position: absolute;
  right: 0;
  z-index: 2;
}
.speed_dial {
  margin-top: 28px;
  margin-right: 22px;
  // z-index: 55!important;
}
</style>
