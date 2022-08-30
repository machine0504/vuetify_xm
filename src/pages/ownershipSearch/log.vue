<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-input class="search-input bdcdyh" label="查询编号" placeholder="请输入查询编号" v-model="ywbh"></bit-input>
        <bit-input class="search-input bdcdyh" label="查询人姓名" placeholder="请输入查询人姓名" v-model="sqrxm"></bit-input>
        <bit-input class="search-input bdcdyh" label="查询人身份证号" placeholder="请输入查询人身份证号" v-model="sqrzjhm"></bit-input>
        <bit-input class="search-input bdcdyh" label="操作人员" placeholder="请输入操作人员" v-model="shrmc"></bit-input>
        <!-- <bit-date :today="false" auto-grow date label="查询时间" placeholder="请选择日期" v-model="cxsj"></bit-date> -->
        <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="getList">
          查询
        </v-btn>
      </div>
    </div>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.cxsj="{ item }">
            <span>{{timeCheck(item.cxsj)}}</span>
          </template>
          <template v-slot:item.zjlj="{ item }">
            <a @click="download(item)">点击下载</a>
          </template>
        </v-data-table>
      </div>
    </template>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  name: 'list',
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      listData: [],
      ywbh: '',
      sqrxm: '',
      sqrzjhm: '',
      shrmc: '',
      cxsj: '',
    };
  },
  async mounted() {
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.listData = [];
      this.listTypeFn();
      this.getList()
    },
    listTypeFn() {
      this.headers = [
        { text: '查询编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
        { text: '姓名', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sqrxm' },
        { text: '身份证号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sqrzjhm' },
        { text: '操作人员', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'shrmc' },
        { text: '住宅套数', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zzts' },
        { text: '非住宅套数', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'fzzts' },
        { text: '查询结果', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zjlj' },
        { text: '查询时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cxsj' },
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/fwqsCxzm/fwqsdjxxcxtz", {
        ywbh: this.ywbh,
        sqrxm: this.sqrxm,
        sqrzjhm: this.sqrzjhm,
        shrmc: this.shrmc,
        cxsj: this.cxsj
      }).then(async res => {
        this.listData = res
        await this.$loading.hide();
      })
    },
    timeCheck(time) {
      var date = new Date(time).toJSON();
      var newDate = new Date(+new Date(date) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
      return newDate
    },
    async download(item) {
      let url = window.baseConfig.baseUrl + `/file/download?id=${item.wjxh}`
      axios
        .get(url, {
          responseType: 'arraybuffer',
        })
        .then((res) => {
          this.$loading.hide()
          let blob = new Blob([res.data], {
            type: 'application/pdf;charset=UTF-8',
          })
          let fileNamet = `${item.sqrxm}_${this.timeCheck(item.cxsj).slice(0, 10)}` + '.pdf'
          var link = document.createElement('a')
          link.href = window.URL.createObjectURL(blob)
          link.download = fileNamet
          link.click()
          window.URL.revokeObjectURL(link.href) //释放内存
        })
    }
  }
};
</script>

<style lang="scss" scoped>
.btn-div {
  margin-bottom: 5px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.l0 {
  letter-spacing: 0 !important;
}

.create-btn-div {
  position: fixed;
  right: 60px;
  bottom: 30px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.create-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1976d2;
  color: #fff;
  width: 50px;
  height: 50px;
  border-radius: 2px;
  overflow: hidden;
  opacity: 1;
  position: relative;
  cursor: pointer;
  margin-top: 1px;
  font-size: 15px;
}

@media screen and (min-width: 960px) {
  .search-div {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
    flex-direction: column;
    .l {
      width: 100%;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      flex-wrap: nowrap;
      padding: 0 8px;
      .search-input {
        flex: 2;
        margin-right: 10px;
        &.type {
          flex: 1;
        }
      }
    }
    .r {
      width: 100%;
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
    .r {
      text-align: right;
    }
  }
}
</style>
