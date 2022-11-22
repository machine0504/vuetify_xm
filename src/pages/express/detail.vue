<template>
  <div id="app" v-if="showExpress">
    <v-row class="flex">
      <v-col cols="12" sm="12" md="6" lg="4" class="flex-s" style="align-items:flex-end;height:170px;">
        <div class="left">
          <span class="title">{{isSignin? '订单已完成！':'订单正向你飞奔过去！'}}</span>
          <span>收货人：{{kdxx? kdxx.grqch:'-'}}</span>
          <span>电话：{{kdxx? kdxx.yddhhm:'-'}}</span>
          <span>订单编号：<a href="https://www.ems.com.cn/queryList" target="_blank">{{paramData.waybillNo}}</a></span>
          <span> 收货地址：{{kdxx? kdxx.lxxxdz:'-'}}</span>
        </div>
        <div>
          <img :src="huojian">
        </div>
      </v-col>
    </v-row>
    <div class="divider"></div>
    <v-row class="flex" v-if="expressData.length!=0">
      <v-col cols="12" sm="12" md="6" lg="4">
        <v-stepper vertical class="bit-stepper">
          <div>
            <template>
              <v-stepper-step v-if="isSignin" complete step="" color="#9C9C9C" complete-icon="收">
                <span class="sj" style="margin-bottom:0">
                  [收货地址]{{kdxx? kdxx.lxxxdz:'-'}}
                </span>
              </v-stepper-step>
              <v-stepper-step v-if="!isSignin" complete step="" color="#15A873" complete-icon="收">
                <span class="sj" style="color:#15A873;margin-bottom:0">
                  [收货地址]{{kdxx? kdxx.lxxxdz:'-'}}
                </span>
              </v-stepper-step>
              <v-stepper-content step="">
              </v-stepper-content>
            </template>
            <v-divider style="display: none !important;"></v-divider>
          </div>
          <template v-for="(step, index) in expressData">
            <div :key="index">
              <template>
                <v-stepper-step complete step="" :color="index==0&&!isSignin? '#15A873':'#9C9C9C'" :complete-icon="step.icon">
                  <span class="bz" :style="index==0&&!isSignin?  'color:#15A873':''">
                    {{step.step}}
                  </span>
                </v-stepper-step>
                <v-stepper-content step="">
                  <template v-for="(jd,index1) in step.arr">
                    <div class="sj" :key="'nr' + index1">
                      <span class="py-0">
                        <div v-if="step.step=='运输中'" class="position"></div>
                        <span>{{'【' +jd.opOrgCity + '】'}}{{jd.opDesc}} </span>
                      </span>
                    </div>
                    <div class="sj" :key="'sj' + index1">{{ jd.opTime }}</div>
                  </template>
                </v-stepper-content>
              </template>
              <v-divider v-if="index < expressData.length - 1" style="display: none !important;"></v-divider>
            </div>
          </template>
        </v-stepper>
      </v-col>
    </v-row>
    <v-row v-else>
      <v-col cols="12">
        <div class="noDetail">当前邮件暂无轨迹信息！</div>
      </v-col>
    </v-row>
  </div>
</template>

<script>
export default {
  name: 'app',
  components: {},
  data() {
    return {
      huojian: require('../../assets/express/火箭.svg'),
      paramData: '',
      expressData: [],
      kdxx: '',
      showExpress: false,
      //是否已签收
      isSignin: false
    }
  },
  async mounted() {
    if (this.$route.query) {
      await this.$loading.show();
      this.paramData = this.$route.query;
      await this.getDetail()
      await this.getExpressDetail()
      await this.$loading.hide();
    }
  },
  methods: {
    async getDetail() {
      await this.$api.queryDetailData({ ywbh: this.paramData.ywbh }).then(async (res) => {
        let modulesData = await this.$bit.modulesDataFn(res)
        this.kdxx = modulesData.kdxx.filter(item => item.lb == this.paramData.type == 'jd' ? '将登快递信息' : '已登快递信息')[0]
      });
    },
    async getExpressDetail() {
      await this.$http
        .post("/adiAllPost/yth-ems-getOrderTrack", {
          ywbh: this.paramData.ywbh,
          waybillNo: this.paramData.waybillNo,
        }).then(res => {
          if (res.responseItems.length == 0) {
            this.showExpress = true
            return
          }
          // res.responseItems = res.responseItems.reverse()
          console.log(res.responseItems)
          let idx = undefined
          if (res.responseItems.filter(item => item.opCode == '704').length > 0) {
            res.responseItems.forEach((item, index) => {
              if (item.opCode == '704') {
                idx = index
              }
            })
            if (res.responseItems.slice(idx).some(item => item.opDesc.indexOf('已签收') != -1)) {
              this.isSignin = true
            }
            this.expressData.push({
              step: this.isSignin ? '已签收' : '派送中',
              icon: 'mdi-account',
              arr: res.responseItems.slice(idx).reverse()
            })
          }
          if (res.responseItems.filter(item => item.opCode != 704 && item.opCode != 203).length > 0) {
            this.expressData.push({
              step: '运输中',
              icon: 'mdi-truck',
              arr: idx ? res.responseItems.filter(item => item.opCode != '203').filter(itemAll => {
                return res.responseItems.slice(idx).every(itemPSZ => {
                  return itemAll.opCode != itemPSZ.opCode
                })
              }).reverse() : res.responseItems.filter(item => item.opCode != '203').reverse()
            })
          }
          if (res.responseItems.filter(item => item.opCode == '203').length > 0) {
            this.expressData.push({
              step: '已揽件',
              icon: 'mdi-truck',
              arr: res.responseItems.filter(item => item.opCode == '203')
            })
          }
          this.showExpress = true
        })
    }
  }
}
</script>

<style scoped>
* {
  padding: 0;
  margin: 0;
}
html,
body {
  height: 100%;
}
#app {
  height: 100%;
}
.flex {
  display: flex;
  justify-content: center;
  align-items: center;
}
.flex-s {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.title {
  font-size: 17px;
  font-weight: bold;
  color: #666666;
  line-height: 24px;
}
.left {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 15px 0 15px 24px;
}
.divider {
  width: 100%;
  height: 10px;
  background-color: #f2f2f2;
}
.bz {
  font-size: 17px;
  line-height: 24px;
}
.sj {
  font-size: 15px;
  opacity: 0.85;
  margin-bottom: 6px;
  padding: 0 3px;
}
.zw {
  min-height: 30px;
}
.v-stepper {
  overflow: visible;
  box-shadow: 0 0 0 transparent !important;
}
>>> .v-stepper__wrapper {
  overflow: visible !important;
}
.py-0 {
  position: relative;
}
.position {
  position: absolute;
  top: 8px;
  left: -30px;
  z-index: 999999999;
  width: 8px;
  height: 8px;
  background-color: #9c9c9c;
  border-radius: 50%;
}

.noDetail {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  width: 100%;
}
</style>