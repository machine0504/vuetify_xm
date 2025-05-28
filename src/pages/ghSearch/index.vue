<template>
  <div>
    <!-- 内容区域 -->
    <div class="search-div" ref="searchDiv">
      <div class="r">
        <v-row>
          <v-col cols="12" sm="12" md="6" lg="4">
            <bit-date label="开始时间" v-model="startTime" :today="false" :clearble="false"></bit-date>
          </v-col>
          <v-col cols="12" sm="12" md="6" lg="4">
            <bit-date label="结束时间" v-model="endTime" :today="true" :clearble="false"></bit-date>
          </v-col>
          <v-col cols="12" sm="12" md="6" lg="4">
            <!-- <v-autocomplete label="费用类别" multiple style="margin-top:6px;" v-model="type" :items="typeList" item-text="name" item-value="typeValue" dense chips no-data-text='搜索不到相关数据'></v-autocomplete> -->
            <bit-select :noDefault='true' label="费用类别" v-model="type" item-text="name" item-value="typeValue" :items="typeList"></bit-select>
          </v-col>
        </v-row>
        <v-btn @click='getList' class="mb-1 ml-2 mt-1" color="primary">
          查询
        </v-btn>
        <v-btn @click='exportExcel' class="mb-1 ml-2 mt-1" color="primary">
          导出
        </v-btn>
      </div>
    </div>
    <!-- 结果区域 -->
    <div class="result-area" ref="resultRef">
      <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <!-- 现权利人列 -->
        <template v-slot:item.newname="{ item }">
          <span v-if="$store.getters['desensitize/isShowAll']">{{ item.newname }}</span>
          <span v-else>{{ $desensitize.name(item.newname) }}</span>
        </template>
        <template v-slot:item.newName="{ item }">
          <span v-if="$store.getters['desensitize/isShowAll']">{{ item.newName }}</span>
          <span v-else>{{ $desensitize.name(item.newName) }}</span>
        </template>
        <!-- 原权利人列 -->
        <template v-slot:item.oldname="{ item }">
          <span v-if="$store.getters['desensitize/isShowAll']">{{ item.oldname }}</span>
          <span v-else>{{ $desensitize.name(item.oldname) }}</span>
        </template>
        <template v-slot:item.watName="{ item }">
          <span v-if="$store.getters['desensitize/isShowAll']">{{ item.watName }}</span>
          <span v-else>{{ $desensitize.name(item.watName) }}</span>
        </template>
      </v-data-table>
      <bit-pagenation :total="tablePageData.total" :pageSize="tablePageData.pageSize" :currentPage="tablePageData.currPageNo" @sizeChange="handleSizeChange" @currentPageChange="handleCurrentPageChange"></bit-pagenation>
    </div>
  </div>
</template>
<script>
export default {
  name: 'hztable',
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      enable: '',
      startTime: '',
      endTime: '',
      type: '',
      typeList: ['全部', '水费', '电费', '气费', '收视费', '暖气费'],
      headers: [
        { text: '业务编号', align: 'center', value: 'ywbh' },
        { text: '坐落', align: 'center', value: 'zl' },
        { text: '现权利人', align: 'center', value: 'newname'},
        { text: '原权利人', align: 'center', value: 'oldname'},
        { text: '费用类别', align: 'center', value: 'type' },
        { text: '户号', align: 'center', value: 'lzh' },
        { text: '过户状态', align: 'center', value: 'statu' },
      ],
      listData: [],
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 10, //每页显示多少
        total: 0 //总数
      },
    }
  },
  mounted() {
    this.getEable()
    this.getType()
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$message.error(`开始时间不能晚于结束时间!`);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$message.error(`结束时间不能早于开始时间!`);
          })
        }
      }
    }
  },
  methods: {
    getEable() {
      this.$http
        .post(`/adiAllPost/yth-ldgh-isEable`, {})
        .then((res) => {
          this.enable = res.enable
        })
    },
    getType() {
      this.$http
        .post(`/adiAllPost/yth-ldgh-typeList`, {})
        .then((res) => {
          if (res && res.typeList) {
            this.typeList = res.typeList
          }
        })
    },
    getList() {
      if (this.type == '全部') {
        this.headers = [
          { text: '业务编号', align: 'center', value: 'ywbh' },
          { text: '坐落', align: 'center', value: 'zl' },
          { text: '现权利人', align: 'center', value: 'newName'},
          { text: '原权利人', align: 'center', value: 'watName'},
          { text: '水户号', align: 'center', value: 'watLzh' },
          { text: '水过户状态', align: 'center', value: 'watStatus' },
          { text: '电户号', align: 'center', value: 'eleLzh' },
          { text: '电过户状态', align: 'center', value: 'eleStatus' },
          { text: '气户号', align: 'center', value: 'gasLzh' },
          { text: '气过户状态', align: 'center', value: 'gasStatus' },
        ]
      } else {
        this.headers = [
          { text: '业务编号', align: 'center', value: 'ywbh' },
          { text: '坐落', align: 'center', value: 'zl' },
          { text: '现权利人', align: 'center', value: 'newname'},
          { text: '原权利人', align: 'center', value: 'oldname'},
          { text: '费用类别', align: 'center', value: 'type' },
          { text: '户号', align: 'center', value: 'lzh' },
          { text: '过户状态', align: 'center', value: 'statu' },
        ]
      }
      if (!this.enable) {
        this.$message.error('暂无过户业务')
        return
      }
      if (this.type == '') {
        this.$message.error('请选择费用类别')
        return
      }
      this.$http.post('adiAllPost/yth-ldgh-ghlb', {
        "cateList": this.type,
        "typeList": this.type,
        "startTime": this.startTime ? this.startTime.replace('-', '').replace('-', '') + '00000' : '1970010100000',
        "endTime": this.endTime.replace('-', '').replace('-', '') + '99999',
        "pageNum": this.tablePageData.currPageNo,  //默认1
        "pageSize": this.tablePageData.pageSize   //默认 10
      }).then(res => {
        if (res && res.data) {
          this.listData = res.data
          this.tablePageData.total = res.count
        }
      })
    },
    handleSizeChange(val) {
      this.tablePageData.pageSize = val
      this.tablePageData.currPageNo = 1
      this.getList()
    },
    handleCurrentPageChange(val) {
      this.tablePageData.currPageNo = val
      this.getList()
    },
    //导出
    exportExcel() {
      if (!this.enable) {
        this.$message.error('暂无过户业务')
        return
      }
      if (this.type.length == 0) {
        this.$message.error('请选择费用类别')
        return
      }
      let allurl;
      if (this.type == "全部") {
        allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1303_startTime:${this.startTime ? this.startTime.replace('-', '').replace('-', '') + '00000' : '1970010100000'}_endTime:${this.endTime.replace('-', '').replace('-', '') + '99999'}`
      } else {
        allurl = `${window.baseConfig.baseUrl.replace("ii/#", "ii-ui")}/export/downloadTableFile?parameter=1302_cateList:${this.type}_typeList:${this.type}_startTime:${this.startTime ? this.startTime.replace('-', '').replace('-', '') + '00000' : '1970010100000'}_endTime:${this.endTime.replace('-', '').replace('-', '') + '99999'}`
      }
      console.log(allurl)
      window.open(allurl);
    },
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