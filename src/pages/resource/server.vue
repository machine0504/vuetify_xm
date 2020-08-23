<template>
  <v-container fluid>
    <go-back></go-back>
    <p class="display-1 text--primary">云服务器</p>
    <v-card outlined v-for="(item,i) in item" :key="i" style="margin-bottom:16px">
      <v-card-actions>
        <v-spacer>服务器{{i+1}}</v-spacer>
        <v-btn dark color="error" fab x-small @click="deleteNum(i)" v-if="show">
          <v-icon size="24">mdi-minus</v-icon>
        </v-btn>
        <v-btn dark color="info" fab x-small @click="noShow(i)" v-if="show">
          <v-icon size="24">mdi-menu-down</v-icon>
        </v-btn>
        <v-btn dark color="info" fab x-small @click="openShow()" v-else>
          <v-icon size="24">mdi-menu-up</v-icon>
        </v-btn>
      </v-card-actions>
      <v-card-text v-if="i!==num||show">
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-badge-account-horizontal-outline"
              label="类别"
              color="#9575cd"
              v-model="item.lb"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-book-open-page-variant" label="名称" color="#9575cd" v-model="item.mc"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-format-list-numbered" label="编码" color="#9575cd" v-model="item.bm"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxs(item.lxObj)"
              v-model="item.lxObj.lxs"
              label="行政区划-省"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxshi(item.lxObj)"
              v-model="item.lxObj.lxshi"
              label="行政区划-市"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxqx(item.lxObj)"
              v-model="item.lxObj.lxqx"
              label="行政区划-区县"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-microsoft-internet-explorer" label="IP" color="#9575cd" v-model="item.ip"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-account" label="别名" color="#9575cd" v-model="item.bm2"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="服务器生效时间" v-model="item.fwqsxsj"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="服务器失效时间" v-model="item.fwqsxsj2"></bit-date>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    <v-container fluid>
      <v-row justify="end">
        <v-btn color="error" @click="addNum" large style="margin-right:16px">添加</v-btn>
        <v-btn color="success" @click="saveData" large>保存</v-btn>
      </v-row>
    </v-container>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      item: [],
      show: true,
      num: 0,
    };
  },
  created() {
    if (sessionStorage.getItem("resource")) {
      console.log(this.item);
      let data = JSON.parse(sessionStorage.getItem("resource"));
      this.item.push(data);
    } else {
      this.item.push({
        lxObj: {
          lxs: "",
          lxshi: "",
          lxqx: "",
        },
        lb: "",
        mc: "",
        bm: "",
        ip: "",
        bm2: "",
        fwqsxsj: "",
        fwqsxsj2: "",
        xh: "",
      });
    }
  },
  destroyed() {
    sessionStorage.removeItem("resource");
  },
  methods: {
    saveData() {
      this.$http
        .post("/bms/yfwq/save", {
          data: this.item,
        })
        .then((res) => {
          if (res) {
            this.$message.success("保存成功");
            this.$router.replace(`/resourcelist?id=${this.$route.query.id}`);
          }
        });
    },
    addNum() {
      this.item.push({
         lxObj: {
          lxs: "",
          lxshi: "",
          lxqx: "",
        },
        lb: "",
        mc: "",
        bm: "",
        ip: "",
        bm2: "",
        fwqsxsj: "",
        fwqsxsj2: "",
        xh: "",
      });
    },
    noShow(e) {
      this.show = false;
      this.num = e;
    },
    deleteNum(e) {
      let array = [];
      this.item.forEach((v, i) => {
        if (i !== e) {
          array.push(v);
        }
      });
      this.item = array;
    },
    openShow() {
      this.show = true;
    },
  },
};
</script>