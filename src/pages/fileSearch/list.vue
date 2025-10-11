<template>
  <div class="page-list pa-4">
    <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail()" v-if="isShow">
      新增
    </v-btn>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table" :headers="headers" :items="listData" no-data-text="未查询到任何数据"
          :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
          <template v-slot:item.wt="{ item }">
            <span>{{ item.wt ? item.wt.length > 20 ? item.wt.slice(0, 60) + '...' : item.wt : '' }}</span>
          </template>
          <!-- 发起人列 -->
          <template v-slot:item.grqch="{ item }">
            <span v-if="$store.getters['desensitize/isShowAll']">{{ item.grqch }}</span>
            <span v-else>{{ $desensitize.name(item.grqch) }}</span>
          </template>
          <template v-slot:item.btns="{ item }">
            <v-btn disabled class="mb-1 ml-2 mt-1" color="primary" v-if="isShow && item.sm == '打回，不予办理'">
              打回
            </v-btn>
            <v-btn disabled class="mb-1 ml-2 mt-1" color="primary"
              v-if="isShow && item.zt == 0 && (item.ywmcxh == '82004' || item.ywmcxh == '85004')">
              办理中...
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="goQuesDetail(item)"
              v-if="isShow && (item.zt == 1 || item.sm == '打回，不予办理')">
              详情
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="edit(item)"
              v-if="isShow && item.zt == 0 && (item.ywmcxh == '82002' || item.ywmcxh == '85002') && item.sm != '打回，不予办理'">
              修改
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="tijiao(item)"
              v-if="isShow && (item.ywmcxh == '82002' || item.ywmcxh == '85002') && item.zt == 0 && item.sm != '打回，不予办理'">
              提交
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="answer(item)"
              v-if="grInfo.dqdwlb.indexOf('资规') != -1 && item.zt == 0">
              详情
            </v-btn>
            <v-btn disabled class="mb-1 ml-2 mt-1" color="primary" @click="answer(item)"
              v-if="grInfo.dqdwlb.indexOf('资规') != -1 && item.zt == 1">
              办结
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
      isShow: false,
      headers: [],
      listData: [],
      ywdyxh: '',
      ywdy: ''
    };
  },
  created() {
    if (this.$route.query.ywxh) {
      this.ywdyxh = this.$route.query.ywxh
      this.$http.get('/ywdy/getYwdy?ywmcxh=85002').then(res => {
        this.ywdy = res
      })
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
      if (this.versionType.indexOf('盐城') != -1) {
        this.isShow = this.grInfo.dqdwlb.indexOf('法院') != -1 || this.grInfo.dqdwlb.indexOf('企业') != -1 || this.grInfo.dqdwlb.indexOf('银行') != -1 || this.grInfo.dqdwlb.indexOf('教育') != -1
      } else {
        this.isShow = this.grInfo.dqdwlb.indexOf('有房家庭') != -1 || this.grInfo.dqdwlb.indexOf('企业') != -1 || this.grInfo.dqdwlb.indexOf('银行') != -1
      }
      if (this.isShow) {
        this.listTypeFn();
      } else {
        this.listTypeFn2();
      }
      if (this.versionType.indexOf('盐城') != -1) {
        this.listTypeFnYC()
      }
      this.getList()
    },
    listTypeFn() {
      this.headers = [
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'xh' },
        { text: '查档证明类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wtfl' },
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    listTypeFn2() {
      this.headers = [
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'xh' },
        { text: '查档证明类型', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'wtfl' },
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
        { text: '发起人', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'grqch' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    listTypeFnYC() {
      this.headers = [
        { text: '序号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'xh' },
        { text: '业务编号', align: 'center', sortable: false, class: 'bit-table-header', width: '', value: 'ywbh' },
        { text: '操作', value: 'btns', align: 'center', class: 'bit-table-header', sortable: false }
      ]
    },
    async getList() {
      await this.$loading.show();
      let obj = {}
      if (this.grInfo.dqdwlb.indexOf('资规') != -1) {
        this.$http.post("/wyd/getYjTjdCdzmList", {
          ywdyxh: this.ywdyxh
        }).then(async res => {
          this.listData = res
          await this.$loading.hide();
        })
      } else {
        obj = {
          txrxh: this.grInfo.grxh,
          ywdyxh: this.ywdyxh
        }
        if (this.ywdyxh == '85002') {
          this.$http.post("/wyd/getLhrcxListByTxrxh", obj).then(async res => {
            this.listData = res
            await this.$loading.hide();
          })
        } else {
          this.$http.post("/wyd/getCdzmListByTxrxh", obj).then(async res => {
            this.listData = res
            await this.$loading.hide();
          })
        }
      }
    },
    goQuesDetail(item) {
      if (item) {
        this.$router.push(`/file_search_apply?ywbh=${item.ywbh}&type=1&ywdyxh=${this.ywdyxh}`)
      } else {
        if (this.ywdyxh == '85002') {
          this.$router.push(`/list_staff?ywxh=15991&type=lhr&lhrxh=${this.ywdyxh}`)
        } else {
          this.$router.push(`/file_search_apply?ywdyxh=${this.ywdyxh}`)
        }
      }
    },
    edit(item) {
      this.$router.push(`/file_search_apply?ywbh=${item.ywbh}&type=2&ywdyxh=${this.ywdyxh}`)
    },
    answer(item) {
      this.$router.push(`/file_search_apply?ywbh=${item.ywbh}&type=3&ywdyxh=${this.ywdyxh}`)
    },
    tijiao(item) {
      console.log(8888, item)
      this.$confirm("提交后不可修改，是否继续?", [{
        text: "取消",
        onPress: () => {
        }
      },
      {
        text: "确认",
        onPress: () => {
          this.$loading.show();
          if (this.ywdyxh == '85002') {
            this.$bit.bitFaceSignUpload(item.ywbh, this.ywdy.hddy).then(async res1 => {
              this.$api.submitData({ hdxh: this.ywdyxh, ywbh: item.ywbh, yijian: "同意" }).then(res => {
                this.$message.success('提交成功')
                this.$loading.hide()
                this.getList()
              })
            })
          } else {
            this.$api.submitData({ hdxh: this.ywdyxh, ywbh: item.ywbh, yijian: "同意" }).then(res => {
              this.$message.success('提交成功')
              this.$loading.hide()
              this.getList()
            })
          }
        }
      }
      ]);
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
