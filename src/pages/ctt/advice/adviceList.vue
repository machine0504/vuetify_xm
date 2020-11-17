<template>
  <div>
    <div class="header_adcice">
      <div class="advice"><span>常见问题</span></div>
      <div class="advice_nav" >
        <v-row justify="center">
          <v-expansion-panels multiple accordion  :value="expanded">
            <v-expansion-panel v-for="(item,index) in list" :key="item.id" style=" margin-bottom:10px;">
              <v-expansion-panel-header>问题{{index+1}}: <span class="header-text">{{item.name}}</span></v-expansion-panel-header>
              <v-expansion-panel-content style="padding-left:10px;">
                {{item.advice}}
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat.
              </v-expansion-panel-content>
            </v-expansion-panel>
          </v-expansion-panels>
        </v-row>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      expanded: [0,1,2,3,4,5],//默认展开前五个问题
      list: [],
    };
  },
  created() {
    this.list = [
      { id: 1, name: "卖房流程反馈", advice: "反应慢 等待时间长 " },
      { id: 2, name: "购房流程反馈", advice: "选房 支付 " },
      { id: 3, name: "车库反馈", advice: "车位数 少 空间 " },
      { id: 4, name: "房间格局反馈", advice: "选房 规格 " },
      { id: 5, name: "住户反馈", advice: "面积 地理位置 " },
      { id: 6, name: "优惠活动", advice: "购房优惠 车位优惠 " },
      { id: 7, name: "App使用", advice: "闪退 功能异常 " },
      { id: 8, name: "其他问题", advice: "其他 " },
      { id: 9, name: "好评", advice: "赞一下 " },
    ];
  },
};
</script>

<style lang="scss" scoped>
$bgcolor: #f0e3ee;
.header_adcice {
  text-align: left;
  font-size: 12px;
  .advice {
    background-color: $bgcolor;
    height: 40px;
    line-height: 40px;
    span {
      color: #409eff;
      margin-left: 10px;
    }
  }
  .advice_nav {
    width: 100%;
    height: 100%;
    margin-top: 15px;
    .header-text{
      color: #ff9857;
      font-size: 14px;
    }
  }
}
.content {
  height: 30px;
  line-height: 30px;
  font-size: 14px;
  padding-left: 5px;
  color: #757474;
  background-color: #f0e3ee;
  text-align: left;
}
.IputList {
  margin-top: 20px;
  text-align: left;
}
.mdi-chevron-right {
  width: 12px;
  height: 12px;
}
</style>