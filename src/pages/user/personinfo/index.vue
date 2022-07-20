<template>
  <v-container fluid style="padding: 0">
    <div style="display: flex">
      <div
        style="
          width: 30%;
          height: 80px;
          text-align: center;
          position: fixed;
          top: 60px;
          line-height: 80px;
          z-index: 99;
        "
        class="top_bar"
      >
        单位名称
      </div>
      <div
        style="
          width: 30%;
          height: 80px;
          text-align: center;
          position: fixed;
          top: 60px;
          left: 30%;
          line-height: 80px;
          z-index: 99;
        "
        class="top_bar"
      >
        统计人数:{{ allpersonnum }}
      </div>
      <div
        style="
          width: 40%;
          height: 80px;
          padding-top:20px;
          position: fixed;
          top: 60px;
          left: 60%;
          z-index: 99;
        "
        class="top_bar"
      >
        <v-select
          label="每页展示条数"
          v-model="pageSize"
          :items="pagesizeItems"
          itemText="dickey"
          itemValue="dicvalue"
          dense
          prepend-icon="mdi-format-list-numbered"
          @change="changePage"
        >
        </v-select>
      </div>
    </div>
    <v-row
      v-if="allData.length > 0"
      style="margin-top: 90px; margin-bottom: 56px"
    >
      <v-col
        cols="12"
        v-for="(item, i) in allData"
        :key="i"
        style="padding: 0px !important"
      >
        <v-card elevation="4" style="display: flex; margin-bottom: 8px">
          <div
            style="
              width: 30%;
              display: flex;
              justify-content: center;
              align-items: center;
            "
          >
            <v-checkbox
              style="margin: 0px"
              :label="item.unitName"
              color="primary"
              dense
              :value="item.unitName"
              v-model="checklist"
              @change="select_dw(i)"
              hide-details
            ></v-checkbox>
          </div>
          <div style="width: 70%">
            <v-row v-for="(val, k) in item.infos" :key="k">
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="姓名"
                  auto-grow
                  :value="val.personName"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="证件类别"
                  auto-grow
                  :value="val.paperworkType"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="证件号码"
                  auto-grow
                  :value="val.paperworkNumber"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="联系电话"
                  auto-grow
                  :value="val.phoneNumber"
                  disabled
                ></bit-input>
              </v-col>
              <v-col cols="12" md="6" lg="4">
                <bit-input
                  label="联系地址"
                  auto-grow
                  :value="val.address"
                  disabled
                ></bit-input>
              </v-col>
            </v-row>
          </div>
        </v-card>
      </v-col>
    </v-row>
    <v-bottom-navigation fixed color="blue lighten-1">
      <v-pagination
        v-model="currentPage"
        :length="pageTotal"
        @input="changePage"
        class="my-4"
        v-if="pageTotal > 1"
        :total-visible="10"
      ></v-pagination>
    </v-bottom-navigation>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      pagesizeItems: [
        { dickey: 10, dicvalue: 10 },
        { dickey: 20, dicvalue: 20 },
        { dickey: 50, dicvalue: 50 },
        { dickey: 75, dicvalue: 75 },
        { dickey: 100, dicvalue: 100 },
      ],
      allData: [],
      checklist: [],
      checkallData: [],
      allpersonnum: 0,
      currentPage: 1,
      pageSize: 50,
      pageTotal: 1,
    }
  },
  created() {
    //请求所有单位及其人员信息
    this.$http
      .get(
        `/query/unit/person?currentPage=${this.currentPage}&pageSize=${this.pageSize}`
      )
      .then((res) => {
        console.log(res)
        this.allData = res.data
        console.log(665, this.allData.length)
        this.allpersonnum = res.totalNumber
        this.pageTotal = res.pageTotal
        this.allData.forEach((v) => {
          this.checklist.push(v.unitName)
        })
      })
  },
  methods: {
    //选中单位
    select_dw(i) {
      this.checkallData = this.allData
      if (this.allData.length < 2) {
        this.$confirm('不能再少了!', [
          {
            text: '知道了',
          },
        ])
      } else {
        this.allData.forEach((v, k) => {
          if (i == k) {
            this.checkallData.splice(k, 1)
          }
        })
        this.allData = this.checkallData
      }
    },
    changePage() {
      this.$http
        .get(
          `/query/unit/person?currentPage=${this.currentPage}&pageSize=${this.pageSize}`
        )
        .then((res) => {
          if (res.data) {
            this.checkval = false
            this.allData = res.data
            this.allpersonnum = res.totalNumber
            this.pageTotal = res.pageTotal
          } else {
            this.$confirm('暂未查询到数据!', [
              {
                text: '知道了',
              },
            ])
          }
        })
    },
  },
}
</script>
<style scoped>
.top_bar {
  background-color: #cfd8dc;
  color: #000;
  font-weight: bold;
}
</style>