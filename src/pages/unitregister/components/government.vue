<template>
  <v-row>
    <v-col cols="12">
      <span style="color: orange">请输入单位全称和统一社会信用代码</span>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        label="单位名称"
        color="#9575cd"
        v-model="name"
        :rules="[...rules,...formRules.zfRules,...formRules.maxLength(100)]"
      ></v-text-field>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-badge-account-horizontal-outline"
        label="统一社会信用代码"
        color="#9575cd"
        v-model="card"
        :rules="[...rules,...formRules.onlyNumberAndUppercase,...formRules.length(18)]"
      ></v-text-field>
    </v-col>
    <v-col cols="12" style="display: flex; justify-content: flex-end">
      <v-btn
        class="search-btn mb-1 ml-2 mt-1"
        large
        color="primary"
        @click="selectCont"
      >
        <v-icon
          size="20"
          style="width: 10px; margin-top: 4px; margin-right: 6px"
          >mdi-magnify</v-icon
        >
        搜索
      </v-btn>
    </v-col>
    <template v-if="listShow">
      <v-col cols="12" sm="6"  @click="openDialog">
        <!-- <add-ress  :edit="true" @areaChange="areaChangeFn"></add-ress> -->
        <bit-select :noDefault='true' label="行政区划"  readonly  v-model="xzqhxh" :items="allXzqh"
					item-text="dickey" item-value="dicvalue"  :rules="rules"></bit-select>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-book-open-page-variant"
          label="所属行业"
          color="#9575cd"
          v-model="sshy"
          :rules="[...rules,...formRules.maxLength(20)]"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-textarea
          dense
          prepend-icon="mdi-map-marker"
          label="通讯地址"
          color="#9575cd"
          v-model="txdz"
          :rules="[...rules,...formRules.maxLength(200)]"
          auto-grow
          rows="1"
        ></v-textarea>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-phone-in-talk-outline"
          label="单位联系电话"
          color="#9575cd"
          v-model="dwlxdh"
          :rules="[...rules,...formRules.maxLength(11)]"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-account"
          label="法定代表人姓名"
          color="#9575cd"
          v-model="person"
          :rules="[...rules,...formRules.maxLength(20)]"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-account-check"
          label="单位管理员姓名"
          color="#9575cd"
          v-model="wtdlrqc"
          :rules="rules"
          disabled
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-card-account-details-star-outline"
          label="单位管理员居民身份证号"
          color="#9575cd"
          v-model="wtdlrzjhm"
          :rules="rules"
          disabled
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-cellphone-iphone"
          label="单位管理员联系电话"
          color="#9575cd"
          v-model="wtdlrlxdh"
          :rules="Mobilerules"
        ></v-text-field>
      </v-col>
    </template>
    <bit-res-xzqh :ifEdit="true" @getXzqh="getXzqhdw" :dialog="dia"></bit-res-xzqh>
  </v-row>
