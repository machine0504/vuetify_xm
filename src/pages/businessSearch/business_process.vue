<template>
  <div class="bit-page-container" v-if="!isLoad">
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 搜索区域 -->
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r">
            <template>
              <bit-input label="业务号" v-model="ywh"></bit-input>
              <bit-input label="权利人" v-model="qlr"></bit-input>
              <bit-input label="义务人" v-model="ywr"></bit-input>
              <bit-input label="坐落" v-model="zl"></bit-input>
              <bit-input label="证件号" v-model="zjh"></bit-input>
              <bit-input label="业务类别" v-model="ywlb"></bit-input>
              <bit-date label="开始时间" v-model="startTime" clearable :today="false"></bit-date>
              <bit-date label="结束时间" v-model="endTime" clearable :today="false"></bit-date>
            </template>
            <div>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                查询
              </v-btn>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="resetFn">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-refresh</v-icon>
                重置
              </v-btn>
            </div>
          </div>
        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn">
          <!-- 操作 -->
          <!-- <template v-slot:item.btns="{ item }">
            <span style="width: 0 !important;"></span>
            <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="download(item)">
              下载
              <v-icon style="width: 10px; margin-top: 1.5px;margin-left:5px;">mdi-download</v-icon>
            </v-btn>
          </template> -->
          <!-- 未获取到或匹配到数据 -->
          <template v-slot:no-data>
            <bit-empty tip=""></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip=""></bit-empty>
          </template>
        </v-data-table>
      </div>
    </div>
  </div>
</template>

<script>
import businessProcess from './business_process.js';
export default {
  name: 'businessProcess',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  data() {
    return {
      ywh: "",
      qlr: "",
      ywr: "",
      zl: "",
      zjh: "",
      ywlb: "",
      startTime: "",
      endTime: "",
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      isLoad: true,
      searchData: {},
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 20, //每页显示多少
        pageTotal: 0, //总页数
        total: 0 //总数
      },
      resultRefH: 0,
      listLoad: false,
      headers: [{
        text: "业务号", align: 'center', value: "业务号"
      },
      {
        text: "业务名称", align: 'center', value: "业务名称"
      },
      {
        text: "权利人", align: 'center', value: "权利人"
      },
      {
        text: "义务人", align: 'center', value: "义务人"
      },
      {
        text: "坐落", align: 'center', value: "坐落"
      },
      {
        text: "登簿状态", align: 'center', value: "登簿状态"
      },
      {
        text: "缴费状态", align: 'center', value: "缴费状态"
      },
      {
        text: "邮寄", align: 'center', value: "邮寄"
      },
      { text: '操作', align: 'center nowrap', value: 'btns', width: '120px' }],
      listData: [],
    };
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`开始时间不能晚于结束时间!`, [{ text: '知道了' }]);
          })
        } else if (new Date(this.endTime).getTime() - new Date(val).getTime() > 15552000000) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`时间跨度不能超过半年!`, [{ text: '知道了' }]);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`结束时间不能早于开始时间!`, [{ text: '知道了' }]);
          })
        } else if (new Date(val).getTime() - new Date(this.startTime).getTime() > 15552000000) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`时间跨度不能超过半年!`, [{ text: '知道了' }]);
          })
        }
      }
    }
  },
  created() { },
  async mounted() {
    this.startTime = this.$bit.bitDateFormat(new Date()).slice(0, 10)
    this.endTime = this.$bit.bitDateFormat(new Date()).slice(0, 10)
    await businessProcess.init(this, this.headers)
  },
  methods: {
    //上拉加载
    async pullLoadingFn() {
      if (!this.listLoad) {
        await document.activeElement.blur();
        await this.$loading.show()
        this.listLoad = true;
        this.tablePageData.currPageNo++;
        await businessProcess.getListDataFn();
      }
    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await businessProcess.getListDataFn();
    },
    //重置
    async resetFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.ywh = ""
      this.qlr = ""
      this.ywr = ""
      this.zl = ""
      this.zjh = ""
      this.ywlb = ""
      this.startTime = ""
      this.endTime = ""
      this.tablePageData.currPageNo = 1;
      await businessProcess.getListDataFn();
    },

    //下载
    async download(item) {
      // await this.$loading.show();

    }
  }
};
</script>

<style lang="scss" src="./data_view.scss" scoped>
.flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
