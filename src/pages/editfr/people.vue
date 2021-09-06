<template>
  <v-container>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col>
          <v-banner single-line>
            <v-icon slot="icon" color="warning" size="36">
              mdi-wifi-strength-alert-outline
            </v-icon>
            请选择需要更改法定代表人的单位类别!
          </v-banner>
          <v-radio-group
            v-model="firstVal"
            column
            dense
            @change="selectType(firstVal)"
          >
            <template v-if="xfzitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left> mdi-account-circle-outline </v-icon>
                消费者
              </v-chip>
              <v-row>
                <v-col cols="12" v-for="(item, i) in xfzitems" :key="i">
                  <v-radio
                    :label="
                      item.dickey.indexOf('有房家庭') !== -1
                        ? '购房家庭和有房家庭'
                        : item.dickey.indexOf('有房单位') !== -1
                        ? '购房企业和有房企业'
                        : item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="qyitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-hard-hat</v-icon>
                企业
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in qyitems" :key="i">
                  <v-radio
                    :label="
                      item.dickey.indexOf('权籍调查企业') !== -1
                        ? '权调企业'
                        : item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="zfitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-tie</v-icon>
                政府
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in zfitems" :key="i">
                  <v-radio
                    :label="
                      item.dickey.indexOf('住建/房管') !== -1
                        ? '住建/房管局'
                        : item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
          </v-radio-group>
        </v-col>
      </v-row>
      <company v-if="company" ref="company" @alldata="clickBtn"></company>
      <government
        v-else-if="government"
        ref="government"
        @alldata="clickBtn"
      ></government>
    </v-form>
    <v-row justify="center">
      <v-btn
        text
        @click="
          () => {
            $router.replace('/index');
          }
        "
        color="primary"
        >返回首页</v-btn
      >
    </v-row>
    <v-row justify="center">
      <v-btn
        class="ma-2"
        color="#64b5f6"
        dark
        ripple
        large
        min-width="250"
        @click="goPage"
        >更改法定代表人</v-btn
      >
    </v-row>
  </v-container>
