<template>
  <v-container fluid v-if="loadshow">
    <div class="modules-div">
      <div class="bit-title">
        <bit-title title="权利人"></bit-title>
      </div>
      <div class="modules-content">
        <v-card outlined>
          <v-card-text class="pa-2 pb-3">
            <v-row class="pa-0 ma-0" v-for="(gr,index) in houseData.yd_gr" :key="index">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                <bit-input disabled auto-grow label="角色" v-model="gr.grlb"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                <bit-input disabled auto-grow label="全称" v-model="gr.grqch"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                <bit-input disabled auto-grow label="证件名称" v-model="gr.zjlb"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4"  v-if="gr.grlb=='出让方'">
                <bit-input disabled auto-grow label="证件号码" v-model="gr.zjhm"></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
    </div>
    <div class="modules-div">
      <div class="bit-title">
        <bit-title title="不动产"></bit-title>
      </div>
      <!-- 地 -->
      <div class="modules-content">
        <v-card outlined>
          <v-card-text class="pa-2 pb-3">
            <v-row class="pa-0 ma-0">
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input disabled auto-grow label="宗地面积" v-model="houseData.yd_f.zdmj" suffix="㎡"></bit-input>
              </v-col>
              <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                <bit-input disabled auto-grow label="宗地用途" v-model="houseData.yd_f.tdyt"></bit-input>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </div>
      <!-- 幢 -->
      <template v-for="(zh,index) in houseData.yd_f.zhlist">
        <div :key="'index_zh'+index">
          <!-- 房 -->
          <div class="modules-content" v-for="(f,index) in zh.hlist" :key="'index_f'+index">
            <v-card outlined>
              <v-card-text class="pa-2 pb-3">
                <v-row class="pa-0 ma-0">
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="登记单元代码" v-model="f.hdjdydm"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="坐落" v-model="f.zl"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="建筑结构" v-model="f.jzjg"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="规划用途" v-model="f.ghyt"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="房屋类型" v-model="f.fwlx"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="户型结构" v-model="f.hxjg"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="建筑面积" v-model="f.jzmj" suffix="㎡"></bit-input>
                  </v-col>
                  <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                    <bit-input disabled auto-grow label="套内建筑面积" v-model="f.tnjzmj" suffix="㎡"></bit-input>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </div>
        </div>
      </template>
    </div>
    <div class="modules-div">
      <div class="bit-title">
        <bit-title title="权利人物权"></bit-title>
      </div>
      <div
        class="modules-content"
        v-if="(houseData.yd_ql.syq.length==0||houseData.yd_ql.syq==null)&&(houseData.yd_ql.dyq.length==0||houseData.yd_ql.dyq==null)&&(houseData.yd_ql.yyq.length==0||houseData.yd_ql.yyq==null)&&(houseData.yd_ql.xzq.length==0||houseData.yd_ql.xzq==null)"
      ></div>
      <div class="modules-content" v-else>
        <v-card outlined>
          <v-card-text class="pa-2 pb-3">
            <div class="modules-div">
              <template v-if="houseData.yd_ql.syq!==null?houseData.yd_ql.syq.length>0:false">
                <div class="bit-title">
                  <bit-title type="b" title="所有权"></bit-title>
                </div>
                <div
                  class="modules-content"
                  v-for="(ql,index) in houseData.yd_ql.syq"
                  :key="'index1_'+index"
                >
                  <v-card class="pt-6" outlined>
                    <v-card-text class="pa-2 pb-3">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzshm"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
                        </v-col>
                        <!-- <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
                        </v-col> -->
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="共有情况" v-model="ql.gyqk"></bit-input>
                        </v-col>
                        <v-col
                          class="pa-0 px-2"
                          cols="12"
                          sm="12"
                          md="6"
                          lg="4"
                          v-if="ql.gyqk=='按份共有'"
                        >
                          <bit-input disabled auto-grow label="共有份额" v-model="ql.gyfe" suffix="%"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="土地使用起始日期" v-model="ql.qlqsrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="土地使用结束日期" v-model="ql.qljsrq"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </template>
              <!-- <template v-if="houseData.yd_ql.dyq!==null?houseData.yd_ql.dyq.length>0:false">
                <div class="bit-title">
                  <bit-title type="b" title="抵押权"></bit-title>
                </div>
                <div
                  class="modules-content"
                  v-for="(ql,index) in houseData.yd_ql.dyq"
                  :key="'index2_'+index"
                >
                  <v-card class="pt-6" outlined>
                    <v-card-text class="pa-2 pb-3">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzsh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权利类型" v-model="ql.qllx"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权利性质" v-model="ql.qlxz"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="合同生效日期" v-model="ql.htsxrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input
                            disabled
                            uppercase
                            auto-grow
                            label="债权数额"
                            v-model="ql.cjjg"
                            suffix="元"
                          ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input
                            disabled
                            uppercase
                            auto-grow
                            label="评估价格"
                            v-model="ql.pgjg"
                            suffix="元"
                          ></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="物权情况" v-model="ql.wqqk"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </template>
              <template v-if="houseData.yd_ql.yyq!==null?houseData.yd_ql.yyq.length>0:false">
                <div class="bit-title">
                  <bit-title type="b" title="用益权"></bit-title>
                </div>
                <div
                  class="modules-content"
                  v-for="(ql,index) in houseData.yd_ql.yyq"
                  :key="'index3_'+index"
                >
                  <v-card class="pt-6" outlined>
                    <v-card-text class="pa-2 pb-3">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzsh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="合同生效日期" v-model="ql.htsxrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input
                            disabled
                            uppercase
                            auto-grow
                            label="出租价格"
                            v-model="ql.cjjg"
                            suffix="元"
                          ></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </template>
              <template v-if="houseData.yd_ql.xzq!==null?houseData.yd_ql.xzq.length>0:false">
                <div class="bit-title">
                  <bit-title type="b" title="限制权"></bit-title>
                </div>
                <div
                  class="modules-content"
                  v-for="(ql,index) in houseData.yd_ql.xzq"
                  :key="'index4_'+index"
                >
                  <v-card class="pt-6" outlined>
                    <v-card-text class="pa-2 pb-3">
                      <v-row class="pa-0 ma-0">
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="权证号" v-model="ql.djywzmzsh"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="全称" v-model="ql.grqch"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="权利起始日期" v-model="ql.qlqsrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow date label="权利结束日期" v-model="ql.qljsrq"></bit-input>
                        </v-col>
                        <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                          <bit-input disabled auto-grow label="物权情况" v-model="ql.wqqk"></bit-input>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
                </div>
              </template> -->
            </div>
          </v-card-text>
        </v-card>
      </div>
    </div>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      houseData: {},
      loadshow:false,
      listData:{}
    };
  },
  async created () {
    this.listData=this.$route.query.item;
    this.listData.czlx='ck'
    this.listData.ywxh='15991'
    console.log(754,this.listData)
    await this.$http
      .post("/myhouse/business/house/info", 
      this.listData
      )
      .then((res) => {
        this.houseData = res;
        this.loadshow=true
      });
  },
  methods: {},
};
</script>
<style lang="scss" scoped>
.modules-content {
  margin: 8px auto;
	position: relative;
}
</style>
