<template>
  <div class="bit-page-container" v-if="show">
    <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" no-data-text="未查询到任何评价" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
      <template v-slot:item.wt="{ item }">
        <span>{{item.wt? item.wt.length>20? item.wt.slice(0,30)+'...':item.wt:''}}</span>
      </template>
      <template v-slot:item.pjsj="{ item }">
        <span>{{item.pjsj.slice(0,10)}}</span>
      </template>
      <template v-slot:item.btns="{ item }">
        <v-btn v-if="!canEdit()" class="mb-1 ml-2 mt-1" color="primary" @click="showDetail(item)">
          查看详情
        </v-btn>
        <v-btn v-if="canEdit()" class="mb-1 ml-2 mt-1" color="primary" @click="showDetail(item)">
          修改评价
        </v-btn>
      </template>
    </v-data-table>
    <v-dialog v-model="dialog" max-width="960">
      <v-card outlined max-width="960" width="100%">
        <v-card-title>服务项评价</v-card-title>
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
              <bit-select disabled label="评价服务" v-model="currentItem.ywdyxh" :items="ywlc" itemText="hdmc" itemValue="ywxh"></bit-select>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
              <bit-input disabled label="评价对象" v-model="currentItem.wtfl"></bit-input>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
      <v-card outlined max-width="960" width="100%">
        <v-card-title>评价打分</v-card-title>
        <v-card-text class="pa-1 pb-3">
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: space-between;align-items: center;flex-wrap: nowrap;">
              <div style="display: flex;justify-content: flex-start;align-items: center;flex-wrap: nowrap;line-height: 80px;">
                <p style="font-size: 16px;margin: 0;white-space: nowrap;">满意度 : </p>
                <v-rating class="bit-rating" :readonly="!canEdit()" v-model="currentItem.rating" length="5" color="orange lighten-1" background-color="grey lighten-1" large></v-rating>
              </div>
              <span style="font-size: 14px;margin: 0;white-space: nowrap;display: inline-block;margin-top: 4px;opacity: .7;">{{pjTransform(currentItem.rating)}}</span>
            </v-col>
          </v-row>
          <v-row class="pa-0 ma-0" v-if="pjItems[currentItem.rating]">
            <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12">
              <p>请在下方选择您觉得<span style="color:red">{{pjTransform(currentItem.rating)}}</span>的地方</p>
              <template v-for="(item,index) in pjItems[currentItem.rating]">
                <div :key="'checkbox_' + index" class="checkbox">
                  <span>{{item}}</span>
                  <v-checkbox :key="'checkbox_' + index" v-model="currentItem.wtyy" :disabled="!canEdit()" :value="item" style="margin-left:20px"></v-checkbox>
                </div>
              </template>
            </v-col>
          </v-row>
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12">
              <p style="font-size: 16px;">其他意见 : </p>
              <v-textarea solo label="填写意见以便提供更好的服务" v-model="currentItem.wt" rows="10" auto-grow :disabled="!canEdit()"></v-textarea>
            </v-col>
          </v-row>
          <v-row class="pa-0 ma-0" v-if="canEdit()">
            <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12">
              <v-btn class="mb-1 mx-1 mt-1 font-size-16" style="float:right" color="primary" large @click="submitPjFn">
                保存
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>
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
      headers: [],
      listData: [],
      dialog: '',
      currentItem: {},
      ywlc: [],
      jbxx: {},
      pjItems: [],
      count: 0
    };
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
  watch: {
    'currentItem.rating'() {
      if(!this.dialog){
        return
      }
      if (this.count > 0) {
        console.log(111)
        this.currentItem.wtyy = []
      }
      this.count++
    },
    dialog(val) {
      if (!val) {
        this.count = 0
        this.currentItem = {}
      }
    },
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      await this.getItems()
      await this.listTypeFn();
      await this.getYwdyFn(async () => {
        await this.getYwlcFn(async () => {
          await this.getList(async () => {
            this.show = true
            this.$loading.hide();
          })
        })
      })
    },
    listTypeFn() {
      this.headers = [
        { text: '评价服务', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc', },
        { text: '评价', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'pj' },
        { text: '评价时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'pjsj' },
        { text: '其他意见', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wt' },
        { text: '评价人', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'txrqch' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getItems() {
      await this.$http.get("/dictionary/getDic/pjxm_fcmy").then((res) => {
        this.pjItems[5] = res.map(item => item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_my").then((res) => {
        this.pjItems[4] = res.map(item => item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_jbmy").then((res) => {
        this.pjItems[3] = res.map(item => item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_bmy").then((res) => {
        this.pjItems[2] = res.map(item => item.dicvalue);
      });
      await this.$http.get("/dictionary/getDic/pjxm_fcbmy").then((res) => {
        this.pjItems[1] = res.map(item => item.dicvalue);
      });
    },
    async getList(callback) {
      await this.$loading.show();
      this.$http.post("/wyd/getEvaluation", {
        ywbh: this.ywbh
      }).then(async res => {
        this.listData = res;
        if (callback) {
          callback();
        }
      })
    },
    showDetail(item) {
      this.currentItem = { ...item, rating: this.pjTransform(item.pj), wtyy: item.wtyy.split(',') }
      this.dialog = true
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
        }
        this.ywlc = [...res.ywlc];
        if (callback) {
          callback();
        }
      });
    },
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
        ywbh: this.currentItem.ywbh,
        ywdyxh: this.currentItem.ywdyxh,
        wt: this.currentItem.wt,
        pj: this.pjTransform(this.currentItem.rating),
        wtyy: this.currentItem.wtyy.join(','),
        wtfl: this.currentItem.wtfl
      }
      await this.$http.post('/wyd/saveEvaluation', { pjxx: [postData] }, { bitload: false }).then(async res => {
        this.dialog = false
        await this.getList();
        await this.$loading.hide();
        await this.$message.success('保存成功');
      });
    },
    canEdit() {
      if (this.grInfo.dqdwlb.indexOf('住建') != -1 ||
        this.grInfo.dqdwlb.indexOf('资规局') != -1 ||
        this.grInfo.dqdwlb.indexOf('行政审批局') != -1 ||
        this.grInfo.dqdwlb.indexOf('税务局') != -1 ||
        this.grInfo.dqdwlb.indexOf('公积金中心') != -1) {
        return false
      } else {
        return true
      }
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
  justify-content: center;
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
