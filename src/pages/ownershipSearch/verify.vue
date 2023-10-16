<template>
  <div>
    <v-row class="pa-0 ma-0">
      <div class="top">核验结果</div>
      <div class="item" style="padding:12px 0 12px 12px;border-bottom: 1px dashed #777778;">
        <span>查档人信息：</span>
      </div>
      <div class="box">
        <div class="item">
          <span>姓名：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>证件号码：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>查档日期：</span>
          <span>111</span>
        </div>
      </div>
      <!-- <div class="item" style="padding:12px 0 12px 12px">
        <span>无房屋信息</span>
      </div> -->
      <div class="item" style="padding:12px 0 12px 12px; border-bottom: 1px dashed #777778;">
        <span>房屋信息：</span>
      </div>
      <div class="box">
        <div class="item">
          <span>姓名及证件号码：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>权证号码：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>不动产坐落：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>用途：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>土地用途：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>共有方式：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>建筑面积：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>限制状态：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>抵押状态：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>异议状态：</span>
          <span>111</span>
        </div>
        <div class="item">
          <span>竣工日期：</span>
          <span>111</span>
        </div>
      </div>
    </v-row>
  </div>
</template>
<script>
export default {
  name: '',
  data() {
    return {
      ywbh: ''
    }
  },
  mounted() {
    if (this.$route.query.ywbh) {
      this.ywbh = this.$route.query.ywbh
      this.getInfo()
    }
  },
  methods: {
    getInfo() {
      this.$loading.show()
      this.$http.post("/queryBjgrfwxx", { ywbh: this.ywbh }).then(res => {
        this.$loading.hide()
      })
    },
  },

}
</script>
<style scoped >
.top {
  height: 50px;
  width: 100%;
  text-align: center;
  background-color: #4485fd;
  color: #fff;
  line-height: 50px;
}
.box {
  padding: 12px;
  border-bottom: 1px dashed #777778;
  width: 100%;
}
.item {
  height: 30px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #777778;
}
</style>