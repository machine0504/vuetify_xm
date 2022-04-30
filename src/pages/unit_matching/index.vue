<template>
  <div class="page-list pa-4" v-if="!isLoad">
    <!-- 搜索区域 -->
    <div class="search-area" ref="searchRef">
      <div class="search-div">
        <div class="r">
          <template>
            <bit-date label="备案起始时间" v-model="startTime" clearable :today="false"></bit-date>
            <bit-date label="备案终止时间" v-model="endTime" clearable :today="false"></bit-date>
            <bit-input label="坐落" v-model="zl" clearable></bit-input>
            <v-btn class="mb-1 ml-2 mt-1" color="primary" @click="searchFn">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-magnify</v-icon>
              搜索
            </v-btn>
            <v-btn class="mb-1 ml-2 mt-1 bit-table-2-btn" color="primary" @click="save()">
              <v-icon size="20" style="width: 10px; margin-top: 4px; margin-right: 6px">mdi-check</v-icon>
              保存
            </v-btn>
          </template>
        </div>
      </div>
    </div>
    <!-- 查询结果 -->
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table class="bit-table-2" ref="bitTable2Ref" hide-default-footer disable-pagination disable-sort :headers="headers" :items="listData" :mobile-breakpoint="959" fixed-header>
          <!-- 操作 -->
          <template v-slot:item.input=" { item }">
            <span style="width: 0 !important;"></span>
            <bit-input v-model="item.BDCDYDM" clearable :rules="formrules.bdcdydmrules" maxlength="28"></bit-input>
          </template>
          <!-- 未获取到或匹配到数据 -->
          <template v-slot:no-data>
            <bit-empty tip=""></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip=""></bit-empty>
          </template>
        </v-data-table>
      </div>
    </template>
    <div class="flex-r">
      <v-btn class="mx-2" text small color="primary" @click="prev">
        <v-icon dark>
          mdi-chevron-left
        </v-icon>
      </v-btn>
      <v-btn class="mx-2" text small color="primary" @click="next">
        <v-icon dark>
          mdi-chevron-right
        </v-icon>
      </v-btn>
    </div>
  </div>
</template>

<script>
export default {
  name: 'list',
  data() {
    return {
      startTime: "",
      endTime: "",
      zl: "",
      isLoad: true,
      lcArr: ['申请', '受理', '交款', '审批'],//1申请-2受理-3支付-4审批-5簿记-6出证-7归档-8办结
      grInfo: JSON.parse(this.$bit.storage.getItem('_userinfo')),
      searchData: {},
      tablePageData: {
        currPageNo: 1, //当前页
        pageSize: 10, //每页显示多少
      },
      headers: [],
      listData: [],
      formrules: {
        bdcdydmrules: [(v) => /^\d{28}$/.test(v) || "不动产单元号格式不正确"]
      },
    };
  },
  watch: {
    startTime(val, oldVal) {
      if (this.endTime) {
        if (new Date(val).getTime() > new Date(this.endTime).getTime()) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`备案起始时间不能晚于备案终止时间!`, [{ text: '知道了' }]);
          })
        } else if (new Date(this.endTime).getTime() - new Date(val).getTime() > 15552000000) {
          this.$nextTick(() => {
            this.startTime = oldVal
            this.$confirm(`时间跨度不能超过半年!`, [{ text: '知道了' }]);
          })
        }
      }
    },
    endTime(val, oldVal) {
      if (this.startTime) {
        if (new Date(val).getTime() < new Date(this.startTime).getTime()) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`备案终止时间不能早于备案起始时间!`, [{ text: '知道了' }]);
          })
        } else if (new Date(val).getTime() - new Date(this.startTime).getTime() > 15552000000) {
          this.$nextTick(() => {
            this.endTime = oldVal
            this.$confirm(`时间跨度不能超过半年!`, [{ text: '知道了' }]);
          })
        }
      }
    }
  },
  async mounted() {
    await this.init()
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
        { text: '不动产单元号', align: 'center nowrap', value: 'input' },
        { text: '房屋id', align: 'center nowrap', value: 'FWBM', width: '100px' },
        { text: '房屋坐落', align: 'center nowrap', value: 'FWZL', width: '120px' },
        { text: '楼层', align: 'center nowrap', value: 'ZCS', width: '100px' },
        { text: '建筑面积', align: 'center nowrap', value: 'JZMJ', width: '100px' },
        { text: '规划用途', align: 'center nowrap', value: 'FWYT', width: '100px' },
        { text: '开发商名称', align: 'center nowrap', value: 'JYZQC', width: '120px' }
      ]
    },
    //获取列表数据
    async getList() {
      let esObj = {
        startDate: this.startTime,
        endDate: this.endTime,
        zl: this.zl,
        currPageNo: this.tablePageData.currPageNo,
        pagesize: this.tablePageData.pageSize,
      }
      await this.$http.post(`/adiAllPost/bit-bdcdyh-relation`, {
        CURRPAGENO: esObj.currPageNo,
        PAGESIZE: esObj.pagesize,
        ZL: esObj.zl,
        STARTDATE: esObj.startDate,
        ENDDATE: esObj.endDate
      }).then(async res => {
        this.listData = res.FWXX
        this.tablePageData.total = res.FWXX.leength
        this.isLoad = false;
      })
    },
    async prev() {
      this.tablePageData.currPageNo--
      await this.getList();
    },
    async next() {
      this.tablePageData.currPageNo++
      await this.getList();

    },
    //搜索
    async searchFn() {
      await document.activeElement.blur();
      console.log(this.searchData)
      await this.$loading.show()
      this.tablePageData.currPageNo = 1;
      await this.getList();
    },
    //保存
    async save() {
      let list = this.listData.map(item => {
        return {
          'fwbm': item.FWBM,
          'bdcdyh': item.BDCDYDM
        }
      }).filter(item1 => { return item1.bdcdyh })
      if (list.some(item => item.bdcdyh.length != 28)) {
        this.$message.error(`有不动产单元号格式不正确!`);
        return
      }
      await this.$loading.show();
      await this.$api.postAdi(`bit-bdcdyh-relation-u`, {
        ktt_fw_h: list
      }).then(async res => {
        if (res) {
          this.$message.success(`保存成功`);
          await this.$loading.hide();
          await this.init(this)
        } else {
          this.$message.error(`保存失败`);
        }
      }).catch(async err => {
        await this.$loading.hide();
      })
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
.flex-r {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
