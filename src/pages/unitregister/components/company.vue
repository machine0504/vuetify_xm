<template>
  <v-row>
    <v-col cols="12">
      <span style="color: orange">请输入单位全称或统一社会信用代码</span>
    </v-col>
    <v-col cols="12" sm="6">
      <v-text-field
        dense
        prepend-icon="mdi-domain"
        label="单位全称"
        color="#9575cd"
        v-model="name"
        :rules="[...rules,...formRules.zfRules,...formRules.maxLength(100)]"
        data-cy="qy-name"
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
        data-cy="qy-card"
      ></v-text-field>
    </v-col>
    <v-col cols="12" style="display: flex; justify-content: flex-end">
      <v-btn
        class="search-btn mb-1 ml-2 mt-1"
        large
        color="primary"
        @click="selectCont"
        data-cy="search"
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
      <!-- <v-col cols="12" sm="6">
        <input ref="inputYyzz" type="file" accept="image/*" @change="uploadYyzz($event)" title style="display:none"/>
        <v-text-field
          dense
          prepend-icon="mdi-badge-account-horizontal-outline"
          label="营业执照"
          color="#9575cd"
          v-model="yyzz"
          :rules="[...rules,...formRules.zfRules,...formRules.maxLength(20)]"
          data-cy="yyzz"
          :append-icon="(versionType.indexOf('铜陵')==-1)?'':'mdi-camera'"
          @click:append="cameraFunc"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-badge-account-horizontal-outline"
          label="组织机构代码"
          color="#9575cd"
          v-model="zzjgdm"
          :rules="[...rules,...formRules.maxLength(10)]"
          data-cy="zzjgdm"
        ></v-text-field>
      </v-col> -->
      <v-col cols="12" sm="6">
        <v-text-field
          dense
          prepend-icon="mdi-book-open-page-variant"
          label="所属行业"
          color="#9575cd"
          v-model="sshy"
          :rules="[...rules,...formRules.maxLength(20)]"
          data-cy="sshy"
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
          data-cy="txdz"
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
          data-cy="dwlxdh"
        ></v-text-field>
      </v-col>
      <!-- 2022.1.11 李祥 重庆开发企业 企业资质证书号暂为非必填 -->
      <v-col cols="12" sm="6" v-if="versionType.indexOf('重庆')!=-1&&dqdwlb=='开发企业'">
        <v-text-field
          dense
          prepend-icon="mdi-clipboard-list-outline"
          label="企业资质证书号"
          color="#9575cd"
          v-model="qyzzzsh"
          data-cy="qyzzzsh"
        ></v-text-field>
      </v-col>
      <v-col cols="12" sm="6" v-else>
        <v-text-field
          dense
          prepend-icon="mdi-clipboard-list-outline"
          label="企业资质证书号"
          color="#9575cd"
          v-model="qyzzzsh"
          :rules="[...rules,...formRules.maxLength(100)]"
          data-cy="qyzzzsh"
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
          data-cy="person"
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
  </v-row>
</template>
<script>
/*eslint-disable*/
import {formRules} from '@/common/validate-rules.js';
export default {
  data() {
    return {
			formRules,
      rules: [(v) => !!v || "不能为空"],
      unitrules: [(v) => !!v || "单位名称不能为空"],
      Companyrules: [(v) => !!v || "社会信用代码不能为空"],
      bookrules: [(v) => !!v || "企业资质证书号不能为空"],
      personrules: [(v) => !!v || "法定代表人不能为空"],
      Mobilerules: [
        (v) => !!v || "手机号不能为空",
        (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
      ],
      Idrules: [
        (v) => !!v || "身份证不能为空",
        (v) =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确",
      ],
      name: "",
      zjlb: "统一社会信用代码",
      card: "",
      yyzz: "",
      zzjgdm: "",
      book: "",
      person: "",
      dwlxdh: "",
      items: [],
      isLoading: false,
      frdbzjmc: "",
      frdbzjhm: "",
      sshy: "",
      txdz: "",
      qyzzzsh: "",
      wtdlrqc: "",
      wtdlrzjhm: "",
      wtdlrlxdh: "",
      //新增
      listShow: false,
      versionType:window.baseConfig.versionType,
      dqdwlb:''
    };
  },
  created() {
    let _userinfo = JSON.parse(localStorage.getItem("_userinfo"));
    this.wtdlrqc = _userinfo.grqch;
    this.wtdlrzjhm = _userinfo.zjhm;
    this.wtdlrlxdh = _userinfo.lxdh;
    this.dqdwlb=this.dwlb
  },
  props:{
    dwlb:{
      type: String,
      default: ''
    }
  },
  watch:{
    dwlb(nval,oval){
      this.dqdwlb=nval
    }
  },
  methods: {
    //铜陵营业执照OCR
    yyzzOcr(dataurl){
      this.$http.post('/WordsOrc/businessLicens',{
        image:dataurl
      }).then(res=>{
        if(this.yyzz){
          if(res.zjhm!==this.yyzz){
            this.$confirm('营业执照信息与录入信息不一致!',[{
              text:'知道了'
            }])
          }
        }else{
          this.yyzz=res.zjhm
        }
      })
    },
    uploadYyzz(e) {
        let file = Array.from(e.target.files)[0];
        let reader = new FileReader();
        reader.readAsDataURL(file);
        const that = this
        reader.onload = async function () {
            that.valueUrl = this.result;
            await that.yyzzOcr(that.valueUrl.split(",")[1])
        };
    },
    cameraFunc(){
        //一体化app
        let cordova = window.cordova;
        const that = this;
        if (cordova) {
          navigator.camera.getPicture(takeSuccess, onFail, {
            quality: 50, //像素质量[0,100]
            destinationType: Camera.DestinationType.DATA_URL,
          });
          //成功回调
          async function takeSuccess(imageData) {
            await that.$bit.dealImage("data:image/jpeg;base64," + imageData,1400,(dataurl) => {
                that.yyzzOcr(dataurl)
              }
            );
          }
          //失败回调
          function onFail(message) {
            that.$message.error("拍照失败.014MDX");
          }
        } else {
          that.$refs.inputYyzz.click();
        }
		},
    async selectCont() {
      if (this.name === "" && this.card === "") {
        this.$confirm("请输入单位全称.014MDX", [
          {
            text: "知道了",
          },
        ]);
      } else {
        try {
          await this.$http
            .post("/adimsg/getEnterpriseInfo", {
              name: this.name,
              tyshxydm: this.card,
            })
            .then((res) => {
              console.log(res);
              if (res.type == "success" && JSON.stringify(res.data) == "{}") {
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
                      this.$emit('alldata',this.listShow)
                    },
                  },
                ]);
              } else if (res.type == "fail") {
                this.$confirm("未搜索到信息.014MDX", [
                  {
                    text: "手动录入",
                    onPress: () => {
                      this.listShow = true;
                      this.$emit('alldata',this.listShow)
                    },
                  },
                ]);
              } else {
                this.name = res.data.YWXX.QYMC;
                this.card = res.data.YWXX.TYSHXYDM;
                this.person = res.data.YWXX.FDDBR;
                this.txdz=res.data.YWXX.ZS;
                this.listShow = true;
                this.$emit('alldata',this.listShow)
              }
            })
            .catch((e) => {
              this.$confirm("未搜索到信息.014MDX", [
                {
                  text: "手动录入",
                  onPress: () => {
                    this.listShow = true;
                    this.$emit('alldata',this.listShow)
                  },
                },
              ]);
            });
        } catch (e) {
          this.listShow = true;
          this.$emit('alldata',this.listShow)
        }
      }
    },
  },
};
</script>