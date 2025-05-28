<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
		<bit-input class="search-input bdcdyh" label="操作者全称" placeholder="请输入操作者全称" v-model="czzqc"></bit-input>
		<bit-input class="search-input bdcdyh" label="业务编号" placeholder="请输入业务编号" v-model="ywbh"></bit-input>
		<bit-select class="search-input type" label="操作结果" clearable noDefault v-model="czjg" item-text="key" item-value="value" :items="czjgArr"></bit-select>
      </div>
      <div class="r">
		<bit-input class="search-input bdcdyh" label="操作者单位全称" placeholder="请输入操作者单位全称" v-model="czzdwqc"></bit-input>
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
        <!-- 操作者全称列 -->
        <template v-slot:item.czzqc="{ item }">
            <span v-if="$store.getters['desensitize/isShowAll']">{{ item.czzqc }}</span>
            <span v-else>{{ $desensitize.name(item.czzqc) }}</span>
        </template>
        <!-- 操作者单位全称列 -->
        <template v-slot:item.czzdwqc="{ item }">
            <span v-if="$store.getters['desensitize/isShowAll']">{{ item.czzdwqc }}</span>
            <span v-else>{{ $desensitize.company(item.czzdwqc) }}</span>
        </template>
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
      czzqc: '',
      czzdwqc: '',
      czjg: '',
	  ywbh: '',
	  startDate: '',
	  endDate: '',
      czjgArr: [{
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
        { text: '操作者全称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'czzqc' },
        { text: '操作者单位全称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'czzdwqc' },
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
		{ text: '请求类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'qqurl' },
        { text: '操作结果', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'czjg' },
		{ text: '操作时间', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'czsj' },
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/dlrz/getPtczrzList", {
        czzqc: this.czzqc,
        czzdwqc: this.czzdwqc,
        czjg: this.czjg,
        ywbh: this.ywbh,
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
