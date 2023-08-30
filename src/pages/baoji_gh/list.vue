<template>
  <div class="bit-page-container">
    <!-- 搜索区域 -->
    <div class="search-area" ref="searchRef">
      <div class="search-div">
        <div class="r">
          <template>
            <v-col class="py-0" cols="12" sm="6" lg="4">
              <bit-input label="业务编号" v-model="ywbh" clearable></bit-input>
            </v-col>
            <v-col class="py-0" cols="12" sm="6" lg="4">
              <bit-input label="户号" v-model="lzh" clearable></bit-input>
            </v-col>
            <v-col class="py-0" cols="12" sm="6" lg="4">
              <bit-input label="坐落" v-model="zl" clearable></bit-input>
            </v-col>
            <v-col class="py-0" cols="12" sm="6" lg="4">
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="search">
                搜索
              </v-btn>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="reset1">
                重置
              </v-btn>
            </v-col>
          </template>
        </div>
      </div>
    </div>
    <!-- 内容区域 -->
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :height="resultRefH-1" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort v-tablePullLoading:[listLoad]="pullLoadingFn">
          <template v-slot:item.yjnr="{ item }">
            <span v-if="item.status!='success'">{{item.yjnr}}</span>
          </template>
          <template v-slot:item.btns="{ item }">
            <v-btn v-if="zt==1&&item.status=='success'" class="mb-1 ml-2 mt-1" color="success">
              过户成功
            </v-btn>
            <v-btn v-if="zt==1&&item.status!='success'" class="mb-1 ml-2 mt-1" color="red">
              <span style="color:#fff;">过户失败</span>
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goDetail(item)">
              详情
            </v-btn>
          </template>
        </v-data-table>
      </div>
    </div>
    <v-bottom-navigation v-model="zt" @change="reset1" fixed color="blue lighten-1">
      <v-btn>
        <span>未完成</span>
        <v-icon>mdi-clipboard-arrow-right</v-icon>
      </v-btn>
      <v-btn>
        <span>已完成</span>
        <v-icon>mdi-clipboard-check</v-icon>
      </v-btn>
    </v-bottom-navigation>
  </div>
</template>
<script>
import axios from 'axios'
export default {
  name: 'hztable',
  mounted() {
    if (this.grInfo.dwinfo.dwlb.indexOf('自来水单位') != -1) {
      this.type = 'water'
    } else if (this.grInfo.dwinfo.dwlb.indexOf('暖气单位') != -1) {
      this.type = 'heating'
    } else if (this.grInfo.dwinfo.dwlb.indexOf('燃气单位') != -1) {
      this.type = 'gas'
    } else if (this.grInfo.dwinfo.dwlb.indexOf('电力单位') != -1) {
      this.type = 'electricity'
    }
    let size = Math.ceil(window.innerHeight / 50) + 2;
    console.log('pagesize', size);
    this.tablePageData.pageSize = size > 5 ? size : 5;
    this.getList()
    let timer = setTimeout(() => {
      clearTimeout(timer);
      this.pageSetAreaHeightFn();
    }, 0)
  },
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      zt: 0,
      type: '',
      headers: [{ text: '业务编号', align: 'center', value: 'ywbh' },
      { text: '户号', align: 'center', value: 'lzh' },
      { text: '房产坐落', align: 'center', value: 'zl' },
      { text: '意见内容', align: 'center', value: 'yjnr' },
      { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }],
      listData: [],
      resultRefH: 0,
      listLoad: false,
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 10, //每页显示多少
      },
      ywbh: '',
      lzh: '',
      zl: '',
    }
  },
  methods: {
    //页面区域高度设置
    pageSetAreaHeightFn: function () {
      let scrollRefH = this.$refs.scrollRef ? this.$refs.scrollRef.offsetHeight : 0,
        tipRefH = this.$refs.tipRef ? this.$refs.tipRef.offsetHeight : 0,
        searchRefH = this.$refs.searchRef ? this.$refs.searchRef.offsetHeight : 0,
        switchRefH = this.$refs.switchRef ? this.$refs.switchRef.offsetHeight : 0,
        btnRef = this.$refs.btnRef ? this.$refs.btnRef.offsetHeight : 0;
      this.$refs.resultRef.style.height = `calc(100% - ${scrollRefH}px)`;
      this.$refs.contentRef.style.height = `calc(100% - ${scrollRefH + tipRefH + searchRefH + switchRefH + btnRef}px)`;
      this.resultRefH = this.$refs.resultRef.offsetHeight;
      if (this.$bit.deviceType === 'PC') {
        try {
          this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `calc(100% + 17px)`;
        } catch (e) { }
      } else {
        try {
          this.$refs.bitTable2Ref.$el.querySelector('.v-data-table__wrapper').style.width = `100%`;
        } catch (e) { }
      }
    },
    // 上拉加载
    async pullLoadingFn() {
      if (!this.listLoad) {
        await document.activeElement.blur();
        this.listLoad = true;
        await this.$loading.show()
        this.tablePageData.currPageNo++;
        await this.getList();
      }
    },
    search() {
      this.listData = []
      this.tablePageData.currPageNo = 1
      this.getList()
    },
    reset1() {
      console.log('reset')
      this.lzh = ''
      this.zl = ''
      this.ywbh = ''
      this.tablePageData.currPageNo = 1
      this.listData = []
      this.getList()
    },
    getList() {
      this.$loading.show()
      this.$http.post('/adiAllPost/yth-ldgh-ywlb', {
        type: this.type,
        finish: this.zt == 1 ? true : false,
        pageNum: this.tablePageData.currPageNo,
        pageSize: this.tablePageData.pageSize,
        lzh: this.lzh,
        ywbh: this.ywbh,
        zl: this.zl,
        dwName:this.grInfo.grqch,
        dwZjhm:this.grInfo.zjhm
      }).then(res => {
        console.log(res)
        if (this.listData.length == 0) {
          this.listLoad = false;
          this.listData = res.data
          this.$loading.hide()
        } else {
          this.listLoad = false;
          this.listData = [...this.listData, ...res.data]
          this.$loading.hide()
        }
      })
    },
    goDetail(item) {
      this.$router.push(`/baoji_gh_detail?ywbh=${item.ywbh}&type=${this.type}&isFinished=${this.zt == 1 ? true : false}`)
    }
  },
}
</script>

<style lang="scss" scoped>
@media screen and (min-width: 1264px) {
  .hanzhong {
    width: calc(100% - 256px) !important;
  }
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
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  overflow: hidden;
}
.tip-area {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  .tip-div {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    span {
      text-align: center;
    }
  }
}
.search-area {
  width: 100%;
}
.switch-area {
  width: 100%;
  .switch-div {
    display: flex;
    justify-content: flex-end;
  }
}
.result-area {
  width: 100%;
  flex: 1;
  box-sizing: border-box;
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
.bit-gq {
  position: relative;
  margin-right: 32px;
  margin-left: 10px;
  display: inline-block;
  .gq {
    color: #ff5252 !important;
  }
  .bit-jb {
    position: absolute;
    top: -5px;
    right: -32px;
    font-size: 12px;
    letter-spacing: 0;
    white-space: nowrap;
    background-color: #ff5252 !important;
    color: #fff !important;
    display: inline-block;
    padding: 0px 3px;
    border-top-left-radius: 4px;
    border-bottom-right-radius: 4px;
  }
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
      .search-btn {
        position: fixed;
        top: 68px;
        right: 0% !important;
        margin-right: calc(10% + 44px);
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
::v-deep .v-data-table__wrapper {
  padding-bottom: 70px;
}
</style>