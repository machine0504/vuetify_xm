<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-input class="search-input bdcdyh" label="文件名称" placeholder="请输入文件名称" v-model="wjmc"></bit-input>
        <bit-select class="search-input type" label="收发类别" clearable noDefault v-model="sfbz" item-text="key" item-value="value" :items="sfbzArr"></bit-select>
        <bit-select class="search-input type" label="收缴部门" clearable noDefault v-model="sjbm" item-text="key" item-value="value" :items="sjbmArr"></bit-select>
        <bit-input class="search-input bdcdyh" label="介质类别" placeholder="请输入介质类别" v-model="zjlb"></bit-input>
        <bit-input class="search-input bdcdyh" label="说明" placeholder="请输入说明" v-model="shm"></bit-input>
      </div>
      <div class="r">
        <bit-input class="search-input bdcdyh" label="模板名称" placeholder="请输入模板名称" v-model="mbmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="证件路径" placeholder="请输入证件路径" v-model="zjlj"></bit-input>
        <bit-input class="search-input bdcdyh" label="理论业务名称" placeholder="理论业务名称" v-model="llywmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="实际业务名称" placeholder="实际业务名称" v-model="sjywmc"></bit-input>
        <bit-input class="search-input bdcdyh" label="活动名称" placeholder="活动名称" v-model="hdmc"></bit-input>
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
      wjmc: '',
      sfbz: '',
      sfbzArr: [{
        key: '收缴',
        value: '收缴'
      }, {
        key: '发放',
        value: '发放'
      }],
      zjlb: '',
      shm: '',
      mbmc: '',
      zjlj: '',
      llywmc: '',
      sjywmc: '',
      hdmc: '',
      sjbm: '',
      sjbmArr: [{
        key: '维修资金',
        value: '维修资金'
      }, {
        key: '住建',
        value: '住建'
      }, {
        key: '资规',
        value: '资规'
      }, {
        key: '税务',
        value: '税务'
      }]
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
    },
    listTypeFn() {
      this.headers = [
        { text: '文件名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wjmc' },
        { text: '收发类别', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sfbz' },
        { text: '收缴部门', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjbm' },
        { text: '介质类别', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zjlb' },
        { text: '说明', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'shm' },
        { text: '模板名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'mbmc' },
        { text: '证件路径', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zjlj' },
        { text: '理论业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'llywmc' },
        { text: '实际业务名称', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'sjywmc' },
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/dzzz/getDzzzdyList", {
        wjmc: this.wjmc,
        sfbz: this.sfbz,
        sjbm: this.sjbm,
        zjlb: this.zjlb,
        shm: this.shm,
        mbmc: this.mbmc,
        zjlj: this.zjlj,
        llywmc: this.llywmc,
        sjywmc: this.sjywmc,
        hdmc: this.hdmc,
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
