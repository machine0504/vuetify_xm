<template>
  <div class="bit-page-container">
    <!-- 结果区域 -->
    <div class="result-area" ref="resultRef">
      <v-data-table class="bit-table-2" ref="bitTable2Ref" :headers="headers" :items="listData" :mobile-breakpoint="959" hide-default-footer fixed-header disable-pagination disable-filtering disable-sort>
      </v-data-table>
    </div>
  </div>
</template>
<script>
export default {
  name: 'hztable',
  data() {
    return {
      grInfo: JSON.parse(localStorage.getItem('_userinfo')),
      headers: [
        { text: '用户全称', align: 'center', value: 'grqch' },
        { text: '用户角色', align: 'center', value: 'role' },
        { text: '联系电话', align: 'center', value: 'lxdh' },
        { text: '证件号码', align: 'center', value: 'zjhm' },
        { text: '证件类别', align: 'center', value: 'zjlb' },
        // { text: '操作', align: 'center nowrap', value: 'btns', width: '255px' }
      ],
      listData: [],
    }
  },
  mounted() {
    this.getList()
  },
  methods: {
    getList() {
      this.$http.get('/v2/business/get/user', {
        params: {
          dwxh: this.$route.query.dwxh
        }
      }).then(res => {
        this.listData = res
      })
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