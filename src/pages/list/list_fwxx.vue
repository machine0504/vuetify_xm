<template>
  <div class="page-list pa-4" v-if="!isLoad">
    <div class="search-div">
      <div class="r">
        <template>
          <bit-select class="search-input type" label="单位类别" v-model="dwlb" item-text="dickey" item-value="dickey" :items="$selectList.dwlx"></bit-select>
          <bit-input class="search-input bdcdyh" label="单位名称" placeholder="请输入单位名称" v-model="dwqch"></bit-input>
          <bit-input class="search-input bdcdyh" label="单位证件号码" placeholder="请输入单位证件号码" v-model="zjhm"></bit-input>
          <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="save">
            保存
          </v-btn>
        </template>
      </div>
    </div>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort :show-select="showSelect" :single-select="false" v-model="selected">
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
      isLoad: true,
      headers: [],
      showSelect: false,
      selected: [],
      queryData: {},
      ldzl: '',
      data: '',
      dwlb: '',
      zjhm: '',
      dwqch: ''
    };
  },
  async mounted() {
    console.log(this.grInfo)
    this.queryData = this.$route.query;
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      window.scrollTo(0, 0);
      this.isLoad = true;
      this.listData = [];
      this.listTypeFn();
      await this.getList();
    },
    listTypeFn() {
      this.headers = [
        { text: '户号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'hh' },
        { text: '房屋坐落', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'zl' },
        { text: '规划用途', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'fwyt1' },
        { text: '面积', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'yctnjzmj' },
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/qjdcInfo/queryLpxx", this.queryData).then(async res => {
        this.data = res
        this.listData = res.ktt_fw_h.sort((a, b) => {
          return a.hh - b.hh
        })
        this.isLoad = false;
        await this.$loading.hide();
      })
    },
    async save() {
      if (!this.dwlb) {
        this.$message.warning('请选择单位类别！');
        return
      }
      if (!this.dwqch) {
        this.$message.warning('请输入单位名称！');
        return
      }
      if (!this.zjhm) {
        this.$message.warning('请输入单位证件号码！');
        return
      }
      await this.$loading.show();
      this.$http.post("/organization/registerAndAuditStatus", {
        dwqch: this.dwqch,
        zjhm: this.zjhm,
        dwlb: this.dwlb
      }).then(async res => {
        if (res.audit && res.register) {
          this.$http.post("/qjdcInfo/saveQjdcInfo", {
            ...this.data,
            "ztt_gy_qlr": [
              {
                "qlrmc": this.dwqch,
              }
            ],
          }).then(async res => {
            this.dwqch = ''
            this.dwlb = ''
            this.zjhm = ''
            await this.$loading.hide();
            await this.$message.success("保存成功!");
          }).catch(async err => {
            this.$message.error('保存失败！');
            await this.$loading.hide();
          });
        } else {
          await this.$loading.hide();
          this.$confirm('请先注册!', [{ text: '知道了' }]);
        }
      }).catch(async err => {
        this.$message.error(err);
        await this.$loading.hide();
      });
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
