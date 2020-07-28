<template>
  <v-container fluid>
    <v-container>
      <v-form>
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="6" md="4" lg="3">
            <bit-input disabled auto-grow label="个人全称" v-model="userinfo.grqch"></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="6" md="4" lg="3" v-model="jyywzmzsh">
            <bit-input auto-grow label="网签合同号"></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="6" md="4" lg="3">
            <v-btn class="mt-2 px-2 mb-2" large color="primary" @click="searchData">
              <v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>搜索
            </v-btn>
          </v-col>
        </v-row>
      </v-form>
    </v-container>
    <template>
      <div class="result-div mt-4 mt-md-8 mt-lg-10">
        <v-data-table
          class="bit-table"
          :headers="headers"
          :items="listData"
          item-key="listitem"
          mobile-breakpoint="900"
          hide-default-footer
          fixed-header
        >
          <template v-slot:item.btns="{ item }">
            <!-- 开发企业 -->
            <template>
              <v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
                楼盘表
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <!-- 历史记录 单位/个人 -->
          </template>
          <!-- 未获取到或匹配到数据 start -->
          <template v-slot:no-data>
            <bit-empty tip="未获取到数据"></bit-empty>
          </template>
          <template v-slot:no-results>
            <bit-empty tip="未匹配到数据"></bit-empty>
          </template>
          <!-- 未获取到或匹配到数据 end -->
        </v-data-table>
      </div>
    </template>
  </v-container>
</template>
<script>
export default {
  components: {},
  data() {
    return {
      userinfo: JSON.parse(window.localStorage.getItem("_userinfo")),
      headers: [
        {
          text: "小区名称",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "20%",
          value: "xmmc",
        },
        {
          text: "幢号",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "30%",
          value: "lh",
        },
        {
          text: "坐落",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "30%",
          value: "zl",
        },
        {
          text: "操作",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "20%",
          value: "btns",
        },
      ],
      listData: [
        {
          zhbm: "76139",
          zdxh: 79,
          mjdw: "1",
          kfdwmc: "铜陵恒嘉置业有限公司",
          jzjg1: "钢筋混凝土结构",
          dxcs: 2,
          zxh: 78036,
          zcs: 20,
          dscs: 18,
          jzhwzht: 2,
          zl: "铜陵市铜官山区义安大道168号铜陵东方银座广场住宅楼",
          jzwmc: "铜陵市铜官山区义安大道168号铜陵东方银座广场住宅楼",
          xmmc: "铜陵东方银座广场",
          chdwmc: "铜陵市房地产测绘队",
          lh: "铜陵市铜官山区义安大道168号铜陵东方银座广场住宅楼",
          lxh: 1,
        },
      ],
      jyywzmzsh: "",
      ywxh: this.$route.query.ywxh,
    };
  },
  created() {

  },
  methods: {
    goLPBFn(item) {
      this.$bit.router.push("/louPanBiao", {
        lh: encodeURIComponent(item.lh),
        zxh: item.zxh,
        ywxh: this.ywxh,
      });
    },
    //搜索幢
    searchData(){
      this.$http.post('/v2/business/contract/search',{
          jyywzmzsh:this.jyywzmzsh,
          ywxh:this.ywxh
      }).then(res=>{
          console.log(res)
      })
    }
  },
};
</script>
<style scoped>
</style>
