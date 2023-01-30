<template>
  <div class='yewu-box'>
    <template>
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r">
            <template>
              <bit-input class="search-input" v-model="searchData" auto-grow placeholder="请输入..." clearable></bit-input>
            </template>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click='searchDataFn'>
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click='toReport'>
              报表统计
            </v-btn>
          </div>
        </div>
      </div>
    </template>
    <!-- 业务处理 -->
    <bit-title :title="titletext">
      <template slot="btn">
        <v-btn depressed text color="primary" @click="searchFn">
          <v-icon size="18">mdi-refresh</v-icon>
          <span style="line-height: 20px;">刷新</span>
        </v-btn>
      </template>
    </bit-title>

    <div class='table-div' v-pullLoading:[listLoad]="pullLoadingFn">
      <v-card class="mb-6 orange lighten-5" v-for="(item,index) in yewuItems" :key="index">
        <v-card-text class="py-0">
          <v-row>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="业务编号" v-model="item.ywbh" disabled></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="买卖合同号" v-model="item.htbh" disabled></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="房屋坐落" v-model="item.zl" disabled></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="监管金额" v-model="item.jgje" disabled></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="子账号余额" v-model="item.zzhye" disabled suffix="元"></bit-input>
            </v-col>
            <v-col cols="12" sm="12" md="6" lg="4">
              <bit-input auto-grow label="合同状态" v-model="item.htzt" disabled></bit-input>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions class="d-flex justify-space-around">
          <v-btn color="primary" v-if="versionType.indexOf('北海') == -1" @click="detail(item)">进出账明细</v-btn>
          <v-btn color="primary" @click="refund(item)" v-if="zt!=1&&versionType.indexOf('盐城') == -1&&versionType.indexOf('北海') == -1">退款给买方</v-btn>
          <v-btn color="primary" @click="transferFund(item)" v-if="zt!=1&&versionType.indexOf('盐城') == -1&&versionType.indexOf('北海') == -1">划款给卖方</v-btn>
        </v-card-actions>
      </v-card>

      <!-- 明细 -->

    </div>
    <v-bottom-navigation v-model="zt" @change="searchFn()" fixed color="blue lighten-1">
      <v-btn>
        <span>监管进行中</span>
        <v-icon>mdi-clipboard-arrow-right</v-icon>
      </v-btn>
      <v-btn>
        <span>监管已完成</span>
        <v-icon>mdi-clipboard-check</v-icon>
      </v-btn>
    </v-bottom-navigation>
  </div>
</template>

<script>
export default {
  name: 'fund_supervision',
  data: () => ({
    versionType: window.baseConfig.versionType,
    zt: 0,
    yewuItems: [],
    searchData: "",
    pageInfo: {
      currPageNo: 1,
      pageSize: 20,
    },
    titletext: '业务处理',
    listLoad: false,
    yhmc: ''
  }),
  created() {
    this.searchFn()
  },
  methods: {
    // 初始化
    async searchFn() {
      this.$loading.show()
      let esobj = {
        currPageNo: 1,
        pageSize: 20,
        zjjgzt: this.zt == 1 ? '已完成' : '进行中',
        xtmc: "交易",
        sjywmc: ["存量房转移（买卖）", "存量房买卖抵(买卖)"],
        query: ''
      }
      this.$http.post('/bms/search/pageSearch', esobj).then(res => {
        this.$loading.hide()
        this.yewuItems = res.rows
      })
    },
    // 搜索
    searchDataFn() {
      this.$loading.show()
      this.pageInfo = {
        currPageNo: 1,
        pageSize: 20,
      }
      this.$http.post('/bms/search/pageSearch', { ...this.pageInfo, query: this.searchData, zjjgzt: this.zt == 1 ? '已完成' : '进行中', xtmc: "交易", sjywmc: ["存量房转移（买卖）", "存量房买卖抵(买卖)"] }).then(res => {
        this.$loading.hide()
        if (this.pageInfo.currPageNo == 1) {
          this.yewuItems = res.rows
        } else {
          this.yewuItems = [...this.yewuItems, res.rows]
        }
      })
    },
    toReport() {
      this.$router.push('/report_menu_clf')
    },
    // 滚动时列表查询
    pullLoadingFn() {
      this.$loading.show()
      if (!this.listLoad) {
        this.listLoad = true
        this.pageInfo.currPageNo = this.pageInfo.currPageNo + 1
        this.$http.post('/bms/search/pageSearch', { ...this.pageInfo, query: this.searchData, zjjgzt: this.zt == 1 ? '已完成' : '进行中', xtmc: "交易", sjywmc: ["存量房转移（买卖）", "存量房买卖抵(买卖)"] }).then(res => {
          this.$loading.hide()
          this.listLoad = false
          if (res.rows.length < 20) {
            this.$message.error('已无更多数据')
          }
          if (this.pageInfo.currPageNo == 1) {
            this.yewuItems = res.rows
          } else {
            this.yewuItems = [...this.yewuItems, ...res.rows]
          }
        })
      }
    },
    // 明细
    async detail(item) {
      this.$router.push(`/fund_supervision_detail?ywbh=${item.ywbh}`)
    },
    // 划款
    transferFund(item) {
      this.$confirm('是否确认划款给卖方？', [
        {
          text: '取消'
        },
        {
          text: '确认',
          onPress: async () => {
            this.$loading.show()
            await this.$http.post('/clfzjjg/doXnzzhZjhz', {
              jylx: '02',
              ywbh: item.ywbh,
              hjVersion: this.versionType
            }).then(async res => {
              await this.$loading.hide();
              await this.$confirm('划款成功!', [{ text: '知道了' }]);
            }).catch(async err => {
              await this.$loading.hide();
            })
          }
        }
      ])
    },
    // 退款
    refund(item) {
      this.$confirm('是否确认退款给买方？', [
        {
          text: '取消'
        },
        {
          text: '确认',
          onPress: async () => {
            this.$loading.show()
            await this.$http.post('/clfzjjg/doXnzzhZjhz', {
              jylx: '03',
              ywbh: item.ywbh,
              hjVersion: this.versionType
            }).then(async res => {
              await this.$loading.hide();
              await this.$confirm('退款成功!', [{ text: '知道了' }]);
            }).catch(async err => {
              await this.$loading.hide();
            })
          }
        }
      ])
    }
  }
}
</script>

<style lang="scss" scoped>
.yewu-box {
  display: flex;
  padding: 10px 10px;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
}
.table-div {
  width: 100%;
  overflow: hidden;
  overflow-y: scroll;
  padding-bottom: 40px;
}
.table-div::-webkit-scrollbar {
  display: none;
}
@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    margin-top: 6px;
    .r {
      width: 80%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      margin-bottom: 10px;
      .search-input {
        flex: 2;
        margin-right: 20px;
      }
    }
  }
}
@media screen and (max-width: 959px) {
  .search-div {
    margin-top: 6px;
    .r {
      text-align: right;
    }
  }
}
</style>
