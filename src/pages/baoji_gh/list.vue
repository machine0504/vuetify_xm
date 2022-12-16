<template>
  <div class="bit-page-container">
    <!-- 内容区域 -->
    <div class="content-area pt-1 px-4 pb-3" ref="contentRef">
      <!-- 搜索区域 -->
      <div class="search-area" ref="searchRef">
        <div class="search-div">
          <div class="r">
            <bit-select style="flex:1" label="查询类型" :items="types" item-text="label" item-value="value" v-model="type"></bit-select>
            <template>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="getList">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                查询
              </v-btn>
              <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="reset">
                <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
                重置
              </v-btn>
            </template>
          </div>
        </div>
      </div>
      <!-- 结果区域 -->
      <div class="result-area" ref="resultRef">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goDetail(item)">
              详情
            </v-btn>
          </template>
        </v-data-table>
        <v-bottom-navigation v-model="zt" @change="getList" fixed color="blue lighten-1">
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
    </div>
  </div>
</template>
<script>
import axios from 'axios'
export default {
  name: 'hztable',
  mounted() {
    this.getList()
  },
  data() {
    return {
      types: [{
        label: '自来水',
        value: 'water'
      },
      {
        label: '电',
        value: 'electricity'
      },
      {
        label: '天然气',
        value: 'gas'
      },
      {
        label: '暖气',
        value: 'heating'
      }],
      zt: 0,
      headers: [{ text: '业务编号', align: 'center', value: 'ywbh' },
      { text: '意见内容', align: 'center', value: 'yjnr' },
      { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }],
      type: '',
      listData: [],
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 10, //每页显示多少
      },
    }
  },
  methods: {
    getList() {
      // this.$http.post('/adiAllPost/yth-ldgh-ywlb', {
      //   type: this.type,
      //   finish: this.zt == 1 ? true : false,
      //   pageNum: this.tablePageData.currPageNo,
      //   pageSize: this.tablePageData.pageSize,
      // }).then(res => {
      //   this.listData = res.data
      // })
      axios.get('http://113.200.250.16:30003/adi/bitapi/yth-ldgh-ywlb', {
        params: {
          type: this.type,
          finish: this.zt == 1 ? true : false,
          pageNum: this.tablePageData.currPageNo,
          pageSize: this.tablePageData.pageSize,
        }
      }).then(res => {
        console.log(res)
        this.listData = res.data.data.data
      })
    },
    reset() {
      this.type = 'water'
      this.tablePageData = {
        currPageNo: 1,
        pageSize: 10,
        total: 0
      }
      this.getList()
    },
    goDetail(item) {
      this.$router.push(`/baoji_gh_detail?ywbh=${item.ywbh}&type=${this.type}`)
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