<template>
  <div class="bit-page-container">
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 搜索区域 -->
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r">
            <template>
              <bit-date label="备案起始时间" v-model="startTime" clearable :today="false"></bit-date>
              <bit-date label="备案终止时间" v-model="endTime" clearable :today="false"></bit-date>
              <bit-input label="坐落" v-model="zl" clearable></bit-input>
            </template>
            <template>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                搜索
              </v-btn>
              <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="download()">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-check</v-icon>
                保存
              </v-btn>
            </template>
          </div>
        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :mobile-breakpoint="959" fixed-header disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,25,30,-1]}" :page.sync="tablePageData.currPageNo" :items-per-page.sync="tablePageData.pageSize" @update:items-per-page="changeItemPerPage" @update:page="changePageNum">
          <!-- 操作 -->
          <template v-slot:item.input=" { item }">
            <span style="width: 0 !important;"></span>
            <bit-input v-model="item.BDCDYDM" clearable :rules="formrules.bdcdydmrules" maxlength="28"></bit-input>
          </template>
          <!-- 未获取到或匹配到数据 -->
          <template v-slot:no-data>
            <bit-empty tip=""></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip=""></bit-empty>
          </template>
          <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
            {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
          </template>
        </v-data-table>
      </div>
    </div>
  </div>
</template>

<script>
import unit_matching from './unit_matching.js';
export default {
  name: 'unit_matching',
  inject: ['refreshCurrentPageFn', 'hiddenLoadFn'],
  data() {
    return {
      startTime: "",
      endTime: "",
      zl: "",
      lcArr: ['申请', '受理', '交款', '审批'],//1申请-2受理-3支付-4审批-5簿记-6出证-7归档-8办结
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
      headers: [],
      listData: [],
      formrules: {
        bdcdydmrules: [(v) => /^\d{28}$/.test(v) || "不动产单元号格式不正确"]
      },
    };
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`备案起始时间不能晚于备案终止时间!`, [{ text: '知道了' }]);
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
            this.$confirm(`备案终止时间不能早于备案起始时间!`, [{ text: '知道了' }]);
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
    // this.startTime = this.$bit.bitDateFormat(new Date()).slice(0, 10)
    // this.endTime = this.$bit.bitDateFormat(new Date()).slice(0, 10)
    await unit_matching.init(this)
  },
  methods: {
    //上拉加载
    async pullLoadingFn() {
      if (!this.listLoad) {
        await document.activeElement.blur();
        await this.$loading.show()
        this.listLoad = true;
        this.tablePageData.currPageNo++;
        await unit_matching.getListDataFn();
      }
    },
    async changeItemPerPage(val) {
      this.tablePageData.pageSize = val === -1 ? this.itemsTotal : val;
      this.pageNo = 1
      await unit_matching.getListDataFn();
    },
    async changePageNum(val) {
      this.tablePageData.currPageNo = val
      await unit_matching.getListDataFn();

    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await unit_matching.getListDataFn();
    },
    //下载
    async download() {
      let list = this.listData.map(item => {
        return {
          'fwbm': item.FWBM,
          'bdcdyh': item.BDCDYDM
        }
      }).filter(item1 => { return item1.bdcdyh })
      if (list.some(item => item.bdcdyh.length != 28)) {
        this.$message.error(`有不动产单元号格式不正确!`);
        return
      }
      await this.$loading.show();
      await this.$api.postAdi(`bit-bdcdyh-relation-u`, {
        ktt_fw_h: list
      }).then(async res => {
        if (res) {
          this.$message.success(`保存成功`);
          await this.$loading.hide();
          await unit_matching.init(this)
        } else {
          this.$message.error(`保存失败`);
        }
      }).catch(async err => {
        await this.$loading.hide();
      })
    }
  }
};
</script>

<style lang="scss" src="./unit_matching.scss" scoped>
.flex {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
