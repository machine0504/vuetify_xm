<template>
  <div>
    <!-- 内容区域 -->
    <div class="search-div" ref="searchDiv">
      <div class="r">
        <v-row>
          <v-col cols="12" sm="12" md="12" lg="12">
            <bit-input class="search-input" v-model="dwqch" auto-grow label="单位名称"></bit-input>
          </v-col>
        </v-row>
        <v-btn @click='getList' class="mb-1 ml-2 mt-1" color="primary">
          查询
        </v-btn>
      </div>
    </div>
    <!-- 结果区域 -->
    <v-expansion-panels :value="0" focusable>
      <v-expansion-panel v-for="(v,k,i) in listData" :key="i" active-class="" class="mb-5 blue lighten-5">
        <v-expansion-panel-header>
          <v-row dense float class="float-right">
            <span>{{k}}（<span style="color:red">{{listData[k].length}}</span>）</span>
          </v-row>
        </v-expansion-panel-header>
        <v-expansion-panel-content>
          <div class="result-area" ref="resultRef">
            <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="v" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
              <template v-slot:item.btns="{ item }">
                <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="userManage(item)">
                  用户管理
                </v-btn>
              </template>
            </v-data-table>
          </div>
        </v-expansion-panel-content>
      </v-expansion-panel>
    </v-expansion-panels>
  </div>
</template>
<script>
export default {
  name: 'hztable',
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      dwqch: '',
      headers: [
        { text: '单位全称', align: 'center', value: 'dwqch' },
        { text: '单位类别', align: 'center', value: 'dwlb' },
        { text: '单位序号', align: 'center', value: 'dwxh' },
        { text: '证件号码', align: 'center', value: 'zjhm' },
        { text: '证件类别', align: 'center', value: 'zjlb' },
        { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
      ],
      listData: [],
    }
  },
  methods: {
    getList() {
      this.$http.post('/v2/business/get/unit/batch', {
        "pageInfo": {
          "currPageNo": 1,
          "pageSize": 1000
        },
        "queryStr": this.dwqch
      }).then(res => {
        if (res && res.data) {
          this.listData = res.data
        }
      })
    },
    userManage(item) {
      this.$router.push('/userManage/user?dwxh=' + item.dwxh)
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