<template>
  <div class="bit-page-container">
    <div class="search-div">
      <v-row class="pa-0 ma-0">
        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
          <bit-input v-model="grqch" auto-grow label="抵押人"></bit-input>
        </v-col>
        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
          <bit-input v-model="zjhm" auto-grow label="抵押人证件号码"></bit-input>
        </v-col>
        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
          <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getList">
            查询
          </v-btn>
        </v-col>
      </v-row>
    </div>
    <v-data-table v-if="show" class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" no-data-text="未查询到任何抵押信息" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
    </v-data-table>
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
      headers: [],
      grqch: '',
      zjhm: '',
      listData: [],
    };
  },
  async mounted() {
    this.init()
  },

  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      await this.listTypeFn();
    },
    listTypeFn() {
      this.headers = [
        { text: '不动产登记证明号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'bdcdjzmh', },
        { text: '房屋坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'fwzl' },
        { text: '抵押人', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dyrqc' },
        { text: '抵押权人', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dyqrqc' },
        { text: '抵押方式', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dyfs' },
        // { text: '当前抵押顺位', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dqdysw' },
        { text: '被担保主债权数额（抵押金额）', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'bdbzzqse' },
        { text: '抵押起始时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dyqssj' },
        { text: '抵押结束时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dyjssj' },
        { text: '登记时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'djsj' },
        { text: '查询时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cxsj' },
      ]
    },
    async getList(callback) {
      if (!this.grqch) {
        this.$message.warning('请输入抵押人！')
        return
      }
      if (!this.zjhm) {
        this.$message.warning('请输入抵押人证件号码！')
        return
      }
      await this.$loading.show();
      this.$http.post("/myhouse/business/house/yhcxdyq", {
        grqch: this.grqch,
        zjhm: this.zjhm,
        yhdwqc: this.grInfo.dwinfo.dwqch,
        yhzjhm: this.grInfo.dwinfo.zjhm,
      }).then(async res => {
        this.listData = res;
        this.show = true
        this.$loading.hide();
      })
    }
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
