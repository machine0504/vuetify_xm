<template>
  <div class="page-list pa-4">
    <div class="bit-title">
      <bit-title :title="'时间筛选'"></bit-title>
    </div>
    <v-col cols="12" class="py-2">
      <!--<bit-input label="开始时间" v-model="startDatatime" placeholder="格式例如：2020-01-01 00:00:00" clearable></bit-input>
            <bit-input label="结束时间" v-model="endDateTime" placeholder="格式例如：2020-01-01 00:00:00" clearable></bit-input>-->
      <bit-date label="开始时间" v-model="startDatatime"></bit-date>
      <bit-date label="结束时间" v-model="endDateTime"></bit-date>
    </v-col>
    <v-card-actions class="d-flex justify-space-around">
      <v-btn color="primary" @click="submit"> 查询 </v-btn>
    </v-card-actions>

    <div class="bit-title">
      <bit-title :title="'办件量列表'"></bit-title>
    </div>
    <v-card
      class="mb-5"
      v-for="(list, index) in dataList"
      :key="'index1_' + index"
    >
      <v-card-text class="pa-2 pb-3">
        <v-row class="pa-0 ma-0">
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-input
              disabled
              auto-grow
              label="序号"
              v-model="list.xh"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-input
              disabled
              auto-grow
              label="区县"
              v-model="list.qvxian"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-input
              disabled
              auto-grow
              label="开始时间"
              v-model="list.starttime"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-input
              disabled
              auto-grow
              label="结束时间"
              v-model="list.endtime"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="业务大类"
              v-model="list.llywmc"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="业务细类"
              v-model="list.sjywmc"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="件数"
              v-model="list.jianshu"
              suffix="件"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="面积"
              v-model="list.mianji"
              suffix="平米"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="套数"
              v-model="list.taoshu"
              suffix="套"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="单价"
              v-model="list.danjia"
              suffix="元"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="金额"
              v-model="list.jine"
              suffix="元"
            ></bit-input>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="12" lg="8">
            <bit-input
              disabled
              auto-grow
              label="说明"
              v-model="list.sm"
            ></bit-input>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
export default {
  name: "dlrz",
  components: {},
  data() {
    return {
      isLoad: true,
      grInfo: JSON.parse(this.$bit.storage.getItem("_userinfo")),
      currPageNo: 1, //当前页
      pageSize: 1000, //每页显示多少
      pageTotal: 0, //总页数
      total: 0, //总数
      dataList: [], //登陆日志列表
      startDatatime: "", //开始时间
      endDateTime: "", //结束时间
    };
  },
  created() {
    var nowDate = new Date();
    var year = nowDate.getFullYear();
    var month =
      nowDate.getMonth() + 1 < 10
        ? "0" + (nowDate.getMonth() + 1)
        : nowDate.getMonth() + 1;
    var dateStr = year + "-" + month + "-" + "01";
    this.startDatatime = dateStr;
  },
  async mounted() {
    await this.init();
  },
  methods: {
    //初始化
    async init() {
      this.dataList = [];
      await this.getFDataFn();
    },
    submit() {
      this.getFDataFn();
    },

    //获取办件量列表
    async getFDataFn(callback) {
      let searchObj = {};
      searchObj.startDatatime = this.startDatatime;
      searchObj.endDateTime = this.endDateTime;

      /*if(this.grInfo.dwinfo){
                    searchObj = {
                        grqch:this.grInfo.dwinfo.dwqch,
                        zjhm:this.grInfo.dwinfo.zjhm,
                        djywzmzsh:"",
                        zl:""
                    }
                }else{
                    searchObj = {
                        grqch:this.grInfo.grqch,
                        zjhm:this.grInfo.zjhm,
                        djywzmzsh:"",
                        zl:""
                    }
                }*/
      await this.$http
        .post("/businessVolume/getBusinessVolume", searchObj, {
          bitload: false,
        })
        .then(async (res) => {
          this.dataList = res;
          console.log("res = ", res);
          for (let i = 0; i < this.dataList.length; i++) {
            this.dataList[i].xh = i + 1;
          }
          if (callback) {
            callback();
          } else {
            this.isLoad = false;
            await this.$loading.hide();
          }
        })
        .catch((res) => {
          this.isLoad = false;
        });
    },
  },
};
</script>

<style scoped>
</style>