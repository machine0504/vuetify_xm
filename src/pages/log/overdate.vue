<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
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
          <template v-slot:item.ywbh="{ item }">
            <span class="bit-gq">
              <span class="gq">{{item.ywbh}}</span>
              <span class="bit-jb">超期</span>
            </span>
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
      startDate: '',
      endDate: '',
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
        { text: '业务编号', align: 'center', value: 'ywbh' },
        { text: '业务名称', align: 'center', value: 'ywmc' },
        { text: '接口名称', align: 'center', value: 'jkmc' },
        { text: '坐落', align: 'center', value: 'zl' },
        { text: '数据发出时间', align: 'center', value: 'sjfcsj' },
      ]
    },
    async getList() {
      await this.$loading.show();
      this.$http.post("/ywblhsjlb/ywblhsjlbTongJi", {
        kssj: this.startDate,
        jssj: this.endDate,
      }).then(async res => {
        this.listData = res.rows
        this.listData.forEach(item => {
          if (item.sjfcsj.indexOf('T')) {
            item.sjfcsj = this.$bit.bitDateFormat(item.sjfcsj)
          }
        })
        await this.$loading.hide();
      })
    },
  }
};
</script>

<style lang="scss" scoped>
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
