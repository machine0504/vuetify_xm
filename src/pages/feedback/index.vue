<template>
  <v-row class="pa-0 ma-0" v-if="!isLoad">
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <bit-select noDefault label="问题类型" v-model="classification" :items="classificationArr" :disabled="disabled"></bit-select>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <p>问题描述</p>
      <v-textarea solo label="请填写10个字以上的问题描述以便我们提供更好的帮助" v-model="content" rows="10" auto-grow :rules="content_rules" :disabled="disabled"></v-textarea>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <span>图片(选填，提供问题截图)</span>
    </v-col>
    <up-load class="ml" :uploadAble="!disabled" :ywbh="yw.ywbh" :imgdata="imgList" wjmc="其他" wjxh="5312"></up-load>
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
      classificationArr: ['分类1', '分类2', '分类3', '分类4',],
      content: '',
      content_rules: [(v) => {
        if (v) {
          if (v.length < 10) {
            return '请填写不低于10个字的问题描述!'
          } else {
            return !!v
          }
        } else {
          return '问题描述不能为空!'
        }
      }],
      yw: '',
      imgList: [],
      currentDate: ''
    }
  },
  async mounted() {
    console.log(this.$route.query.xh)
    if (this.$route.query.xh) {
      this.disabled = true
      await this.getDetail()
    } else {
      await this.createYw()
      await this.getCurrentDate()
    }

  },
  methods: {
    //创建业务
    async createYw() {
      this.isLoad = true
      await this.$loading.show();
      await this.$api.queryDetailData({ ywbh: 2021101300004 }).then(async res => {
        res.hd = {}
        res.businessinfo.ssqdfwfs = null
        res.businessinfo.ssywbh = 2021101300004
        res.ssywbh = 2021101300004
        res.ywbh = null
        res.ywxh = 15991
        res.hd.ywxlxh = 16311
        res.xgr = null
        res.zjr = null
        console.log(res)
        await this.$api.saveData(res).then(async res1 => {
          await this.$api.queryDetailData({ ywbh: res1 }).then(async res2 => {
            this.yw = res2
            this.isLoad = false
            await this.$loading.hide();
            console.log(this.yw)
          })
        })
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
      await this.$http.post('/wyd/saveYjjy', {
        "ywbh": this.yw.ywbh,
        "ywdyxh": this.yw.hd.ywxlxh,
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
          await this.$api.getZjList({ ywbh: res.ywbh }).then((res) => {
            this.imgList = res.total[7].uploadList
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
  }
}
.ml {
  margin-left: 25%;
}
</style>
