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
        <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="showDetail(item)">
          查看详情
        </v-btn>
      </template>
    </v-data-table>
    <v-dialog v-model="dialog" max-width="960">
      <v-card outlined max-width="960" width="100%">
        <v-card-text class="pa-1 pb-3 pt-5">
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
              <bit-input disabled label="业务编号" v-model="ywbh"></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="6" md="6" lg="6">
              <bit-select label="步骤" disabled v-model="currentItem.ywdyxh" :items="ywlc" itemText="hdmc" itemValue="ywxh"></bit-select>
            </v-col>
          </v-row>
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12" style="display: flex;justify-content: space-between;align-items: center;flex-wrap: nowrap;">
              <div style="display: flex;justify-content: flex-start;align-items: center;flex-wrap: nowrap;line-height: 80px;">
                <p style="font-size: 16px;margin: 0;white-space: nowrap;">满意度 : </p>
                <v-rating class="bit-rating" :value="pjTransform(currentItem.pj)" disabled length="4" color="orange lighten-1" background-color="grey lighten-1" large></v-rating>
              </div>
              <span style="font-size: 14px;margin: 0;white-space: nowrap;display: inline-block;margin-top: 4px;opacity: .7;">{{currentItem.pj}}</span>
            </v-col>
          </v-row>
          <v-row class="pa-0 ma-0">
            <v-col class="pa-0 px-3" cols="12" sm="12" md="12" lg="12">
              <p style="font-size: 16px;">评价描述 : </p>
              <v-textarea solo label="填写评价描述以便提供更好的服务" v-model="currentItem.wt" rows="10" auto-grow disabled></v-textarea>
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
      currentItem: '',
      ywlc: [],
      pjArr: []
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
    bz(nVal, oVal) {
      let index = this.pjArr.findIndex(v => v.ywdyxh == nVal);
      if (index > -1) {
        this.rating = this.pjTransform(this.pjArr[index].pj);
        this.content = this.pjArr[index].wt;
      }
      console.log(this.rating, this.content)
    }
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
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
        { text: '步骤', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hdmc', },
        { text: '评价', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'pj' },
        { text: '评价描述', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wt' },
        { text: '评价时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'pjsj' },
        { text: '评价人', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'txrqch' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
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
      this.currentItem = item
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
        this.ywlc = [...res.ywlc];
        this.ywlc.forEach(val => {
          this.pjArr.push({
            ywbh: this.ywbh,
            ywdyxh: val.ywxh,
            wt: '',
            pj: ''
          })
        })
        if (callback) {
          callback();
        }
      });
    },
    //评价转换
    pjTransform(pj) {
      switch (pj) {
        case 1:
          return '不满意'
          break;
        case 2:
          return '较满意'
          break;
        case 3:
          return '满意'
          break;
        case 4:
          return '很满意'
          break;
        case '不满意':
          return 1
          break;
        case '较满意':
          return 2
          break;
        case '满意':
          return 3
          break;
        case '很满意':
          return 4
          break;
      }
    },
  }
};
</script>

<style lang="scss" scoped>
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
