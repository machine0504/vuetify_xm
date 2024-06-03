<template>
  <div class="page-list pa-4">
    <div class="search-div">
      <div class="r">
        <bit-date label="选择日期" v-model="refreshDate" clearable :today="false"></bit-date>
        <v-btn class="search-btn mb-2 ml-2" large color="primary" @click="refreshEs">
          刷新
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
	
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
	  refreshDate: ''
    };
  },
  async mounted() {
    await this.init();
  },
  methods: {
    //初始化
    async init() {
		this.refreshDate=new moment().format("YYYY-MM-DD")
    },
    async refreshEs() {
      await this.$loading.show();
      this.$http.post("/bms/search/deleteAnyDayIndexAndRefresh", {
        refreshDate: this.refreshDate,
      }).then(async res => {
        await this.$loading.hide();
		 this.$message.success(res,3000)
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
