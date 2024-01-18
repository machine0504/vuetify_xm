<template>
  <v-container>
    <template v-if="cdxx">
      <div class="title">
        <div class="item">查档人信息:</div>
      </div>
      <v-divider></v-divider>
      <div class="content">
        <div class="item">
          <span class="item-key">姓名:</span>
          <span class="item-value">{{ cdxx.name }}</span>
        </div>
        <div class="item">
          <span class="item-key">证件号码:</span>
          <span class="item-value">{{ cdxx.idcard }}</span>
        </div>
        <div class="item">
          <span class="item-key">查档日期:</span>
          <span class="item-value">{{ cdxx.cdsj }}</span>
        </div>
        <v-divider></v-divider>
      </div>
      <div class="title">
        <div class="item">房屋信息:</div>
      </div>
      <v-divider></v-divider>
      <template v-if="cdxx.cdxx.length > 0">
        <div class="content" v-for="(item, index) in cdxx.cdxx" :key="index">
          <div class="item">
            <span class="item-key">姓名及证件号码:</span>
            <span class="item-value">{{
              item.firstname + "(" + item.idno + ")"
            }}</span>
          </div>
          <div class="item">
            <span class="item-key">权证号码:</span>
            <span class="item-value">{{ item.certno }}</span>
          </div>
          <div class="item">
            <span class="item-key">不动产坐落:</span>
            <span class="item-value">{{ item.brlocation }}</span>
          </div>
          <div class="item">
            <span class="item-key">用途:</span>
            <span class="item-value">{{ item.usage }}</span>
          </div>
          <div class="item">
            <span class="item-key">土地性质:</span>
            <span class="item-value">{{ item.landuse }}</span>
          </div>
          <div class="item">
            <span class="item-key">占有份额:</span>
            <span class="item-value">{{ item.sharetype }}</span>
          </div>
          <div class="item">
            <span class="item-key">建筑面积:</span>
            <span class="item-value">{{ item.buildarea }}</span>
          </div>
          <div class="item">
            <span class="item-key">套内面积:</span>
            <span class="item-value">/</span>
          </div>
          <div class="item">
            <span class="item-key">限制状态:</span>
            <span class="item-value">{{ item.xzzt }}</span>
          </div>
          <div class="item">
            <span class="item-key">抵押状态:</span>
            <span class="item-value">{{ item.dyzt }}</span>
          </div>
          <div class="item">
            <span class="item-key">竣工日期:</span>
            <span class="item-value">{{
              item.buildyear ? item.buildyear.split(" ")[0] : "/"
            }}</span>
          </div>
          <v-divider></v-divider>
        </div>
      </template>
    </template>
    <template v-if="cdxx_gzh">
      <div class="title">
        <div class="item">查档人信息:</div>
      </div>
      <v-divider></v-divider>
      <div class="content">
        <div class="item">
          <span class="item-key">姓名:</span>
          <span class="item-value">{{ cdxx_gzh.SQRQCH }}</span>
        </div>
        <div class="item">
          <span class="item-key">证件号码:</span>
          <span class="item-value">{{ cdxx_gzh.SQRZJHM }}</span>
        </div>
        <div class="item">
          <span class="item-key">查档日期:</span>
          <span class="item-value">{{ cdxx_gzh.DYRQ }}</span>
        </div>
        <v-divider></v-divider>
      </div>
      <div class="title">
        <div class="item">房屋信息:</div>
      </div>
      <v-divider></v-divider>
      <template v-if="cdxx_gzh.data.length > 0">
        <div
          class="content"
          v-for="(item, index) in cdxx_gzh.data"
          :key="index"
        >
          <div class="item">
            <span class="item-key">姓名及证件号码:</span>
            <span class="item-value">{{ item.RPNAME }}</span>
          </div>
          <div class="item">
            <span class="item-key">权证号码:</span>
            <span class="item-value">{{ item.CERTPOSTID }}</span>
          </div>
          <div class="item">
            <span class="item-key">不动产坐落:</span>
            <span class="item-value">{{ item.BRLOCATION }}</span>
          </div>
          <div class="item">
            <span class="item-key">用途:</span>
            <span class="item-value">{{ item.BRUSAGE }}</span>
          </div>
          <div class="item">
            <span class="item-key">土地性质:</span>
            <span class="item-value">{{ item.LANDTYPE }}</span>
          </div>
          <div class="item">
            <span class="item-key">占有份额:</span>
            <span class="item-value">{{ item.RIGHTRATIO }}</span>
          </div>
          <div class="item">
            <span class="item-key">建筑面积:</span>
            <span class="item-value">{{ item.BUILDAREA }}</span>
          </div>
          <div class="item">
            <span class="item-key">套内面积:</span>
            <span class="item-value">/</span>
          </div>
          <div class="item">
            <span class="item-key">限制状态:</span>
            <span class="item-value">{{ item.CFTYPE }}</span>
          </div>
          <div class="item">
            <span class="item-key">抵押状态:</span>
            <span class="item-value">{{ item.DYTYPE }}</span>
          </div>
          <div class="item">
            <span class="item-key">竣工日期:</span>
            <span class="item-value">{{
              item.JGRQ ? item.JGRQ.split(" ")[0] : "/"
            }}</span>
          </div>
          <v-divider></v-divider>
        </div>
      </template>
    </template>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      cdxx: null,
      cdxx_gzh: null,
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
      formattedDate: "",
    };
  },
  created() {
    this.getDqdate();
    if (this.$bit.deviceType == "Mobile") {
      window.bitPlugins
        .bitScan()
        .then((url) => {
          console.log(123, url);
          if (url.result.indexOf("ywbh") != -1) {
            url = url.result.replace(/ /g, ""); //去掉可能的空格
            var ywbh = url.split("ywbh:")[1];
            this.$http
              .post("/myhouse/business/codeVerification", {
                llywmc: "查档证明核验",
                ywbh: ywbh,
              })
              .then((res) => {
                console.log(res);
                if (res) {
                  this.cdxx = res;
                } else {
                  this.$confirm("查询无结果!", [
                    {
                      text: "知道了",
                      onPress: () => {
                        this.$router.push("/index");
                      },
                    },
                  ]);
                }
              });
          } else {
            //宝鸡微信公众号 二维码
            this.$http
              .post("/myhouse/business/codeVerification", {
                llywmc: "查档证明核验",
                activeid: url.result,
              })
              .then((res) => {
                console.log(res);
                if (res) {
                  this.cdxx_gzh = res;
                } else {
                  this.$confirm("查询无结果!", [
                    {
                      text: "知道了",
                      onPress: () => {
                        this.$router.push("/index");
                      },
                    },
                  ]);
                }
              });
          }
        })
        .catch((err) => {
          this.$confirm(err, [
            {
              text: "知道了",
            },
          ]);
        });
    } else {
      this.$confirm("请在手机APP中操作", [
        {
          text: "知道了",
          onPress: () => {
            this.$router.push("/index");
          },
        },
      ]);
    }
  },
  methods: {
    getDqdate() {
      var currentDate = new Date();
      var year = currentDate.getFullYear();
      var month = currentDate.getMonth() + 1;
      var day = currentDate.getDate();
      this.formattedDate = year + "-" + month + "-" + day;
    },
  },
};
</script>
<style lang="scss" scoped>
.title {
  .item {
    height: 30px;
    line-height: 30px;
    color: #ccc;
    font-size: 15px;
  }
}
.content {
  .item {
    color: #ccc;
    font-size: 14px;
    display: flex;
    padding: 4px 0;
    .item-key {
      display: block;
      width: 20%;
      // text-align: justify;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
    }
    .item-value {
      display: block;
      width: 80%;
      // text-align: right;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      align-items: center;
    }
  }
}
</style>