</template>
<script>
/*eslint-disable*/
import addRess from '@/components/address/index.vue';
import {formRules} from '@/common/validate-rules.js';
export default {
  data() {
    return {
      dia:{
        text:false
      },
			formRules,
      rules: [(v) => !!v || "不能为空"],
      unitrules: [(v) => !!v || "单位名称不能为空"],
      Companyrules: [(v) => !!v || "社会信用代码不能为空"],
      personrules: [(v) => !!v || "法定代表人不能为空"],
      Mobilerules: [
        (v) => !!v || "手机号不能为空",
        (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
      ],
      Idrules: [
        (v) => !!v || "居民身份证不能为空",
        (v) =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "居民身份证格式不正确",
      ],
      name: "",
      zjlb: "统一社会信用代码",
      card: "",
      book: "",
      person: "",
      dwlxdh: "",
      items: [],
      isLoading: false,
      search: null,
      frdbzjmc: "",
      frdbzjhm: "",
      sshy: "",
      txdz: "",
      wtdlrqc: "",
      wtdlrzjhm: "",
      wtdlrlxdh: "",
      //
      listShow: false,
      xzqhxh:'',
      allXzqh:[]
    };
  },
  components: {addRess},
  async created() {
    let _userinfo = JSON.parse(localStorage.getItem("_userinfo"));
    this.wtdlrqc = _userinfo.grqch;
    this.wtdlrzjhm = _userinfo.zjhm;
    this.wtdlrlxdh = _userinfo.lxdh;
    await this.$http.post("/queryBusinesszy/getAllXzqh", {}).then(res=>{
				this.allXzqh=res
			})
  },
  methods: {
    getXzqhdw(xzqh) {
				console.log(xzqh)
				this.xzqhxh = xzqh.lxqx;
				this.$forceUpdate();
    },
    openDialog(){
      console.log(568)
      this.dia.text=!this.dia.text
    },
    areaChangeFn(data){
      this.xzqhxh = data.qx;
    },
    async selectCont() {
      if (this.name === "") {
        this.$confirm("单位全称不能为空.014MDX", [
          {
            text: "知道了",
          },
        ]);
      } else {
        if (this.card === "") {
          this.$confirm("统一社会信用代码不能为空.014MDX", [
            {
              text: "知道了",
            },
          ]);
        } else {
          try {
            await this.$http
              .post(`/adiAllPost/dsj-bb-sydwxzjg`, {
                //adiAllPost/dsj-bb-xzjgxxcx 行政机关
                //adiAllPost/dsj-bb-sydwxx 事业单位
                //adiAllPost/dsj-bb-sydwxzjg 行政机关、事业单位统一接口
                name: this.name,
                tyshxydm: this.card,
              })
              .then((res) => {
                if (
                  !res.multiThreadResponses[1].YWXX
                  // (JSON.stringify(res.multiThreadResponses[0]) == "{}" &&JSON.stringify(res.multiThreadResponses[1]) == "{}")||((!res.multiThreadResponses[0].adi_trackValue)&&(!res.multiThreadResponses[1].adi_trackValue))
                ) {
                  this.$confirm("未搜索到信息.014MDX", [
                    {
                      text: "重新搜索",
                      onPress: () => {
                        this.name = "";
                        this.card = "";
                      },
                    },
                    {
                      text: "手动录入",
                      onPress: () => {
                        this.listShow = true;
                        this.$emit("alldata", this.listShow);
                      },
                    },
                  ]);
                } else {
                  res.multiThreadResponses.forEach((v) => {
                    if (v.YWXX) {
                      this.name = v.YWXX.JGMC;
                      this.card = v.YWXX.TYSHXYDM;
                      this.person = v.YWXX.FZR;
                      this.txdz = v.YWXX.JGDZ;
                      if (v.YWXX.QLBS) {
                        this.sshy = v.YWXX.QLBS;
                      }
                      this.listShow = true;
                      this.$emit("alldata", this.listShow);
                    }
                  });
                }
                // console.log(45, res);
                // if (JSON.stringify(res) == "{}") {
                //   this.$confirm("未搜索到信息.014MDX", [
                //     {
                //       text: "重新搜索",
                //       onPress: () => {
                //         this.name = "";
                //         this.card = "";
                //       },
                //     },
                //     {
                //       text: "手动录入",
                //       onPress: () => {
                //         this.listShow = true;
                //         this.$emit("alldata", this.listShow);
                //       },
                //     },
                //   ]);
                // } else {
                //   this.name = res.YWXX.JGMC;
                //   this.card = res.YWXX.TYSHXYDM;
                //   this.person = res.YWXX.FZR;
                //   this.txdz = res.YWXX.JGDZ;
                //   if (res.YWXX.QLBS) {
                //     this.sshy = res.YWXX.QLBS;
                //   }
                //   this.listShow = true;
                //   this.$emit("alldata", this.listShow);
                // }
              })
              .catch((e) => {
                console.log(56, e);
                this.$confirm("未搜索到信息.014MDX", [
                  {
                    text: "手动录入",
                    onPress: () => {
                      this.listShow = true;
                      this.$emit("alldata", this.listShow);
                    },
                  },
                ]);
              });
          } catch (e) {
            this.listShow = true;
            this.$emit("alldata", this.listShow);
          }
        }
      }
    },
  },
};
</script>