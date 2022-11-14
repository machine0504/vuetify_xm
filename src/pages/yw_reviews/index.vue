<template>
  <div class="bit-page-container" v-if="show">
    <!-- 内容区域 -->
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-card outlined max-width="960" width="100%">
          <v-card-title>服务项评价 <span v-if="listData.length>0" style="color:red;font-size:12px;cursor:pointer;margin-left:20px;" @click="goReviewsListFn">查看以往的评价></span></v-card-title>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
                <bit-input disabled label="事项名称" v-model="jbxx.sxmc"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
                <bit-input disabled label="申请人/单位" v-model="jbxx.sqr"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
                <bit-input disabled label="申请时间" v-model="jbxx.sqsj"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
                <bit-select label="评价服务" v-model="bz" :items="ywlc" itemText="hdmc" itemValue="ywxh"></bit-select>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
                <bit-input disabled label="评价对象" v-model="jbxx.pjdx"></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        <v-card outlined max-width="960" width="100%" style="margin-top:20px;">
          <v-card-title>评价打分</v-card-title>
          <v-card-text class="pa-1 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: space-between;align-items: center;flex-wrap: nowrap;">
                <div style="display: flex;justify-content: flex-start;align-items: center;flex-wrap: nowrap;line-height: 80px;">
                  <p style="font-size: 16px;margin: 0;white-space: nowrap;">满意度 : </p>
                  <v-rating class="bit-rating" v-model="rating" length="5" color="orange lighten-1" background-color="grey lighten-1" large></v-rating>
                </div>
                <span style="font-size: 14px;margin: 0;white-space: nowrap;display: inline-block;margin-top: 4px;opacity: .7;">{{pjTransform(rating)}}</span>
              </v-col>
            </v-row>
            <v-row class="pa-0 ma-0" v-if="pjItems[rating]">
              <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12">
                <p>请在下方选择您觉得<span style="color:red">{{pjTransform(rating)}}</span>的地方</p>
                <template v-for="(item,index) in pjItems[rating]">
                  <div :key="'checkbox_' + index" class="checkbox">
                    <span>{{item}}</span>
                    <v-checkbox v-model="selected" :value="item" style="margin-left:20px"></v-checkbox>
                  </div>
                </template>
              </v-col>
            </v-row>
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12">
                <p style="font-size: 16px;">其他意见 : </p>
                <v-textarea solo label="填写意见以便提供更好的服务" v-model="wt" rows="10" auto-grow :disabled="disabled"></v-textarea>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
      <!-- 按钮区域 -->
      <div class="btn-area" ref="btnRef">
        <div class="btn-tip" v-if="pageSetData.btnArea.show">
          <span>{{pageSetData.btnArea.tip}}</span>
        </div>
        <div class="btn-div" v-if="pageSetData.btnArea.show">
          <v-btn class="mb-1 mx-1 mt-1 font-size-16" large :color="btn.color?btn.color:'primary'" v-for="(btn,index) in pageSetData.btnArea.btns" :key="index" @click="btn.fn">
            <v-icon v-if="btn.icon" size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">{{btn.icon}}</v-icon>
            {{btn.text}}
          </v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'yw_reviews',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  components: {},
  data() {
    return {
      show: false,
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      ywbh: '',
      ywxh: '',
      pageSetData: {},
      listData: [],
      disabled: false,
      ywlc: [],
      // pjArr: [],
      jbxx: {},
      pjItems: [],
      bz: '',
      rating: 5,
      wt: '',
      selected: []
    };
  },
  watch:{
    rating(oldValue,newValue){
      if(oldValue!=newValue){
        this.selected = []
      }
    },
  },
  async mounted() {
    if (this.$route.query.ywxh && this.$route.query.ywbh) {
      this.ywxh = this.$route.query.ywxh;
      this.ywbh = this.$route.query.ywbh;
      await this.init();
    } else {
      await this.$confirm('参数错误!', [
        {
          text: '知道了'
        }
      ]);
    }

  },
  methods: {
    //初始化
    async init() {
      await this.$loading.show();
      await this.pageSetAreaShowFn();
      await this.getItems()
      await this.getYwdyFn(async () => {
        await this.getYwlcFn(async () => {
          await this.getList(async () => {
            this.show = true
            let timer = setTimeout(() => {
              clearTimeout(timer);
              this.pageSetAreaHeightFn();
              this.$loading.hide();
            }, 0)
          })
        })
      })
    },
    async getItems() {
      await this.$http.get("/dictionary/getDic/pjxm_fcmy").then((res) => {
        this.pjItems[5] = res.map(item=>item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_my").then((res) => {
        this.pjItems[4] = res.map(item=>item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_jbmy").then((res) => {
        this.pjItems[3] = res.map(item=>item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_bmy").then((res) => {
        this.pjItems[2] = res.map(item=>item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_fcbmy").then((res) => {
        this.pjItems[1] = res.map(item=>item.dicvalue);
      });
    },
    //页面区域显示设置
    pageSetAreaShowFn() {
      this.pageSetData = {
        btnArea: {
          show: true,
          tip: '',
          btns: [
            {
              text: '提交评价',
              fn: async () => {
                await this.submitPjFn();
              }
            }
          ]
        }
      }
    },
    //页面区域高度设置
    pageSetAreaHeightFn() {
      let btnRef = this.$refs.btnRef ? this.$refs.btnRef.offsetHeight : 0;
      this.$refs.contentRef.style.height = `100%`;
      this.$refs.resultRef.style.height = `calc(100% - ${btnRef}px)`;
      this.resultRefH = this.$refs.resultRef.offsetHeight;
      this.resultRefW = this.$refs.resultRef.offsetWidth;
    },
    // 获取是否已有过评价
    async getList(callback) {
      this.$http.post("/wyd/getEvaluation", {
        ywbh: this.ywbh
      }).then(async res => {
        this.listData = res;
        if (callback) {
          callback();
        }
      })
    },
    goReviewsListFn() {
      this.$bit.router.push('/yw_reviews_list', { ywbh: this.ywbh, ywxh: this.ywxh });
    },
    //根据ywxh获取业务定义
    async getYwdyFn(callback) {
      await this.$api.getYwdy({ ywmcxh: this.ywxh }).then(async res => {
        this.ywdy = res;
        if ((this.ywdy.ywxl && this.ywdy.ywxl.length == 0) || !this.ywdy.ywxl) {
          this.ywdy.ywxl = [];
          this.ywdy.ywxl.push(this.ywdy.hddy);
        }
        if (callback) {
          callback();
        }
      });
    },
    //根据ywbh获取业务流程
    async getYwlcFn(callback) {
      await this.$api.getProcess({ ywbh: this.ywbh }).then(async res => {
        this.jbxx = {
          sxmc: res.jbxx.sjywmc,
          sqr: res.jbxx.cjrmc,
          sqsj: res.jbxx.cjsj,
          pjdx: Array.from(new Set(res.ywlc.map(item => item.wcrmc))).filter(item => item != res.jbxx.cjrmc).join('、'),
        }
        this.ywlc = [...res.ywlc];
        if (callback) {
          callback();
        }
      });
    },
    // //获取评价
    // async getPjFn(callback) {
    //   await this.$http.post('/wyd/findByParam', { ywbh: this.ywbh }, { bitload: false }).then(async res => {
    //     res.forEach(val => {
    //       let index = this.pjArr.findIndex(v => v.ywdyxh == val.ywdyxh);
    //       if (index > -1) {
    //         this.pjArr[index] = { ...this.pjArr[index], ...val, ...{ sfyx: '0' } };
    //       }
    //     })
    //     this.show = true;
    //     if (callback) {
    //       callback();
    //     }
    //   });
    // },
    //评价转换
    pjTransform(pj) {
      switch (pj) {
        case 1:
          return '非常不满意'
          break;
        case 2:
          return '不满意'
          break;
        case 3:
          return '基本满意'
          break;
        case 4:
          return '满意'
          break;
        case 5:
          return '非常满意'
          break;
        case '非常不满意':
          return 1
          break;
        case '不满意':
          return 2
          break;
        case '基本满意':
          return 3
          break;
        case '满意':
          return 4
          break;
        case '非常满意':
          return 5
          break;
        default:
          return 5
          break;
      }
    },
    //submitFn 保存评价
    async submitPjFn() {
      await this.$loading.show();
      let postData = {
        ywbh: this.ywbh,
        ywdyxh: this.bz,
        wt: this.wt,
        pj: this.pjTransform(this.rating),
        wtyy: this.selected.join(','),
        wtfl: this.jbxx.pjdx
      }
      console.log(postData)
      await this.$http.post('/wyd/saveEvaluation', { pjxx: [postData] }, { bitload: false }).then(async res => {
        // await this.getPjFn();
        await this.$loading.hide();
        await this.$message.success('提交成功,感谢您的评价!');
      });
    }

  }
};
</script>

<style lang="scss" scoped>
.checkbox {
  display: flex;
  align-items: center;
}
.bit-page-container {
  position: fixed;
  top: 60px;
  padding: 0 !important;
  height: calc(100% - 60px) !important;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  overflow: hidden;
  z-index: 1;
}
.content-area {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  overflow: hidden;
}

.result-area {
  width: 100%;
  flex: 1;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  overflow-x: hidden;
  overflow-y: scroll;
}
.btn-area {
  width: 100%;
  .btn-tip {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    color: #f0ad4e;
    span {
      margin-top: 3px;
    }
  }
  .btn-div {
    display: flex;
    justify-content: center;
    align-items: center;
    .font-size-16 {
      font-size: 16px;
    }
  }
}
</style>
