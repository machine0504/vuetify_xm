<template>
  <div class="page-list pa-4">
    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail()">
      新增
      <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
    </v-btn>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail(item)">
              查看详情
              <v-icon style="width: 10px; margin-top: 1.5px">mdi-chevron-right</v-icon>
            </v-btn>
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
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'xh' },
        { text: '问题描述', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wt' },
        { text: '填写日期', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'txsj' },
        { text: '问题类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wtfl' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/wyd/findByParam", {}).then(async res => {
        this.listData = res
        await this.$loading.hide();
      })
    },
    goQuesDetail(item) {
      if (item) {
        this.$router.push(`/feedBack?xh=${item.xh}`)
      } else {
        this.$router.push(`/feedBack`)
      }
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
