<template>
  <v-container>
    <template v-if="cdxx&&cdxx.checkType=='bdcqzm'">
      <div class="title">
        <div class="item">登记证明信息:</div>
      </div>
      <div class="zd">
        <div class="item-key">登记证明号:</div>
        <div class="item_val">{{cdxx.zmh}}</div>
      </div>
     <div class="zd">
        <div class="item-key">登记时间:</div>
        <div class="item_val">{{cdxx.djsj}}</div>
      </div>
     <div class="zd">
        <div class="item-key">证明权利或事项:</div>
        <div class="item_val">{{cdxx.zmqlhsx}}</div>
      </div>
     <div class="zd">
        <div class="item-key">权利人:</div>
        <div class="item_val">{{cdxx.qlr}}</div>
      </div>
     <div class="zd">
        <div class="item-key">义务人:</div>
        <div class="item_val">{{cdxx.ywr}}</div>
      </div>
     <div class="zd">
        <div class="item-key">坐落:</div>
        <div class="item_val">{{cdxx.zl}}</div>
      </div>
     <div class="zd">
        <div class="item-key">不动产单元号:</div>
        <div class="item_val">{{cdxx.bdcdyh}}</div>
      </div>
     <div class="zd">
        <div class="item-key">其它:</div>
        <div class="item_val" v-html="cdxx.qt"></div>
      </div>
     <div class="zd">
        <div class="item-key">附记:</div>
        <div class="item_val" v-html="cdxx.fj"></div>
      </div>
    </template>
    <template v-if="cdxx&&cdxx.checkType=='bdcqzs'">
      <div class="title">
        <div class="item">不动产权证信息:</div>
      </div>
      <div class="zd">
        <div class="item-key">登记证号:</div>
        <div class="item_val">{{cdxx.qzh}}</div>
      </div>
     <div class="zd">
        <div class="item-key">登记时间:</div>
        <div class="item_val">{{cdxx.djsj}}</div>
      </div>
     <div class="zd">
        <div class="item-key">权利人:</div>
        <div class="item_val">{{cdxx.qlr}}</div>
      </div>
     <div class="zd">
        <div class="item-key">共有情况:</div>
        <div class="item_val">{{cdxx.gyqk}}</div>
      </div>
     <div class="zd">
        <div class="item-key">坐落:</div>
        <div class="item_val">{{cdxx.zl}}</div>
      </div>
     <div class="zd">
        <div class="item-key">不动产单元号:</div>
        <div class="item_val">{{cdxx.bdcdyh}}</div>
      </div>
     <div class="zd">
        <div class="item-key">权利类型:</div>
        <div class="item_val">{{cdxx.qllx}}</div>
      </div>
     <div class="zd">
        <div class="item-key">权利性质:</div>
        <div class="item_val">{{cdxx.qlxz}}</div>
      </div>
     <div class="zd">
        <div class="item-key">用途:</div>
        <div class="item_val">{{cdxx.yt}}</div>
      </div>
     <div class="zd">
        <div class="item-key">面积:</div>
        <div class="item_val">{{cdxx.mj}}</div>
      </div>
     <div class="zd">
        <div class="item-key">使用期限:</div>
        <div class="item_val" v-html="cdxx.syqx"></div>
      </div>
     <div class="zd">
        <div class="item-key">权利其它情况:</div>
        <div class="item_val" v-html="cdxx.qlqtzk"></div>
      </div>
     <div class="zd">
        <div class="item-key">附记:</div>
        <div class="item_val" v-html="cdxx.fj"></div>
      </div>
    </template>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      cdxx: null,
      grInfo: JSON.parse(localStorage.getItem("_userinfo")),
    };
  },
  created() {
    if (this.$bit.deviceType == "Mobile") {
      window.bitPlugins.bitScan().then((url) => {
        // let url='{"id":"202312180376","stanid":"1622","certid":"1895304","type":"1"}'
        console.log(123,url)
        url=JSON.parse(url.result)
        url.llywmc='证书证明核验'
        this.$http
          .post("/myhouse/business/codeVerification", url)
          .then((res) => {
            console.log(res);
            if(res){
                this.cdxx = res;
                let djsj_year=res.fj.substring(5,9)
                let djsj_month=res.fj.substring(9,11)
                let djsj_day=res.fj.substring(11,13)
                let djsj=djsj_year+'-'+djsj_month+'-'+djsj_day
                this.cdxx.djsj=djsj
            }else{
                this.$confirm('查询无结果!',[{
                    text:'知道了',
                    onPress:()=>{
                        this.$router.push("/index");
                    }
                }])
            }
          });
      }).catch(err=>{
        this.$confirm(err,[{
            text:'知道了'
        }])
      })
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
};
</script>
<style lang="scss" scoped>
.title {
  .item {
    height: 32px;
    line-height: 32px;
    color: #ccc;
    font-size: 14px;
  }
}
.zd {
    padding: 4px 0;
    .item_key{
        font-weight: bold;
    }
    .item_val{
        font-size: 14px;
        color: #ccc;
        margin-top: 4px;
    }
}
</style>