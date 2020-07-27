<template>
  <v-container fluid>
    <v-container>
      <v-form>
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="6" md="4" lg="3">
            <bit-input disabled auto-grow label="个人全称" v-model="userinfo.grqch"></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="6" md="4" lg="3">
            <bit-input auto-grow label="网签合同号"></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="6" md="4" lg="3">
            <v-btn class="mt-2 px-2 mb-2" large color="primary">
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
          :page="+currPageNo"
          :items-per-page="+pageSize"
          mobile-breakpoint="900"
          hide-default-footer
          fixed-header
        >
          <template v-slot:item.btns="{ item }">
            <!-- 开发企业 -->
            <template v-if="listType == 'KFQY' || listType == 'XFZ'">
              <v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
                楼盘表
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
            <!-- 历史记录 单位/个人 -->
            <template v-if="listType == 'DW' || listType == 'GR'">
              <!-- <v-btn class="ml-1 l0" v-if="(grInfo.grxh+''==item.cjrxh+'')&&item.hdmc=='申请'" color="error" @click="cancelFn(item)">撤销</v-btn> -->
              <v-btn class="ml-1 l0" color="primary" @click="goProcessFn(item)">
                进度
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
              <v-btn class="ml-1 l0" color="primary" @click="goDetailFn(item)">
                详情
                <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
              </v-btn>
            </template>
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
        <v-pagination
          v-if="+pageTotal > 1 && listType != 'KFQY'"
          class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
          style="justify-content: flex-end;"
          v-model="currPageNo"
          :length="+pageTotal"
        ></v-pagination>
        <v-pagination
          v-if="listType == 'KFQY' && +listData.length > 0"
          class="mt-4 mt-md-8 mt-lg-10 px-4 px-md-8 px-lg-10"
          style="justify-content: flex-end;"
          v-model="currPageNo"
          :length="Math.ceil(+listData.length / +pageSize)"
        ></v-pagination>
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
      listData: [],
      currPageNo: 1, //当前页
      pageSize: 10, //每页显示多少
      pageTotal: 0, //总页数
      total: 0, //总数
      listType: null,
    };
  },
  methods: {},
};
</script>
<style scoped>
</style>