</template>
<script>
/*eslint-disable*/
import company from "./components/company";
import government from "./components/government";
export default {
  data() {
    return {
      //8.30 新增
      unitdata: null,
      rgsdata: null,
      objData: null,
      //
      firstVal: "",
      cols: 6,
      card: "",
      dwqch: "",
      terms: false,
      items: JSON.parse(window.localStorage.getItem("tempSelectList")).dwlx,
      grInfo: JSON.parse(window.localStorage.getItem("_userinfo")),
      //消费者
      xfzitems: [],
      //企业
      qyitems: [],
      //政府
      zfitems: [],
      dwlb: "",
      valid: true,
      typerules: [(v) => !!v || "单位名称不能为空"],
      //开发企业
      company: false,
      //银行
      money: false,
      //政府单位
      government: false,
      //中介机构
      resouce: false,
      //非开发企业
      other: false,
      //保证企业
      bz: false,
      //当前选择单位类别
      dqstate: true,
      btnAble: false,
      ywdy: null,
    };
  },
  components: {
    company,
    government,
  },
  async created() {
    await this.$api.getYwdy({ ywmcxh: 16217 }).then(async (res) => {
      this.ywdy = res;
    });
    this.items.forEach((v) => {
      if (
        v.dickey.indexOf("有房单位") !== -1 ||
        v.dickey.indexOf("有房家庭") !== -1
      ) {
        if (v.dickey.indexOf("有房家庭") !== -1) {
          //20201116 MR.张已确认单位注册是不显示“有房家庭和购房家庭”
          //this.xfzitems.unshift(v);
        } else {
          this.xfzitems.push(v);
        }
      } else if (
        v.dickey === "开发企业" ||
        v.dickey.indexOf("银行") !== -1 ||
        v.dickey.indexOf("权籍调查企业") !== -1 ||
        v.dickey.indexOf("测绘企业") !== -1 ||
        v.dickey.indexOf("经纪企业") !== -1 ||
        v.dickey.indexOf("担保企业") !== -1 ||
        v.dickey.indexOf("保证企业") !== -1 ||
        v.dickey.indexOf("政策性企业") !== -1 ||
        v.dickey.indexOf("设计企业") !== -1 ||
        v.dickey.indexOf("施工企业") !== -1 ||
        v.dickey.indexOf("监理企业") !== -1 ||
        v.dickey.indexOf("物管企业") !== -1 ||
        v.dickey.indexOf("装修企业") !== -1 ||
        v.dickey.indexOf("勘查企业") !== -1 ||
        v.dickey.indexOf("勘测企业") !== -1 ||
        v.dickey.indexOf("租赁企业") !== -1
      ) {
        this.qyitems.push(v);
      } else if (
        v.dickey.indexOf("住建/房管") !== -1 ||
        v.dickey.indexOf("资规局") !== -1 ||
        v.dickey.indexOf("行政审批局") !== -1 ||
        v.dickey.indexOf("法院") !== -1 ||
        v.dickey.indexOf("牵头单位") !== -1 ||
        v.dickey.indexOf("公积金中心") !== -1
      ) {
        this.zfitems.push(v);
      }
    });
    this.qyitems.sort((a, b) => {
      let arr = [
        "开发企业",
        "银行",
        "经纪企业",
        "担保企业",
        "保证企业",
        "测绘企业",
        "权籍调查企业",
        "政策性企业",
        "设计企业",
        "施工企业",
        "监理企业",
        "物管企业",
        "装修企业",
        "勘查企业",
        "勘测企业",
        "租赁企业",
      ];
      return arr.indexOf(a.dickey) - arr.indexOf(b.dickey);
    });
    let result = this.qyitems.map((a) => {
      return a;
    });
    this.qyitems = result;
    this.firstVal = this.xfzitems[0].dickey;
    if (document.body.clientWidth > 1000) {
      this.cols = 3;
    } else {
      this.cols = 6;
    }
    this.selectType(this.firstVal);
  },
  methods: {
    clickBtn(data) {
      this.btnAble = data;
    },
    async goPage() {
      // if(this.government){
      //   this.btnAble=true
      // }
      if (this.btnAble) {
        if (this.$refs.form.validate()) {
          //开发企业
          if (this.company) {
            if (this.grInfo.grqch == this.$refs.company.person) {
              await this.$bit.bitKycFn(this.ywdy.hddy).then(async (res1) => {
                //人脸识别
                await this.$http
                  .post("/organization/updateFddbrFromDwxh", {
                    dwqch: this.$refs.company.name,
                    dwlb: this.dwlb,
                    zjhm: this.$refs.company.card,
                  })
                  .then((res2) => {
                    this.$confirm("更改成功!", [
                      {
                        text: "知道了",
                        onPress: () => {
                          this.$router.push("/index");
                        },
                      },
                    ]);
                  });
              });
            } else {
              this.$confirm("您不是该单位下的法人!", [
                {
                  text: "知道了",
                  onPress: () => {
                    this.$router.push("/index");
                  },
                },
              ]);
            }
          }
          //政府单位
          else if (this.government) {
            if (this.grInfo.grqch == this.$refs.government.person) {
              await this.$bit.bitKycFn(this.ywdy.hddy).then(async (res1) => {
                //人脸识别
                await this.$http
                  .post("/organization/updateFddbrFromDwxh", {
                    dwqch: this.$refs.government.name,
                    dwlb: this.dwlb,
                    zjhm: this.$refs.government.card,
                  })
                  .then((res2) => {
                    this.$confirm("更改成功!", [
                      {
                        text: "知道了",
                        onPress: () => {
                          this.$router.push("/index");
                        },
                      },
                    ]);
                  });
              });
            } else {
              this.$confirm("您不是该单位下的法人!", [
                {
                  text: "知道了",
                  onPress: () => {
                    this.$router.push("/index");
                  },
                },
              ]);
            }
          }
        }
      } else {
        this.$confirm("请先搜索,补全单位信息.014MDX", [
          {
            text: "知道了",
          },
        ]);
      }
    },
    selectType(e) {
      this.btnAble = false;
      this.dwlb = e;
      switch (e) {
        case "开发企业":
        case "政策性企业":
        case "有房单位":
        case "银行":
        case "经纪企业":
        case "权籍调查企业":
        case "测绘企业":
        case "担保企业":
        case "设计企业":
        case "施工企业":
        case "监理企业":
        case "物管企业":
        case "装修企业":
        case "勘查企业":
        case "勘测企业":
        case "租赁企业":
        case "保证企业":
          this.company = true;
          this.government = false;
          this.dqstate = false;
          break;
        case "住建/房管":
        case "资规局":
        case "行政审批局":
        case "法院":
          this.government = true;
          this.company = false;
          this.dqstate = false;
          break;
      }
    },
  },
};
</script>
<style scoped>
</style>