<template>
  <v-container>
    <go-back></go-back>
    <v-row dense>
      <v-col cols="12" v-for="item in index" :key="item">
        <v-card elevation="12">
          <v-card-title class="headline">我的房屋信息</v-card-title>
          <v-container>
            <v-chip class="ma-2" color="primary" text-color="white">
              <v-avatar left>
                <v-icon>mdi-account-circle</v-icon>
              </v-avatar>个人
            </v-chip>
            <v-row dense>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  color="#9575cd"
                  label="权证号"
                  clearable
                  v-model="qzh"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  color="#9575cd"
                  label="权利人"
                  clearable
                  v-model="qlr"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  color="#9575cd"
                  label="居民身份证"
                  clearable
                  v-model="zjhm"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  color="#9575cd"
                  label="共有情况"
                  clearable
                  v-model="gyqk"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  label="权利类型"
                  clearable
                  v-model="qllx"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-account-circle"
                  label="权利性质"
                  clearable
                  v-model="qlxz"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-chip class="ma-2" color="primary" text-color="white">
              <v-avatar left>
                <v-icon>mdi-home-analytics</v-icon>
              </v-avatar>房屋
            </v-chip>
            <v-row dense>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  color="#9575cd"
                  label="坐落"
                  clearable
                  v-model="zl"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  color="#9575cd"
                  label="不动产单元号"
                  clearable
                  v-model="bdcdyh"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  label="规划用途"
                  clearable
                  v-model="ghyt"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  label="建筑面积"
                  clearable
                  v-model="jzmj"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  label="套内建筑面积"
                  clearable
                  v-model="tnjzmj"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  label="建成时间"
                  clearable
                  v-model="jcsj"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  label="产权来源"
                  clearable
                  v-model="cqly"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-chip class="ma-2" color="primary" text-color="white">
              <v-avatar left>
                <v-icon>mdi-clipboard-flow</v-icon>
              </v-avatar>过户
            </v-chip>
            <v-row dense>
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
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-invert-colors"
                  color="#9575cd"
                  label="水户号"
                  v-model="zls"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-resistor"
                  color="#9575cd"
                  label="电户号"
                  v-model="gjdw"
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
            <v-btn color="info" dark @click="addHome">增加</v-btn>
            <v-btn color="success" dark>保存</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
      <back-top></back-top>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data: () => {
    return {
      houseInfo: [],
      qzh: "",
      qlr: "",
      zjhm: "",
      gyqk: "",
      qllx: "",
      qlxz: "",
      zl: "",
      bdcdyh: "",
      ghyt: "",
      jzmj: "",
      tnjzmj: "", //套内建筑面积
      jcsj: "",
      cqly: "",
      zls: "", //自来水
      zlsmc: "",
      gjdw: "", //国家电网
      trq: "", //天然气
      yxds: "", //有线电视
      index: 1,
    };
  },
  components: {
    backTop: () => import("../../../components/backtop/index"),
  },
  created() {},
  methods: {
    addHome() {
      this.index = this.index + 1;
    },
  },
};
</script>