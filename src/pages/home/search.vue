<template>
  <div class="page-list pa-4">
    <template>
      <!-- 查询 -->
      <template>
        <div class="search-div">
          <div class="r">
            <v-btn class="mt-2 px-2 mb-2" large color="primary" @click.stop="drawer = !drawer">
              <v-icon size="18" style="width: 10px;margin-top: 2px;margin-right: 4px;">mdi-magnify</v-icon>筛选
            </v-btn>
          </div>
          <v-navigation-drawer v-model="drawer" absolute temporary right style="width:80%;max-width:400px">
            <v-container>
              <v-form ref="form" v-model="valid" lazy-validation>
                <v-text-field v-model="grch" :rules="Namerules" label="个人全称" required></v-text-field>
                <v-text-field v-model="zjhm" :rules="Idrules" label="证件号码" required></v-text-field>
                <v-text-field v-model="qzh" label="权证号"></v-text-field>
                <v-text-field v-model="bdcdyh" label="不动产单元号"></v-text-field>
                <v-btn :disabled="!valid" color="success" class="mr-4" @click="validate">搜索</v-btn>
                <v-btn color="error" class="mr-4" @click="reset">重置</v-btn>
                 <v-btn color="info" class="mr-4" @click="reset" @click.stop="drawer = !drawer">关闭</v-btn>
              </v-form>
            </v-container>
          </v-navigation-drawer>
        </div>
      </template>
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
            <!-- <template v-slot:item.btns="{ item }">
              <template>
                <v-btn class="ml-1 l0" color="primary" @click="goLPBFn(item)">
                  楼盘表
                  <v-icon style="width: 10px;margin-top: 2px;">mdi-chevron-right</v-icon>
                </v-btn>
              </template>
            </template>-->

            <!-- 未获取到或匹配到数据 start -->
            <template v-slot:no-data>
              <bit-empty tip="未获取到数据"></bit-empty>
            </template>
            <template v-slot:no-results>
              <bit-empty tip="未匹配到数据"></bit-empty>
            </template>
            <!-- 未获取到或匹配到数据 end -->
          </v-data-table>
          <!-- <v-pagination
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
          ></v-pagination>-->
        </div>
      </template>
    </template>
    <back-Top></back-Top>
  </div>
</template>

