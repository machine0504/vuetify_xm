<template>
  <v-container fluid>
    <bit-input label="居民身份证" :rules="formrules.cardrules" v-model="grData.jtcy.zjhm"></bit-input>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      grData:{},
      valid: true,
      //添加配偶信息
      wifeshow: true,
      wgrqch: "添加配偶信息",
      wname: "",
      wzjlb: "居民身份证",
      wlxdh: "",
      wzjhm: "",
      //添加未成年子女信息
      childshow: true,
      cname: "",
      czjlb: "居民身份证",
      czjhm: "",
      cgrqch: "添加未成年子女信息",
      formrules: {
        namerules: [(v) => !!v || "姓名不能为空"],
        mobilerules: [
          (v) => !!v || "手机号不能为空",
          (v) => /^1[3456789]\d{9}$/.test(v) || "手机号格式不正确",
        ],
        cardrules: [
          (v) => !!v || "身份证不能为空",
          (v) =>
            /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
            "身份证格式不正确",
        ],
      },
      n: 1,
    };
  },
  props: {
    data: {
      type: Object,
      	default:()=>{
				return {}
			}
    },
  },
	async created() {
    this.grData = this.data;
    this.grData.jtcy=[]
	},
	watch:{
		data(nVal,oVal){
			this.grData = nVal;
		}
	},
  methods: {
    //添加配偶
    addWife() {
      this.wifeshow = false;
    },
    //删除配偶
    wdelete() {
      this.wifeshow = true;
    },
    //添加未成年子女信息
    addchild() {
      this.childshow = false;
    },
    //删除未成年信息
    cdelete() {
      if (this.n > 1) {
        this.n--;
      } else {
        this.childshow = true;
      }
    },
    addchild1() {
      this.n++;
    },
  },
};
</script>
<style lang="scss" scoped>
.l {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex: 1;
  margin-left: 16px;
  .title-text {
    font-size: 18px;
    letter-spacing: 1px;
    line-height: 44px;
  }
  .stripe {
    display: inline-block;
    width: 6px;
    min-width: 6px;
    height: 22px;
    background-color: #f0ad4e;
    margin-right: 8px;
  }
}
</style>