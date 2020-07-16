<template>
  <v-container>
    <v-row dense v-if="iserr">
      <v-col cols="12" v-for="(item,index) in houseInfo" :key="index">
        <v-card elevation="12">
          <v-card-title class="headline">我的房屋信息{{index+1}}</v-card-title>
          <v-container>
            <v-chip class="ma-2" color="primary" text-color="white">
              <v-avatar left>
                <v-icon>mdi-account-circle</v-icon>
              </v-avatar>已登个人
            </v-chip>
            <v-row dense v-for="(item1,k) in item.yd_gr" :key="k">
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  color="#9575cd"
                  :value="item1.grqch"
                  label="权利人"
                  clearable
                  :disabled="index!==i"
                ></v-text-field>
              </v-col>
              <!-- <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  color="#9575cd"
                  :value="item1.zjhm"
                  label="身份证号码"
                  clearable
                  :disabled="index!==i"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  :value="item1.gyfe"
                  label="共有份额"
                  clearable
                  :disabled="index!==i"
                ></v-text-field>
              </v-col>-->
            </v-row>
            <v-chip
              class="ma-2"
              color="primary"
              text-color="white"
              @click="test(item.yd_f.zhlist[0].hlist)"
            >
              <v-avatar left>
                <v-icon>mdi-home-analytics</v-icon>
              </v-avatar>已登房屋
            </v-chip>
            <v-row dense v-for="(item2,m) in item.yd_f.zhlist[0].hlist" :key="'info'+m">
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  color="#9575cd"
                  :value="item2.hdjdydm"
                  label="户登记单元代码"
                  clearable
                  :disabled="index!==i"
                ></v-text-field>
              </v-col>
              <!-- <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  color="#9575cd"
                  :value="item2.hh"
                  label="户号"
                  clearable
                  :disabled="index!==i"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  v-model="dy"
                  label="单元"
                  clearable
                ></v-text-field>
              </v-col>-->
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  :value="item2.zl"
                  label="坐落"
                  :disabled="index!==i"
                  clearable
                ></v-text-field>
              </v-col>
              <!-- <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  v-model="jzjg"
                  label="建筑结构"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  :value="item2.ghyt"
                  label="规划结构"
                  :disabled="index!==i"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  :value="item2.jzmj+'㎡'"
                  label="建筑面积"
                  :disabled="index!==i"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  v-model="tnjzmj"
                  label="套内建筑面积"
                  clearable
                ></v-text-field>
              </v-col>-->
            </v-row>
            <!-- <v-chip class="ma-2" color="primary" text-color="white">
              <v-avatar left>
                <v-icon>mdi-shield-key</v-icon>
              </v-avatar>已登权利
            </v-chip>-->
            <!-- <v-row dense>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-shield-key"
                  v-model="djdydm"
                  label="登记单元代码"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-shield-key"
                  v-model="qlxz"
                  label="权利性质"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-shield-key"
                  :value="item.yd_ql.syq.gyqk"
                  label="共有情况"
                  :disabled="index!==i"
                  clearable
                ></v-text-field>
              </v-col>
            </v-row>-->
            <v-chip class="ma-2" color="primary" text-color="white">
              <v-avatar left>
                <v-icon>mdi-clipboard-flow</v-icon>
              </v-avatar>联动过户
            </v-chip>
            <v-row dense>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-invert-colors"
                  color="#9575cd"
                  label="自来水户号"
                  v-model="zls"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-rename-box"
                  color="#9575cd"
                  label="自来水公司名称"
                  v-model="zlsmc"
                  clearable
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-resistor"
                  color="#9575cd"
                  label="国家电网户号"
                  v-model="gjdw"
                  clearable
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-diving-scuba-tank"
                  color="#9575cd"
                  label="天然气户号"
                  v-model="trq"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-rename-box"
                  color="#9575cd"
                  label="天然气公司名称"
                  v-model="trq"
                  clearable
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row dense>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-monitor-eye"
                  color="#9575cd"
                  label="有线电视户号"
                  v-model="yxds"
                  clearable
                ></v-text-field>
              </v-col>
            </v-row>
          </v-container>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="success" @click="save(index)" dark>保存</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
      <back-top></back-top>
    </v-row>
  </v-container>
</template>
<script>
import backTop from '../../../components/backtop/index'
export default {
  data: () => {
    return {
      houseInfo: [],
      i: -1,
      dy: "", //单元
      jzjg: "", //建筑结构
      tnjzmj: "", //套内建筑面积
      djdydm: "", //登记单元代码
      qlxz: "", //权利性质
      zls: "", //自来水
      zlsmc: "",
      gjdw: "", //国家电网
      trq: "", //天然气
      yxds: "", //有线电视
      iserr: false
    };
  },
  components:{
    backTop
  },
  created() {
    this.$http
      .post("/v1/business/searchHouse", {
        // code: "A11B928E87E1913E7F346B3F63D740C5",
        // grqch: "邹花叶",
        // zjhm: "342823197001041948"
      })
      .then(res => {
        console.log(res);
        if (res.fwxx.length === 0) {
          this.$confirm("暂未查询到房屋数据?", [
            {
              text: "暂不需要",
              onPress: () => {
                this.$router.replace("/user");
              }
            },
            {
              text: "前往录入",
              onPress: () => {
                this.$router.replace("/entry");
              }
            }
          ]);
        } else {
          res.fwxx.forEach(item => {
            this.houseInfo.push(item);
            this.iserr = true;
          });
        }
      });
  },
  methods: {
    //保存
    save(index) {},
    test(e) {
      console.log(e);
    }
  }
};
</script>