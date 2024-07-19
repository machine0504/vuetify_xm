<template>
  <v-container>
    <v-form ref="form" lazy-validation v-model="valid">
      <v-row>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-account"
            label="姓名"
            color="#9575cd"
            v-model="name"
            :rules="rules"
          ></v-text-field>
        </v-col>
        <v-col cols="12" sm="6">
          <v-text-field
            dense
            prepend-icon="mdi-badge-account-horizontal-outline"
            label="身份证号码"
            color="#9575cd"
            v-model="zjhm"
            :rules="rules"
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
            查询
          </v-btn>
        </v-col>
      </v-row>
    </v-form>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      rules: [(v) => !!v || "不能为空"],
      valid: true,
      name: "",
      zjhm: "",
	  cxqx:"市本级",
	  xzqhdm:"",
    };
  },
  created() {},
  async mounted() {
    if (this.$route.query) {
      if (this.$route.query.xzqhdm) {
        this.xzqhdm = this.$route.query.xzqhdm;
      }
    }
  },
  methods: {
    async selectCont() {
      if (this.$refs.form.validate()) {
        let year = new Date().getFullYear();
        let month = new Date().getMonth() + 1;
        let day = new Date().getDate();
        if (year - this.zjhm.substring(6, 10) < 18) {
			this.bdcSelect();
          //this.$router.push(`/user/myhouses?isSuxiaodeng=${true}&name=${this.name}&zjhm=${this.zjhm}`)
        } else {
          if (year - this.zjhm.substring(6, 10) == 18) {
            if (month - this.zjhm.substring(10, 12) < 0) {
               this.bdcSelect();
            } else {
              if (month - this.zjhm.substring(10, 12) == 0) {
                if (day - this.zjhm.substring(12, 14) < 0) {
                   this.bdcSelect();
                } else {
                  this.$confirm(`${this.name}-已成年,请自行注册查询`, [
                    {
                      text: "知道了",
                    },
                  ]);
                }
              } else {
                this.$confirm(`${this.name}-已成年,请自行注册查询`, [
                  {
                    text: "知道了",
                  },
                ]);
              }
            }
          } else {
            this.$confirm(`${this.name}-已成年,请自行注册查询!`, [
              {
                text: "知道了",
              },
            ]);
          }
        }
      }
    },
	async bdcSelect() {
		if(localStorage.getItem('panduandfq')){
		  if(JSON.parse(localStorage.getItem('panduandfq'))){
		    this.cxqx='大丰区'
		  }else{
		    this.cxqx='市本级'
		  }
		}else{
		  this.cxqx='市本级'
		}
		if(this.xzqhdm!=""){
			this.cxqx = this.xzqhdm;
		}
		  await this.$http.post('/export/grfwxxcx',{
			grqch:this.name,
			zjhm:this.zjhm,
			cxyt:'契税缴纳',
			cxqx:this.cxqx
		  }).then(res=>{
			this.$bit.router.push('/pdf-view', { pdfUrl: encodeURIComponent(window.baseConfig.baseUrl + `/file/downloadpdf?id=${res.wjxh}`) })
		  })
	},
  },
};
</script>