<template>
  <!-- 水电气 -->
  <div class="modules-div">
    <v-form ref="form_gh2" lazy-validation>
      <div v-if="!notitle" class="bit-title">
        <bit-title :title="title"></bit-title>
      </div>
      <div class="modules-content">
        <v-card outlined>
          <span
            class="pt-2"
            style="margin-left: 16px; color: #aaa; display: inline-block"
          >
            线上过户时需填写,如不需要线上过户请勿填写
          </span>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="自来水用户号"
                  :disabled="!canEdit()"
                  @change="selectWaterData"
                  v-model="water.account"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="自来水用户坐落"
                  disabled
                  v-model="water.zl"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="自来水用户余额"
                  suffix="元"
                  disabled
                  v-model="water.ye"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <div
                  style="display: flex; align-items: center"
                  v-if="canEdit()"
                >
                  <v-checkbox
                    class="mx-2"
                    :disabled="+water.sfyx != 1"
                  ></v-checkbox>
                  <span style="font-size: 16px">
                    我已确认以上自来水用户号及信息无误,同意线上过户
                  </span>
                </div>
                <div v-else>
                  <div  v-if="versionType.indexOf('盐城')!=-1&&water.account!=''&&this.confirm.isJD=='是'" style="display: flex; align-items: center">
                    <!-- 和佟海洋确认过,需要买方可以查看过户合同,不同意则点击不同意按钮即可 -->
                    <span style="font-size: 16px;margin-left:4px">
                      线上过户前,请仔细查看<a href="javascript:;" @click.stop="seeWaterAgreement">《自来水用户过户协议》</a>
                    </span>
                  </div>
                </div>
              </v-col>
            </v-row>
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="供电用户号"
                  :disabled="!canEdit()"
                  @change="selectElectricityData"
                  v-model="electricity.account"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="供电用户坐落"
                  disabled
                  v-model="electricity.zl"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="供电用户余额"
                  suffix="元"
                  disabled
                  v-model="electricity.ye"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <div
                  style="display: flex; align-items: center"
                  v-if="canEdit()"
                >
                  <v-checkbox
                    class="mx-2"
                    :disabled="+electricity.sfyx != 1"
                  ></v-checkbox>
                  <span style="font-size: 16px">
                    我已确认以上供电用户号及信息无误,同意线上过户
                  </span>
                </div>
              </v-col>
            </v-row>
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="燃气用户号"
                  :disabled="!canEdit()"
                  @change="selectGasData"
                  v-model="gas.account"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="燃气用户坐落"
                  disabled
                  v-model="gas.zl"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="燃气用户余额"
                  suffix="元"
                  disabled
                  v-model="gas.ye"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <div
                  style="display: flex; align-items: center"
                  v-if="canEdit()"
                >
                  <v-checkbox
                    class="mx-2"
                    :disabled="+gas.sfyx != 1"
                  ></v-checkbox>
                  <span style="font-size: 16px">
                    我已确认以上燃气用户号及信息无误,同意线上过户
                  </span>
                </div>
              </v-col>
            </v-row>
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="有线电视用户号"
                  :disabled="!canEdit()"
                  @change="selectTvData"
                  v-model="tv.account"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="有线电视用户坐落"
                  disabled
                  v-model="tv.zl"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input
                  auto-grow
                  label="有线电视用户余额"
                  suffix="元"
                  disabled
                  v-model="tv.ye"
                ></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <div
                  style="display: flex; align-items: center"
                  v-if="canEdit()"
                >
                  <v-checkbox
                    class="mx-2"
                    :disabled="+tv.sfyx != 1"
                  ></v-checkbox>
                  <span style="font-size: 16px">
                    我已确认以上有线电视用户号及信息无误,同意线上过户
                  </span>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </v-form>
  </div>
