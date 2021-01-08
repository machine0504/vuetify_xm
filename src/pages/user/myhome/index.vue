<template>
  <v-container>
    <v-card class="mx-auto" elevation="12" max-width="1200">
      <v-list-item>
        <v-list-item-avatar color="grey">
          <v-icon size="36">mdi-home-account</v-icon>
        </v-list-item-avatar>
        <v-list-item-content>
          <v-list-item-title class="headline">{{grqch}}之家</v-list-item-title>
          <v-list-item-subtitle>{{zjlb}}:{{zjhm.replace(/^(.{6})(?:\d+)(.{4})$/, "$1********$2")}}</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <!-- 配偶信息/监护人 -->
      <v-card-actions>
        <span style="margin-left:8px">{{wgrqch}}</span>
        <v-spacer></v-spacer>
        <v-btn dark color="green" fab x-small @click="addWife" v-if="wifeshow">
          <v-icon size="24">mdi-plus</v-icon>
        </v-btn>
        <v-btn dark color="green" fab x-small @click="wsure" v-if="weditshow">
          <v-icon size="24">mdi-check</v-icon>
        </v-btn>
        <v-btn dark color="red" fab x-small @click="wclose" v-if="weditshow">
          <v-icon size="24">mdi-close</v-icon>
        </v-btn>
        <v-btn dark color="pink" fab x-small @click="wdelete" v-if="wsaveshow">
          <v-icon size="24">mdi-minus</v-icon>
        </v-btn>
      </v-card-actions>
      <v-form v-if="!wifeshow" ref="form" lazy-validation v-model="valid">
        <v-container>
          <v-row>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input
                label="姓名"
                :rules="formrules.namerules"
                :disabled="wdisable"
                v-model="wname"
              ></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input
                label="电话"
                :rules="formrules.mobilerules"
                :disabled="wdisable"
                v-model="wlxdh"
              ></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input
                label="居民身份证"
                :rules="formrules.cardrules"
                :disabled="wdisable"
                v-model="wzjhm"
              ></bit-input>
            </v-col>
          </v-row>
        </v-container>
      </v-form>
      <!-- 未成年子女信息 -->
      <div v-if="childata.length>0&&childata[0]!==null">
        <div v-for="(item,i) in childata" :key="i">
          <v-card-actions>
            <span style="margin-left:8px">{{cgrqch}}</span>
            <v-spacer></v-spacer>
            <v-btn dark color="pink" fab x-small @click="cdelete(i)" v-if="csaveshow">
              <v-icon size="24">mdi-minus</v-icon>
            </v-btn>
          </v-card-actions>
          <v-form v-if="!childshow" ref="cform" lazy-validation v-model="valid">
            <v-container>
              <v-row>
                <v-col cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="姓名"
                    :rules="formrules.namerules"
                    :disabled="cdisable"
                    v-model="item.grqch"
                  ></bit-input>
                </v-col>
                <v-col cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="居民身份证"
                    :rules="formrules.cardrules"
                    :disabled="cdisable"
                    v-model="item.zjhm"
                  ></bit-input>
                </v-col>
              </v-row>
            </v-container>
          </v-form>
        </div>
        <div v-if="addstate">
          <v-card-actions>
            <span style="margin-left:8px">{{cgrqch1}}</span>
            <v-spacer></v-spacer>
            <v-btn dark color="green" fab x-small @click="addchild1" v-if="childshow1">
              <v-icon size="24">mdi-plus</v-icon>
            </v-btn>
            <v-btn dark color="green" fab x-small @click="csure1" v-if="ceditshow1">
              <v-icon size="24">mdi-check</v-icon>
            </v-btn>
            <v-btn dark color="red" fab x-small @click="cclose1" v-if="ceditshow1">
              <v-icon size="24">mdi-close</v-icon>
            </v-btn>
            <v-btn dark color="pink" fab x-small @click="cdelete1(i)" v-if="csaveshow1">
              <v-icon size="24">mdi-minus</v-icon>
            </v-btn>
          </v-card-actions>
          <v-form v-if="!childshow1" ref="cform" lazy-validation v-model="valid">
            <v-container>
              <v-row>
                <v-col cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="姓名"
                    :rules="formrules.namerules"
                    :disabled="cdisable1"
                    v-model="cname1"
                  ></bit-input>
                </v-col>
                <v-col cols="12" sm="12" md="6" lg="4">
                  <bit-input
                    label="居民身份证"
                    :rules="formrules.cardrules"
                    :disabled="cdisable1"
                    v-model="czjhm1"
                  ></bit-input>
                </v-col>
              </v-row>
            </v-container>
          </v-form>
        </div>
      </div>
      <div v-else>
        <v-card-actions>
          <span style="margin-left:8px">{{cgrqch}}</span>
          <v-spacer></v-spacer>
          <v-btn dark color="green" fab x-small @click="addchild" v-if="childshow">
            <v-icon size="24">mdi-plus</v-icon>
          </v-btn>
          <v-btn dark color="green" fab x-small @click="csure" v-if="ceditshow">
            <v-icon size="24">mdi-check</v-icon>
          </v-btn>
          <v-btn dark color="red" fab x-small @click="cclose" v-if="ceditshow">
            <v-icon size="24">mdi-close</v-icon>
          </v-btn>
        </v-card-actions>
        <v-form v-if="!childshow" ref="cform" lazy-validation v-model="valid">
          <v-container>
            <v-row>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="姓名"
                  :rules="formrules.namerules"
                  :disabled="cdisable"
                  v-model="cname"
                ></bit-input>
              </v-col>
              <v-col cols="12" sm="12" md="6" lg="4">
                <bit-input
                  label="居民身份证"
                  :rules="formrules.cardrules"
                  :disabled="cdisable"
                  v-model="czjhm"
                ></bit-input>
              </v-col>
            </v-row>
          </v-container>
        </v-form>
      </div>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      iscan: false,
      //state
      state: false,
      addstate: true,
      valid: true,
      grqch: "",
      zjlb: "",
      zjhm: "",
      //添加配偶信息
      wifeshow: true,
      weditshow: false,
      wgrqch: "添加配偶信息",
      wsaveshow: false,
      wdisable: false,
      wname: "",
      wzjlb: "居民身份证",
      wlxdh: "",
      wzjhm: "",
      wifedata: null,
      //添加未成年子女信息
      childshow: true,
      ceditshow: false,
      csaveshow: false,
      cdisable: false,
      childata: [],
      cname: "",
      czjlb: "居民身份证",
      czjhm: "",
      cgrqch: "添加未成年子女信息",
      //
      childshow1: true,
      ceditshow1: false,
      csaveshow1: false,
      cdisable1: false,
      cname1: "",
      czjlb1: "居民身份证",
      czjhm1: "",
      cgrqch1: "添加未成年子女信息",
      children: [],
      formrules: {
        namerules: [(v) => !!v || "姓名不能为空"],
        mobilerules: [
          (v) => !!v || "手机号不能为空",
          (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
        ],
        cardrules: [
          (v) => !!v || "居民身份证不能为空",
          (v) =>
            /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
            "居民身份证格式不正确",
        ],
      },
    };
  },
  async created() {
    await this.$http.get("/v1/user/getSession").then((res) => {
      this.grqch = res.userinfo.grqch;
      this.zjlb = res.userinfo.zjlb;
      this.zjhm = res.userinfo.zjhm;
    });
    await this.getMyfamily();
  },
  methods: {
    getMyfamily() {
      this.$http.get("/family/getMyFamily").then((res) => {
        console.log(res);
        let date = this.zjhm.substring(6, 10);
        let newdate = new Date().getFullYear();
        if (res.poxx.zjhm&&res.poxx) {
          if (newdate - date < 18) {
            this.wifeshow = false;
            this.wsaveshow = true;
            this.wname = res.poxx.grqch;
            this.wlxdh = res.poxx.lxdh;
            this.wzjhm = res.poxx.zjhm;
            this.wdisable = true;
            this.wgrqch = "监护人信息";
            this.wifedata = res.poxx;
          } else {
            this.wifeshow = false;
            this.wsaveshow = true;
            this.wname = res.poxx.grqch;
            this.wlxdh = res.poxx.lxdh;
            this.wzjhm = res.poxx.zjhm;
            this.wdisable = true;
            this.wgrqch = "配偶信息";
            this.wifedata = res.poxx;
          }
        } 
        else {
          if (newdate - date < 18) {
            this.wifedata = res.poxx;
            this.wgrqch = "添加监护人信息";
            this.wifeshow = true;
            this.wsaveshow = false;
            this.wdisable = false;
          } else {
            this.wifedata = res.poxx;
            this.wgrqch = "配偶信息";
            this.wifeshow = true;
            this.wsaveshow = false;
            this.wdisable = false;
          }
        }
        if (res.wcnzn) {
          if(res.wcnzn.length>0){
          this.childshow = false;
          this.csaveshow = true;
          this.cdisable = true;
          this.cgrqch = "未成年子女信息";
          this.childata = res.wcnzn;
          this.addstate = true;
          }
        } else {
          this.cgrqch = "添加未成年子女信息";
          this.childshow = true;
          this.csaveshow = false;
          this.cdisable = false;
          this.childata = [];
        }
      });
    },
    //添加配偶
    addWife() {
      this.wifeshow = false;
      this.weditshow = true;
      this.iscan = true;
    },
    //保存配偶信息
    async wsure() {
      if (this.$refs.form.validate()) {
        this.wifeshow = false;
        this.weditshow = false;
        this.wsaveshow = true;
        this.wdisable = true;
        this.wgrqch = "配偶信息";
        await this.$http
          .post("/family/saveFamilyMembers", {
            poxx: {
              grqch: this.wname,
              zjlb: this.wzjlb,
              lxdh: this.wlxdh,
              zjhm: this.wzjhm,
            },
            wcnzn: this.childata,
          })
          .then((res) => {
            console.log(res);
            this.getMyfamily();
            this.iscan=false
          });
      }
    },
    wclose() {
      this.wifeshow = true;
      this.weditshow = false;
    },
    //删除配偶信息
    async wdelete() {
      await this.$http
        .post("/family/saveFamilyMembers", {
          poxx: {},
          wcnzn: this.childata,
        })
        .then((res) => {
          console.log(res);
          this.getMyfamily();
        });
    },
    //添加未成年子女信息
    addchild() {
        console.log(this.iscan)
      if (this.iscan) {
        this.$confirm("请先保存配偶信息.014MDX", [
          {
            text: "取消",
          },
          {
            text: "保存",
            onPress: () => {
              if (this.$refs.form.validate()) {
                this.wifeshow = false;
                this.weditshow = false;
                this.wsaveshow = true;
                this.wdisable = true;
                this.wgrqch = "配偶信息";
                this.$http
                  .post("/family/saveFamilyMembers", {
                    poxx: {
                      grqch: this.wname,
                      zjlb: this.wzjlb,
                      lxdh: this.wlxdh,
                      zjhm: this.wzjhm,
                    },
                    wcnzn: this.childata,
                  })
                  .then((res) => {
                    console.log(res);
                    this.getMyfamily();
                    this.iscan=false
                  });
              }
            },
          },
        ]);
      } else {
        this.childshow = false;
        this.ceditshow = true;
      }
    },
    //保存未成年子女信息
    async csure() {
      if (this.$refs.cform.validate()) {
        this.childshow = false;
        this.ceditshow = false;
        this.csaveshow = true;
        this.cdisable = true;
        this.cgrqch = "未成年子女信息";
        await this.$http
          .post("/family/saveFamilyMembers", {
            poxx: this.wifedata,
            wcnzn: [
              {
                grqch: this.cname,
                zjlb: this.czjlb,
                zjhm: this.czjhm,
              },
            ],
          })
          .then((res) => {
            this.getMyfamily();
          });
      }
    },
    cclose() {
      this.childshow = true;
      this.ceditshow = false;
    },
    //删除未成年信息
    async cdelete(i) {
      let newarr = [];
      this.childata.forEach((v, k) => {
        if (Number(k) !== i) {
          newarr.push(this.childata[k]);
        }
      });
      console.log(newarr)
      await this.$http
        .post("/family/saveFamilyMembers", {
          poxx: this.wifedata,
          wcnzn: newarr,
        })
        .then((res) => {
          this.addstate = false;
          this.getMyfamily();
        });
    },
    addchild1() {
      this.childshow1 = false;
      this.ceditshow1 = true;
    },
    async csure1() {
      console.log(111);
      console.log(this.addstate);
      if (this.$refs.cform.validate()) {
        this.childshow1 = true;
        this.ceditshow1 = false;
        this.csaveshow1 = false;
        this.cdisable1 = false;
        this.cgrqch1 = "添加未成年子女信息";
        let newarr = [
          {
            grqch: this.cname1,
            zjlb: this.czjlb1,
            zjhm: this.czjhm1,
          },
        ];
        this.childata.push.apply(this.childata, newarr);
        console.log(this.childata);
        await this.$http
          .post("/family/saveFamilyMembers", {
            poxx: this.wifedata,
            wcnzn: this.childata,
          })
          .then((res) => {
            this.addstate = false;
            console.log(res);
            this.getMyfamily();
          });
      }
    },
    cclose1() {
      this.childshow1 = true;
      this.ceditshow1 = false;
    },
    cdelete1(i) {
      console.log(i);
      console.log("555");
    },
  },
};
</script>