<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-input class="search-input bdcdyh" label="登录市" placeholder="请输入登录市" v-model="dlshi"></bit-input>
        <bit-input class="search-input bdcdyh" label="登录区县" placeholder="请输入登录区县" v-model="dlqx"></bit-input>
        <bit-input class="search-input bdcdyh" label="登陆人全称" placeholder="请输入登陆人全称" v-model="dlrqch"></bit-input>
        <bit-select class="search-input type" label="登录结果" clearable noDefault v-model="dljg" item-text="key" item-value="value" :items="dljgArr"></bit-select>

      </div>
      <div class="r">
        <bit-input class="search-input bdcdyh" label="单位全称" placeholder="请输入单位全称" v-model="dwqch"></bit-input>
        <bit-date label="开始时间" v-model="startDate" clearable :today="false"></bit-date>
        <bit-date label="结束时间" v-model="endDate" clearable :today="false"></bit-date>
        <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="getList">
          查询
        </v-btn>
      </div>
    </div>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
        </v-data-table>
      </div>
    </template>
  </div>
</template>

<script>
export default {
  name: 'list',
  data() {
    return {
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      versionType: window.baseConfig.versionType,
      headers: [],
      listData: [],
      dlshi: '',
      dlqx: '',
      dlrqch: '',
      dwqch: '',
      startDate: '',
      endDate: '',
      dljg: '',
      dljgArr: [{
        key: '成功',
        value: '成功'
      }, {
        key: '失败',
        value: '失败'
      }]
    };
  },
  watch: {
    startDate(val, oldVal) {
      if (this.endDate) {
        if (new Date(val).getTime() > new Date(this.endDate).getTime()) {
          this.$nextTick(() => {
            this.startDate = oldVal
            this.$confirm(`开始时间不能晚于结束时间!`, [{ text: '知道了' }]);
          })
        }
      }
    },
    endDate(val, oldVal) {
      if (this.startDate) {
        if (new Date(val).getTime() < new Date(this.startDate).getTime()) {
          this.$nextTick(() => {
            this.endDate = oldVal
            this.$confirm(`结束时间不能早于开始时间!`, [{ text: '知道了' }]);
          })
        }
      }
    }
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
    },
    listTypeFn() {
      this.headers = [
        // { text: '登录IP', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dlip' },
        { text: '登录市', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dlshi' },
        { text: '登录区县', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dlqx' },
        { text: '登录人全称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dlrqch' },
        { text: '单位全称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dwqch' },
        { text: '登录时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dlsj' },
        { text: '登录结果', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'dljg' },
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/dlrz/getDlrzList", {
        dlshi: this.dlshi,
        dlqx: this.dlqx,
        dlrqch: this.dlrqch,
        dwqch: this.dwqch,
        dljg: this.dljg,
        startDate: this.startDate,
        endDate: this.endDate,
      }).then(async res => {
        this.listData = res
        await this.$loading.hide();
      })
    },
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
