<template>
  <div class="page-list pa-4">
    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="edit()">
      新增公告
    </v-btn>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" no-data-text="未查询到任何数据" :server-items-length="total" :footer-props="{itemsPerPageText:'每页数量',itemsPerPageOptions:[10,15,20,30]}" @update:items-per-page="changeItemPerPage" @update:page="changePageNum" :page.sync="currpageno" :items-per-page.sync="pagesize" disable-sort>
          <template v-slot:item.btns="{ item }">
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="edit(item)">
              编辑
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="del(item)">
              删除
            </v-btn>
          </template>
          <template v-slot:footer.page-text="{pageStart,pageStop,itemsLength}">
            {{'显示第 '+pageStart + '-' + pageStop + ' 条，共 ' + itemsLength + ' 条'}}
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
      currpageno: 1,
      pagesize: 15,
      total: 0,
      pageTotal: 0,
      ywxh: ''
    };
  },
  async mounted() {
    if (this.$route.query.ywxh) {
      this.ywxh = this.$route.query.ywxh;
    }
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
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ycsjxh' },
        { text: '公告标题', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ycsjmc', },
        { text: '填写日期', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'cjsj' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post('/web/getgsgg', {
        pagesize: this.pagesize,
        currpageno: this.currpageno,
        ywdyxh: 22515
      }).then(async res => {
        this.listData = res.data.rows.rows.map(item => {
          item.cjsj = this.timeCheck(item.cjsj)
          return item
        })
        this.total = res.data.rows.total
        this.pageTotal = res.data.rows.pageTotal
        await this.$loading.hide();
      })
    },
    timeCheck(time) {
      var date = new Date(time).toJSON();
      var newDate = new Date(+new Date(date) + 8 * 3600 * 1000).toISOString().replace(/T/g, ' ').replace(/\.[\d]{3}Z/, '');
      return newDate
    },
    edit(item) {
      if (item) {
        this.$router.push(`/notice_manage?ywbh=${item.ywbh}`)
      } else {
        this.$router.push(`/notice_manage`)
      }
    },
    del(item) {
      this.$confirm("确认删除?", [{
        text: "取消",
        onPress: () => {

        }
      },
      {
        text: "确认",
        onPress: () => {
          this.$loading.show();
          this.$http.post('/web/deletegsgg', {
            ywbh: item.ywbh
          }).then(res => {
            if (res.code == 200) {
              this.$message.success('删除成功！')
              this.$loading.hide();
              this.getList()
            } else {
              this.$message.error('删除失败,' + res.msg)
              this.$loading.hide();
            }
          })
        }
      }
      ]);
    },
    //改变每页多少条
    changeItemPerPage(val) {
      this.pagesize = val === -1 ? this.itemsTotal : val
      this.currpageno = 1
      this.getList()
    },
    //跳转到页数
    changePageNum(val) {
      this.currpageno = val
      this.getList()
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
