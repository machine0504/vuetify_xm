<template>
  <div class="page-zjjg" ref="pageZjjg" v-if="!isLoad">
    <v-tabs class="bit-tabs" :class="{ vertical: $bit.deviceType == 'PC' }" dark center-active :centered="false" :vertical="$bit.deviceType == 'PC' ? true : false" :grow="$bit.deviceType == 'PC' ? false : true" :prev-icon="undefined" :next-icon="undefined">
      <template>
        <v-tab href="#tab_hd_1" key="index_hd_1" title="明细">
          <span>明细</span>
        </v-tab>
        <v-tab-item value="tab_hd_1" key="index_hd_1">
          <div class="modules-div">
            <v-form ref="form_hd_1" lazy-validation>
              <div class="modules-content" v-for="(item,index) in data" :key="index">
                <v-card outlined>
                  <v-card-text class="pa-1 pb-3 pt-1">
                    <v-row class="pa-0 ma-0">
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="银行流水号" v-model="item.yhlsh"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="交易时间" v-model="item.jysj"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="交易金额" v-model="item.jyje"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="利息金额" v-model="item.lxje"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="利息归属" v-model="item.lxgs"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="划转手续费" v-model="item.hzsxf"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="实际交易金额" v-model="item.sjjyje"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="交易类型" v-model="item.jylx"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="子账号余额" v-model="item.zhye"></bit-input>
                      </v-col>
                      <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input disabled auto-grow label="资金性质" v-model="item.sm"></bit-input>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </div>
            </v-form>
          </div>
        </v-tab-item>
      </template>
    </v-tabs>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isLoad: true,
      ywbh: '',
      data: {}
    }
  },
  async mounted() {
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh;
      await this.detail();
    } else {
      await this.$confirm('参数错误!', [
        {
          text: '知道了'
        }
      ]);
    }
  },
  methods: {
    // 明细
    async detail() {
      this.$loading.show()
      await this.$api.queryDetailData({ ywbh: this.ywbh }).then(res => {
        this.yhmc = res.zjjg.jgxx.dwqch
      })
      await this.$api.getAdi('clfzjjg-jgzzh-query-jymx', {
        JGXYH: this.ywbh,
        YHMC: this.yhmc,
      }).then(async res => {
        this.isLoad = false;
        await this.$loading.hide();
        if (res.jymx) {
          if (res.jymx.length > 0) {
            res.jymx.map(item => {
              if (item.lxgs == '01') {
                item.lxgs = '利随本金'
              } else if (item.lxgs == '02') {
                item.lxgs = '利息归结主账户'
              }
              if (item.jylx == '01') {
                item.jylx = '收款'
              } else if (item.jylx == '02') {
                item.jylx = '用款'
              } else if (item.jylx == '03') {
                item.jylx = '退款'
              } else if (item.jylx == '04') {
                item.jylx = '冲正'
              }
              return item
            })
          }
        }
        this.data = res.jymx
      }).catch(async err => {
        this.isLoad = false;
        await this.$loading.hide();
      })
    },
  }

};
</script>
<style lang="scss" scoped>
.page-zjjg {
  box-sizing: border-box;
  width: 100%;
  position: fixed;
  z-index: 4;
  top: 60px;
  left: 0;
}
.modules-content {
  width: 100%;
  margin-top: 4px;
  margin-bottom: 8px;
  position: relative;
}
.add-btn {
  min-width: initial !important;
  padding: 0 !important;
  margin-right: 4px;
}
.del-btn-div {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  margin-bottom: -12px;
}
.del-btn {
  position: relative;
  right: 9px;
  top: 2px;
  z-index: 1;
  min-width: initial !important;
  padding: 0 !important;
}
</style>