</template>
<script>
import { formRules } from "@/common/validate-rules.js";
export default {
  name: "hd2",
  props: {
    config: {
      type: Object,
      default: () => {
        return {};
      },
    },
    data: {
      type: Object,
      default: () => {
        return {};
      },
    },
    confirm: {
      type: Object,
      default: () => {
        return {};
      },
    },
    title: {
      type: String,
      default: "",
    },
    ywbh: {
      type: [String, Number],
      default: "",
    },
    ywdy: {
      type: Object,
      default: () => {
        return {};
      },
    },
    notitle: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  components: {},
  data() {
    return {
      formRules,
      water: {
        ye: "",
        account: "",
        sfyx: "0",
        zl: "",
      },
      electricity: {
        ye: "",
        account: "",
        sfyx: "0",
        zl: "",
      },
      gas: {
        ye: "",
        account: "",
        sfyx: "0",
        zl: "",
      },
      tv: {
        ye: "",
        account: "",
        sfyx: "0",
        zl: "",
      },
      versionType: window.baseConfig.versionType,
			isMiddleman:this.$bit.isMiddlemanFn(this.data,this.ywdy.hddy),
			isStaff:this.$bit.isStaffFn(this.data,this.ywdy.hddy),
			isAgent:this.$bit.isAgentFn(this.data,this.ywdy.hddy)
    };
  },
  created() {
    this.data.ldgh.forEach((v, i) => {
      if (v.type === "water") {
        this.water.account = v.accountNo;
        this.water.ye = v.ye;
        //统一展示不动产坐落
        this.water.zl = this.data.yd_f.zhlist[0].hlist[0].zl;
      } else if (v.type === "electricity") {
        this.electricity.account = v.accountNo;
        this.electricity.ye = v.ye;
        this.electricity.zl = this.data.yd_f.zhlist[0].hlist[0].zl;
      } else if (v.type === "gas") {
        this.gas.account = v.accountNo;
        this.gas.ye = v.ye;
        this.gas.zl = this.data.yd_f.zhlist[0].hlist[0].zl;
      } else {
        this.tv.account = v.accountNo;
        this.tv.ye = v.ye;
        this.tv.zl = this.data.yd_f.zhlist[0].hlist[0].zl;
      }
    });
  },
  mounted() {},
  methods: {
    reset() {
      this.$refs.form_gh2.reset();
    },
    validate() {
      return this.$refs.form_gh2.validate();
    },
    seeWaterAgreement() {
      this.$bit.router.push("/pdf-view", {
        pdfUrl: encodeURIComponent(
          window.baseConfig.baseUrl +
            `/file/downloadpdf?id=2`
        ),
      });
    },
    selectWaterData() {
      if (!this.water.account) {
        this.water.sfyx = "0";
        return false;
      }
      this.$http
        .post(
          "/form/validate/water",
          {
            account: this.water.account,
          },
          { errorHandle: false }
        )
        .then((res) => {
          this.data.ldgh.forEach((v, i) => {
            if (v.type == "water") {
              this.data.ldgh.splice(i, 1);
            }
          });
          this.data.ldgh.push({
            type: "water",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
            sfyx: "1",
          });
          this.water.sfyx = "1";
          this.water.ye = res.fy.YSFZHYE;
          this.water.zl = res.h.ZL;
        })
        .catch((err) => {
          this.$confirm("账号错误.014MDX", [
            {
              text: "知道了",
            },
          ]);
        });
    },
    selectElectricityData() {
      if (!this.electricity.account) {
        this.electricity.sfyx = "0";
        return false;
      }
      this.$http
        .post(
          "/form/validate/electricity",
          {
            account: this.electricity.account,
          },
          { errorHandle: false }
        )
        .then((res) => {
          console.log(res);
          this.data.ldgh.forEach((v, i) => {
            if (v.type == "electricity") {
              this.data.ldgh.splice(i, 1);
            }
          });
          this.data.ldgh.push({
            type: "electricity",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
            sfyx: "1",
          });
          this.electricity.sfyx = "1";
          this.electricity.ye = res.fy.YSFZHYE;
          this.electricity.zl = res.h.ZL;
        })
        .catch((err) => {
          this.$confirm("账号错误.014MDX", [
            {
              text: "知道了",
            },
          ]);
        });
    },
    selectGasData() {
      if (!this.gas.account) {
        this.gas.sfyx = "0";
        return false;
      }
      this.$http
        .post(
          "/form/validate/gas",
          {
            account: this.gas.account,
          },
          { errorHandle: false }
        )
        .then((res) => {
          this.data.ldgh.forEach((v, i) => {
            if (v.type == "gas") {
              this.data.ldgh.splice(i, 1);
            }
          });
          this.data.ldgh.push({
            type: "gas",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
            sfyx: "1",
          });
          this.gas.sfyx = "1";
          this.gas.ye = res.fy.YSFZHYE;
          this.gas.zl = res.h.ZL;
        })
        .catch((err) => {
          this.$confirm("账号错误.014MDX", [
            {
              text: "知道了",
            },
          ]);
        });
    },
    selectTvData() {
      if (!this.tv.account) {
        this.tv.sfyx = "0";
        return false;
      }
      this.$http
        .post(
          "/form/validate/tv",
          {
            account: this.tv.account,
          },
          { errorHandle: false }
        )
        .then((res) => {
          this.data.ldgh.forEach((v, i) => {
            if (v.type == "tv") {
              this.data.ldgh.splice(i, 1);
            }
          });
          this.data.ldgh.push({
            type: "tv",
            grqch: res.fy.JKFQC,
            zjhm: res.fy.JKFZJHM,
            dwqch: res.fy.SKFQC,
            accountNo: res.fy.YSFZH,
            zl: res.h.ZL,
            ye: res.fy.YSFZHYE,
            sfyx: "1",
          });
          this.tv.sfyx = "1";
          this.tv.ye = res.fy.YSFZHYE;
          this.tv.zl = res.h.ZL;
        })
        .catch((err) => {
          this.$confirm("账号错误.014MDX", [
            {
              text: "知道了",
            },
          ]);
        });
    },
		canEdit() {
			if(this.ywdy.hddy.llywmc.indexOf('现房')!=-1&&this.data.hd.jfjfz&&this.data.hd.jfjfz=='是'){
				if(this.ywdy.hddy.hdwzh=='首活动'&&this.data.hd.hdwzh=='首活动'&&this.$bit.isFQRFn(this.data,this.ywdy.hddy)=='是'){
					return true;
				}else{
					return false;
				}
			}else  if (this.ywdy.hddy.llywmc.indexOf('期房') != -1 && this.ywdy.hddy.sjywmc.indexOf('注销') != -1) {
				return false;
			}else if (this.data.hd.wqzt == '已备案' || this.data.hd.wqzt == '已网签') {
				return false;
			} else {
				if (this.isMiddleman == '是') {
					if (this.confirm.jd_hasty == '是' || this.confirm.yd_hasty == '是') {
						return false;
					} else {
						return true;
					}
				} else if (this.isStaff == '是') {
					if (this.ywdy.hddy.hdwzh == '首活动' && this.data.hd.hdwzh == '首活动' && this.$bit.isFQRFn(this.data, this.ywdy.hddy) == '是') {
						return true;
					} else {
						return false;
					}
				} else {
					return this.$bit.canEditYDFn(this.data, this.confirm);
				}
			}
		}
  }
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