<script>
export default {
  name: "my-houses",
  components: { backTop: () => import("@/components/backtop/index") },
  data() {
    return {
      grch: "",
      zjhm: "",
      qzh: "",
      bdcdyh: "",
      drawer: null,
      valid: true,
      Namerules: [v => !!v || "姓名不能为空"],
      Idrules: [
        v => !!v || "身份证不能为空",
        v =>
          /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(v) ||
          "身份证格式不正确"
      ],
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      ywdy: null,
      ywxh: "",
      listType: null,
      placeholder: "搜索...",
      isLoad: true,
      keyword: "",
      currPageNo: 1, //当前页
      pageSize: 10, //每页显示多少
      pageTotal: 0, //总页数
      total: 0, //总数
      headers: [
        {
          text: "小区名称",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "20%",
          value: "xmmc"
        },
        {
          text: "幢号",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "30%",
          value: "lh"
        },
        {
          text: "坐落",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "30%",
          value: "zl"
        },
        {
          text: "操作",
          align: "center",
          sortable: false,
          class: "bit-table-header",
          width: "20%",
          value: "btns"
        }
      ],
      listData: [
        // {
        //   xmmc: "Frozen Yogurt",
        //   lh: 159,
        //   zl: 6.0,
        //   btns: 24,
        // }
      ],
      searchHeaders: [],
      searchItems: [{}],
      search_ywbh: "",
      search_zl: ""
    };
  },
  watch: {

  },

  methods: {
    validate() {
      this.$refs.form.validate();
    },
    reset() {
      this.$refs.form.reset();
    }
    // //初始化 业务类:KFQY开发企业;YH银行;ZJFG住建/房管;ZGJ资规局;XFZ消费者  历史记录:GR个人;DW单位
    // //根据ywxh获取业务定义
    // async getYwdyFn(callback) {
    //   await this.$api
    //     .getYwdy({
    //       ywmcxh: this.$route.query.ywxh
    //     })
    //     .then(async res => {
    //       this.ywdy = res;
    //       if (this.ywdy.ywxl.length == 0) {
    //         this.ywdy.ywxl.push(this.ywdy.hddy);
    //       }
    //       if (callback) {
    //         callback();
    //       }
    //     });
    // },
    // //获取历史记录（单位/个人） getHandleBussDataList
    // async getGridData() {
    //   await this.$loading.show();
    //   let gridData = {};
    //   if (this.listType == "DW") {
    //     gridData = {
    //       rows: this.pageSize,
    //       page: this.currPageNo,
    //       type: "company",
    //       query: {
    //         zl: this.search_zl,
    //         ywbh: this.search_ywbh
    //       }
    //     };
    //   } else if (this.listType == "GR") {
    //     gridData = {
    //       rows: this.pageSize,
    //       page: this.currPageNo,
    //       query: {
    //         zl: this.search_zl,
    //         ywbh: this.search_ywbh
    //       }
    //     };
    //   }
    //   await this.$api
    //     .getHandleBussDataList(gridData)
    //     .then(async res => {
    //       this.listData = res.rows;
    //       this.pageSize = +res.pageSize;
    //       this.currPageNo = +res.currPageNo;
    //       this.pageTotal = +res.pageTotal;
    //       this.total = +res.total;
    //       this.headers = [
    //         {
    //           text: "创建时间",
    //           align: "center",
    //           sortable: false,
    //           class: "bit-table-header",
    //           width: "",
    //           value: "cjsj"
    //         },
    //         {
    //           text: "业务编号",
    //           align: "center",
    //           sortable: false,
    //           class: "bit-table-header",
    //           width: "",
    //           value: "ywbh"
    //         },
    //         {
    //           text: "业务名称",
    //           align: "center",
    //           sortable: false,
    //           class: "bit-table-header",
    //           width: "",
    //           value: "sjywmc"
    //         },
    //         {
    //           text: "坐落",
    //           align: "center",
    //           sortable: false,
    //           class: "bit-table-header",
    //           width: "",
    //           value: "zl"
    //         },
    //         {
    //           text: "当前步骤",
    //           align: "center",
    //           sortable: false,
    //           class: "bit-table-header",
    //           width: "",
    //           value: "hdmc"
    //         },
    //         {
    //           text: "操作",
    //           align: "center",
    //           sortable: false,
    //           class: "bit-table-header",
    //           width: "25%",
    //           value: "btns"
    //         }
    //       ];
    //       this.isLoad = false;
    //       await this.$loading.hide();
    //     })
    //     .catch(err => {
    //       this.isLoad = false;
    //     });
    // },
    // //获取幢列表
    // async getZhDataFn() {
    //   await this.$loading.show();
    //   await this.$api
    //     .getLpbZh1({
    //       zl: this.search_zl,
    //       ywxh: this.ywxh,
    //       dwqch: this.grInfo.dwinfo ? this.grInfo.dwinfo.dwqch : "000"
    //     })
    //     .then(async res => {
    //       if (res.zh1.length > 0) {
    //         this.headers = [
    //           {
    //             text: "小区名称",
    //             align: "center",
    //             sortable: false,
    //             class: "bit-table-header",
    //             width: "20%",
    //             value: "xmmc"
    //           },
    //           {
    //             text: "幢号",
    //             align: "center",
    //             sortable: false,
    //             class: "bit-table-header",
    //             width: "30%",
    //             value: "lh"
    //           },
    //           {
    //             text: "坐落",
    //             align: "center",
    //             sortable: false,
    //             class: "bit-table-header",
    //             width: "30%",
    //             value: "zl"
    //           },
    //           {
    //             text: "操作",
    //             align: "center",
    //             sortable: false,
    //             class: "bit-table-header",
    //             width: "20%",
    //             value: "btns"
    //           }
    //         ];
    //         this.listData = res.zh1;
    //         this.isLoad = false;
    //         await this.$loading.hide();
    //       } else {
    //         if (this.listType == "XFZ") {
    //           await this.$loading.hide();
    //           this.isLoad = false;
    //         } else {
    //           await this.$loading.hide();
    //           this.isLoad = false;
    //           await this.$message.error("未查询到房屋信息!");
    //         }
    //       }
    //     })
    //     .catch(err => {
    //       this.isLoad = false;
    //     });
    // },
    // //键盘
    // keydownFn(e) {
    //   if (e.keyCode == 13) {
    //     this.searchFn();
    //   }
    // },
    // //搜索
    // async searchFn() {
    //   await document.activeElement.blur();
    //   if (this.keyword && this.keyword != "") {
    //     this.search_ywbh = "";
    //     this.search_zl = "";
    //     if (this.listType == "DW" || this.listType == "GR") {
    //       if (this.keyword.indexOf(",") > 0) {
    //         if (
    //           /^\d+$/.test(this.keyword.split(",")[0]) ||
    //           /^\d+$/.test(this.keyword.split("，")[0])
    //         ) {
    //           this.search_ywbh =
    //             this.keyword.split(",")[0] || this.keyword.split("，")[0];
    //           this.search_zl =
    //             this.keyword.split(",")[1] || this.keyword.split("，")[1];
    //         } else {
    //           this.search_zl = this.keyword;
    //         }
    //       } else if (this.keyword.indexOf("，") > 0) {
    //         if (/^\d+$/.test(this.keyword.split("，")[0])) {
    //           this.search_ywbh = this.keyword.split("，")[0];
    //           this.search_zl = this.keyword.split("，")[1];
    //         } else {
    //           this.search_zl = this.keyword;
    //         }
    //       } else {
    //         console.log(/^\d+$/.test(this.keyword));
    //         if (/^\d+$/.test(this.keyword)) {
    //           this.search_ywbh = this.keyword;
    //         } else {
    //           this.search_zl = this.keyword;
    //         }
    //       }
    //     } else {
    //       //幢
    //       this.search_zl = this.keyword;
    //     }
    //   } else {
    //     this.search_ywbh = "";
    //     this.search_zl = "";
    //   }
    //   this.currPageNo = 1;
    //   this.init();
    // },
    // //楼盘表
    // goLPBFn(item) {
    //   this.$bit.router.push("/louPanBiao", {
    //     lh: encodeURIComponent(item.lh),
    //     zxh: item.zxh,
    //     ywxh: this.ywxh
    //   });
    // },
    // //撤销
    // async cancelFn(item) {
    //   let ywbh = item.ywbh;
    //   await this.$confirm(`确定要撤销业务编号：${ywbh} 的申请?`, [
    //     {
    //       text: "暂不撤销"
    //     },
    //     {
    //       text: "撤销申请",
    //       onPress: async () => {
    //         await this.$loading.show();
    //         await this.$api
    //           .ywCancel({ ywbh })
    //           .then(async res => {
    //             console.log(res);
    //             await this.$loading.hide();
    //           })
    //           .catch(err => {});
    //       }
    //     }
    //   ]);
    // },
    // //流程进度
    // goProcessFn(item) {
    //   this.$bit.router.push("/process", { ywbh: item.ywbh, ywxh: item.ywmcxh });
    // },
    // //详情
    // async goDetailFn(item) {
    //   if (item.llywmc.indexOf("许可") != -1) {
    //     this.$bit.router.push("/detailYuShou", {
    //       ywbh: item.ywbh,
    //       ywxh: item.ywmcxh
    //     });
    //   } else {
    //     this.$bit.router.push("/detail", {
    //       ywbh: item.ywbh,
    //       ywxh: item.ywmcxh
    //     });
    //   }
    // }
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

.search-div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: nowrap;
  padding: 0 15px;
  max-width: 960px;
  .l {
    flex: 1;
    border: 2px solid #1867c0;
    border-radius: 5px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: nowrap;
  }
  .r {
    margin-left: 10px;
  }
}
</style>
