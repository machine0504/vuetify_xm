<template>
  <v-row class="pa-0 ma-0" v-if="!isLoad">
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <bit-select noDefault label="单位类别" v-model="classification" :items="classificationArr" :disabled="disabled"></bit-select>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <p>问题描述</p>
      <v-textarea solo label="请填写5个字以上的问题描述以便我们提供更好的帮助" v-model="content" rows="10" auto-grow :rules="content_rules" :disabled="disabled"></v-textarea>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <span>图片(选填，提供问题截图)</span>
    </v-col>
    <up-load class="ml" :uploadAble="!disabled" :ywbh="ywbh" :imgdata="imgList" wjmc="电子签名" wjxh="15"></up-load>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3" v-if="disabled&&hdnr">
      <p>解决方案<span style="color:#999">（回答时间：{{hdsj}}）</span></p>
      <v-textarea solo v-model="hdnr" rows="10" auto-grow :disabled="disabled"></v-textarea>
    </v-col>
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn color="primary" @click="submit" v-if="!disabled">
        提交
      </v-btn>
      <v-btn color="primary" @click="back" v-if="disabled">
        返回
      </v-btn>
    </v-col>
  </v-row>

</template>
<script>
export default {
  name: '',
  components: {
    upLoad: () => import("@/components/uploads/index")
  },
  data() {
    return {
      isLoad: false,
      disabled: false,
      classification: '',
      classificationArr: ['住建/房管局','资规局','行政审批局','税务局','公积金中心'],
      content: '',
      content_rules: [(v) => {
        if (v) {
          if (v.length < 5) {
            return '请填写不低于5个字的问题描述!'
          } else {
            return !!v
          }
        } else {
          return '问题描述不能为空!'
        }
      }],
      ywbh: '',
      imgList: [],
      currentDate: '',
      hdsj: '',
      hdnr: ''
    }
  },
  async mounted() {
    console.log(this.$route.query.xh)
    if (this.$route.query.xh) {
      this.disabled = true
      await this.getDetail()
    } else {
      await this.getYwbh()
      await this.getCurrentDate()
    }

  },
  methods: {
    //获取业务编号
    async getYwbh() {
      this.isLoad = true
      await this.$loading.show();
      await this.$http.post('/wyd/saveYjjy', {}).then(async res => {
        this.ywbh = res.ywbh
        this.isLoad = false
        this.$loading.hide()
      })
    },
    async getCurrentDate() {
      this.now_year = new Date().getFullYear();
      this.now_month = new Date().getMonth() + 1;
      this.now_day = new Date().getDate();
      //now_time 当前日期
      let now_time = "";
      now_time += this.now_year;

      if (this.now_month < 10) {
        now_time += '-0' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      } else {
        now_time += '-' + this.now_month;
        if (this.now_day < 10) {
          now_time += '-0' + this.now_day;
        } else {
          now_time += '-' + this.now_day;
        }
      }
      this.currentDate = now_time
    },
    async submit() {
      if (!this.classification) {
        this.$message.error("请选择问题对应单位类别!")
        return
      }
      if (!this.content) {
        this.$message.error("问题描述不能为空!")
        return
      }
      if (this.content.length < 5) {
        this.$message.error("请填写不低于5个字的问题描述!")
        return
      }
      await this.$http.post('/wyd/saveYjjy', {
        "ywbh": this.ywbh,
        "txsj": this.currentDate,
        "wt": this.content,
        "wtfl": this.classification,
      }).then(async res => {
        this.$message.success(`提交成功`);
        this.back()
      })
    },
    //获取问题详情
    async getDetail() {
      await this.$http.get(`/wyd/getYjjyInfoById?xh=${this.$route.query.xh}`).then(async res => {
        if (res) {
          this.content = res.wt
          this.classification = res.wtfl
          this.hdnr = res.jd
          this.hdsj = res.jdsj
          await this.$api.getZjList({ ywbh: res.ywbh }).then((res) => {
            this.imgList = res.total[0].uploadList
            this.$forceUpdate();
          });
        }
      })
    },
    back() {
      this.$router.back()
    }
  },

}
</script>
<style scoped>
@media screen and (max-width: 960px) {
  .ml {
    margin-left: 0 !important;
    width: 100%;
  }
}
.ml {
  margin-left: 25%;
  width: 100%;
}
</style>
