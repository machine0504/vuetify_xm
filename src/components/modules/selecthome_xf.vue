<template>
  <div>
    <!-- 适用于卖方 -->
    <v-dialog
      v-model="dialog"
      max-width="90%"
      min-height="65%"
      persistent
      v-if="isautofill !== 'jd_syq'"
    >
      <v-card>
        <v-card-title>
          <span class="headline" style="color: orange">请根据实际情况选择</span>
        </v-card-title>
        <v-container>
          <v-row v-if="isYdQlr">
            <span style="margin-left: 16px">是否与其它产权人为配偶关系</span>
            <v-col cols="12" sm="6" md="4">
              <v-radio-group v-model="radioPo" dense @change="selectType">
                <v-radio label="是"></v-radio>
                <v-radio label="否"></v-radio>
              </v-radio-group>
            </v-col>
          </v-row>
          <hr />
          <v-row v-if="isYdQlrpo || !isYdQlr">
            <span style="margin-left: 16px">请选择需要加入的配偶家庭</span>
            <v-col cols="12" sm="6" md="4">
              <v-radio-group v-model="radioHome" dense>
                <v-radio
                  v-for="(item, i) in homelist"
                  :key="i"
                  :label="item.grqch"
                  @change="joinHome(item)"
                ></v-radio>
              </v-radio-group>
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="green darken-1"
            text
            @click="submit"
            style="font-size: 20px"
          >
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- 适用于买方 -->
    <v-dialog
      v-model="jddialog"
      max-width="90%"
      min-height="65%"
      persistent
      v-if="isautofill === 'jd_syq'"
    >
      <v-card>
        <v-card-title>
          <span class="headline" style="color: orange">请根据实际情况选择</span>
        </v-card-title>
        <v-container>
          <v-row>
            <span style="margin-left: 16px">是否为其余共有人配偶</span>
            <v-col cols="12" sm="6" md="4">
              <v-radio-group v-model="jdradioPo" dense @change="jdselectType">
                <v-radio label="是"></v-radio>
                <v-radio label="否"></v-radio>
              </v-radio-group>
            </v-col>
          </v-row>
          <hr />
          <v-row v-if="isJdQlrpo">
            <span style="margin-left: 16px">请选择需要加入的配偶家庭</span>
            <v-col cols="12" sm="6" md="4">
              <v-radio-group v-model="radioHome" dense>
                <v-radio
                  v-for="(item, i) in jdhomelist"
                  :key="i"
                  :label="item.grqch"
                  @change="joinHome(item)"
                ></v-radio>
              </v-radio-group>
            </v-col>
          </v-row>
        </v-container>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            color="green darken-1"
            text
            @click="jdsubmit"
            style="font-size: 20px"
          >
            确认
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script>
export default {
  data() {
    return {
      isautofill: "",
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      dwxh: null,
      radioHome: null,
      joinState: false,
      //是否已经加入家庭了
      IsJoinHome: false,
      //卖方
      dialog: false,
      yd_data: [],
      isYdQlr: false,
      isYdQlrpo: false,
      radioPo: null,
      homelist: [],
      //买方
      jddialog: false,
      jdradioPo: null,
      jd_data: [],
      jdhomelist: [],
      isJdQlrpo: false,
    };
  },
  props: {
    dataYd: {
      type: Array,
      default: () => {
        return [];
      },
    },
    dataJd: {
      type: Array,
      default: () => {
        return [];
      },
    },
    autofill: {
      type: String,
      default: "",
    },
  },
  watch: {
    dataYd(nval, oval) {
      this.yd_data = nval;
    },
    dataJd(nval, oval) {
      this.jd_data = nval;
    },
    autofill(nval, oval) {
      this.isautofill = nval;
    },
  },
  created() {
    this.yd_data = this.dataYd;
    this.jd_data = this.dataJd;
    this.isautofill = this.autofill;
    if (this.isautofill === "yd_syq") {
      this.dialog = true;
      if (
        this.grInfo.dwinfo &&
        this.grInfo.dwinfo.dwlb.indexOf("有房家庭") == -1
      ) {
        this.yd_data.forEach((val) => {
          if (val.grqch == this.grInfo.dwinfo.dwqch) {
            this.isYdQlr = true;
          }
        });
      } else {
        this.yd_data.forEach((val) => {
          if (val.grqch == this.grInfo.grqch && val.zjhm == this.grInfo.zjhm) {
            this.isYdQlr = true;
          }
        });
      }

      this.yd_data.forEach((v) => {
        if (v.qllb === "所有权") {
          this.homelist.push(v);
        }
      });
    } else if (this.isautofill === "jd_syq") {
      //买方
      //第一个扫进来
      this.jd_data.forEach((v) => {
        if (v.qllb === "所有权") {
          this.jdhomelist.push(v);
        }
      });
      if (this.jdhomelist.length === 1) {
        this.jddialog = false;
      } else {
        this.jddialog = true;
      }
    }
  },
  methods: {
    async submit() {
      if (this.isYdQlrpo || !this.isYdQlr) {
        if (this.joinState) {
          //已经加入家庭了,不报提示
          if (this.IsJoinHome) {
            this.dialog = false;
          } else {
            this.dialog = false;
            this.$http
              .post("/v1/user/account/bindOrg", {
                dwxh: this.dwxh,
                grxh: this.grInfo.grxh,
              })
              .then((res) => {
                this.$confirm("加入成功!", [
                  {
                    text: "知道了",
                    onPress: () => {
                      this.$emit("updatePage", 0);
                    },
                  },
                ]);
              });
          }
        } else {
          this.$confirm("请先选择配偶家庭!", [
            {
              text: "知道了",
            },
          ]);
        }
      } else {
        this.dialog = false;
      }
    },
    selectType() {
      this.homelist = [];
      if (this.radioPo === 0) {
        this.isYdQlrpo = true;
        this.yd_data.forEach((v) => {
          if (v.qllb === "所有权" && v.zjhm !== this.grInfo.zjhm) {
            this.homelist.push(v);
          }
        });
      } else {
        this.isYdQlrpo = false;
        this.yd_data.forEach((v) => {
          if (v.qllb === "所有权") {
            this.homelist.push(v);
          }
        });
      }
    },
    joinHome(item) {
      this.$http
        .post("/organization/management/getAllFamilyMenbers", {
          persons: [
            {
              grqch: item.grqch,
              zjlb: item.zjlb,
              zjhm: item.zjhm,
            },
          ],
        })
        .then((res) => {
          this.joinState = true;
          if (res[0].grs.length > 0) {
            this.dwxh = res[0].grs[0].dwxh;
          }
          res[0].grs.some((v) => {
            //说明家庭里面已经存在这个人了
            if (v.zjhm === this.grInfo.zjhm) {
              this.IsJoinHome = true;
              return true;
            }
          });
        });
    },
    //买方
    jdselectType() {
      this.jdhomelist = [];
      if (this.jdradioPo === 0) {
        this.isJdQlrpo = true;
        this.jd_data.forEach((v) => {
          if (v.qllb === "所有权" && v.zjhm !== this.grInfo.zjhm) {
            this.jdhomelist.push(v);
          }
        });
      } else {
        this.isJdQlrpo = false;
      }
    },
    async jdsubmit() {
      if (this.isJdQlrpo) {
        console.log(this.joinState);
        if (this.joinState) {
          if (this.IsJoinHome) {
            this.jddialog = false;
          } else {
            this.jddialog = false;
            this.$http
              .post("/v1/user/account/bindOrg", {
                dwxh: this.dwxh,
                grxh: this.grInfo.grxh,
              })
              .then((res) => {
                this.$confirm("加入成功!", [
                  {
                    text: "知道了",
                    onPress: () => {
                      this.$emit("updatePage", 0);
                    },
                  },
                ]);
              });
          }
        } else {
          this.$confirm("请先选择配偶家庭!", [
            {
              text: "知道了",
            },
          ]);
        }
      } else {
        this.jddialog = false;
      }
    },
  },
};
</script>