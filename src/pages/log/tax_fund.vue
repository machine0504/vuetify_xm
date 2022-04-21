<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-input class="search-input bdcdyh" label="税费资金名称" placeholder="请输入税费资金名称" v-model="sfzjmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="税费资金别名" placeholder="请输入税费资金别名" v-model="sfzjbm"></bit-input>
        <bit-input class="search-input bdcdyh" label="国家" placeholder="请输入国家" v-model="gj"></bit-input>
        <bit-input class="search-input bdcdyh" label="省" placeholder="请输入省" v-model="sheng"></bit-input>
        <bit-input class="search-input bdcdyh" label="市" placeholder="请输入市" v-model="shi"></bit-input>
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
      sfzjmc: '',
      sfzjbm: '',
      gj: '',
      sheng: '',
      shi: '',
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
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sfzjxh' },
        { text: '税费资金名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sfzjmc' },
        { text: '税费资金别名', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sfzjbm' },
        { text: '国家', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'gj' },
        { text: '省', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sheng' },
        { text: '市', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'shi' },
        { text: '房屋性质', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'fwxz' },
        { text: '房屋用途', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'fwyt' },
        { text: '说明', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'shm' },
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/sfzjdy/getSfzjdyList", {
        sfzjmc: this.sfzjmc,
        sfzjbm: this.sfzjbm,
        gj: this.gj,
        sheng: this.sheng,
        shi: this.shi,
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
