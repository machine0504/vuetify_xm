<template>
  <v-row class="pa-0 ma-0" v-if="!isLoad">
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <bit-select noDefault label="查档证明类别" v-model="classification" :items="classificationArr" :disabled="disabled"></bit-select>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <p>描述(选填)</p>
      <v-textarea solo label="请填写问题描述以便我们提供更好的帮助" v-model="content" rows="10" auto-grow :disabled="disabled"></v-textarea>
    </v-col>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3">
      <span>上传资料</span>
    </v-col>
    <!-- <up-load class="ml" :uploadAble="!disabled" :ywbh="ywbh" :imgdata="imgList" wjmc="身份证" wjxh="82002"></up-load> -->
    <template v-if="zjlbData.length>0">
      <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="zjlbData" :ywxlxh="82002" :uploadAble="!disabled"></up-load>
    </template>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3" v-if="type == 1||type == 3">
      <span>查档结果</span>
    </v-col>
    <template v-if="sczlData.length>0 && (type == 1||type == 3)">
      <up-load class="ml" notitle :ywbh="ywbh" :zjlbData="sczlData" :ywxlxh="82002" :uploadAble="!disabled"></up-load>
    </template>
    <v-col cols="12" sm="12" md="6" offset-md="3" lg="6" offset-lg="3" v-if="type == 1||type == 3">
      <p>说明(选填)</p>
      <v-textarea solo label="请填写文字说明" v-model="jd" rows="10" auto-grow :disabled="disabled"></v-textarea>
    </v-col>
    <v-col class="d-flex justify-space-around" cols="12">
      <v-btn color="primary" @click="submit" v-if="!disabled&&(!type||type==2)">
        保存
      </v-btn>
      <v-btn color="primary" @click="answer" v-if="!disabled&&type == 3">
        保存
      </v-btn>
      <v-btn color="primary" @click="back">
        返回
      </v-btn>
    </v-col>
  </v-row>

</template>
<script>
import upLoad from '@/components/uploads/zjdata';
export default {
  name: '',
  components: {
    upLoad
  },
  data() {
    return {
      isLoad: false,
      disabled: false,
      classification: '',
      classificationArr: ['单位住房调查', '征收(拆迁)调查', '公房出售', '户口外迁', '办理低保', '有房证明', '无抵押证明'],
      content: '',
      ywbh: '',
      zjlbData: [],
      currentDate: '',
      type: '',
      xh: '',
      sczlData: [],
      jd: '',
    }
  },
  async mounted() {
    await this.getCurrentDate()
    console.log(this.$route.query.ywbh)
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh
      this.type = this.$route.query.type
      if (this.$route.query.type == 1) {
        this.disabled = true
        await this.getZjlbFn()
        await this.getDetail()
      } else if (this.$route.query.type == 2) {
        await this.getZjlbFn()
        await this.getDetail()
      } else if (this.$route.query.type == 3) {
        await this.getZjlbFn()
        await this.getDetail()
      }
    } else {
      await this.getYwbh()
      await this.getZjlbFn()
    }
  },
  methods: {
    //获取业务编号
    async getYwbh() {
      this.isLoad = true
      await this.$loading.show();
      await this.$http.post('/wyd/saveCdzm', {}).then(async res => {
        console.log(res)
        this.ywbh = res.ywbh
        this.isLoad = false
        this.$loading.hide()
      })
    },
    //获取资料上传列表
    async getZjlbFn(callback) {
      this.zjlbData = [];
      await this.$api.getZjList({ ywbh: `${this.ywbh}` }).then(async res => {
        this.zjlbData = res.total.filter(item => item.wjmc != '查档结果')
        this.sczlData = res.total.filter(item => item.wjmc == '查档结果')
        if (callback) {
          callback();
        } else {
          await this.$loading.hide();
        }
      }).catch(async err => {
        await this.$loading.hide();
      });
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
        this.$message.error("请选择查档证明类别!")
        return
      }
      let isUploaded = true
      this.zjlbData.forEach((item, index) => {
        if (index != 0) {
          if (item.uploadList.length < 1) {
            this.$message.error(`请上传${item.wjmc}!`)
            isUploaded = false
          }
        }
      })
      if (!isUploaded) {
        return
      }
      await this.$http.post('/wyd/saveCdzm', {
        "ywbh": this.ywbh,
        "txsj": this.currentDate,
        "wt": this.content,
        "wtfl": this.classification,
        "xh": this.xh,
      }).then(async res => {
        this.$message.success(`保存成功`);
        this.back()
      })
    },
    //获取问题详情
    async getDetail() {
      await this.$http.post(`/wyd/getCdzmByYwBh`, {
        ywbh: this.ywbh
      }).then(async res => {
        if (res) {
          console.log(res)
          this.classification = res.wtfl
          this.content = res.wt
          this.xh = res.xh
          this.jd = res.jd
        }
      })
    },
    answer() {
      this.$loading.hide()
      this.$http.post('/wyd/saveCdzmJg', {
        xh: this.xh,
        jd: this.jd
      }).then(async res => {
        this.$api.submitData({ hdxh: 82004, ywbh: this.ywbh, yijian: "同意" }).then(res => {
          this.$message.success(`保存成功`);
          this.$loading.hide()
          this.back()
        })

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
