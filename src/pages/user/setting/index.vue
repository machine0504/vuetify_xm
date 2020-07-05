
<template>
  <v-container>
    <v-toolbar color="primary" dark flat>
      <v-icon>mdi-silverware</v-icon>
      <v-toolbar-title>权限管控</v-toolbar-title>
    </v-toolbar>
    <v-card max-height="400" style="overflow:auto">
      <v-treeview
        selectable
        selected-color="red"
        :items="items"
        hoverable
        rounded
        v-model="itemKey"
        @input="selectData"
      ></v-treeview>
    </v-card>
    <v-row>
      <v-col cols="12" md="6">
        <v-select label="选择系统名称" :items="xtmc" @change="selectXtmc" v-model="val1"></v-select>
      </v-col>
      <v-col cols="12" md="6">
        <v-select label="选择单位类别" :items="dwlb" @change="selectDwlb" v-model="val2"></v-select>
      </v-col>
      <v-col cols="12">
        <v-card>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="success" @click="sureData">确认授权</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      dwlb: ["开发企业", "银行", "住建/房管", "资规局","消费者"],
      xtmc: ["全部", "一体化", "交易", "公共"],
      val1: "全部",
      val2: "开发企业",
      items: [],
      newarr: [],
      itemKey: [],
    };
  },
  async created() {
    await this.selectSystem();
    await this.selectMenu();
  },
  methods: {
    //获取系统菜单
    async selectSystem(val = "") {
      await this.$http.get(`/qx/menus/all?xtmc=${val}`).then(res => {
        console.log(res);
        this.items = res;
        this.items.forEach(value => {
          value.id = value.ywdyxh;
          value.name =
            value.hdmc +
            "|" +
            value.ywdyxh +
            "|" +
            value.llywmc +
            "|" +
            value.xtmc;
          delete value.ywdyxh;
          delete value.hdmc;
          value.children.forEach(val => {
            val.id = val.ywdyxh;
            val.name = val.hdmc;
            delete val.ywdyxh;
            delete val.hdmc;
          });
        });
      });
    },
    //获取单位菜单
    async selectMenu(val = "开发企业", itm = "") {
      await this.$http
        .post("/qx/management/getGrantBySsdwlb", {
          ssdwlb: val,
          xtmc: itm
        })
        .then(res => {
          console.log(res);
          this.itemKey = res;
        });
    },
    //选择系统名称
    selectXtmc(e) {
      if (e === "全部") {
        this.val1 = "";
      } else {
        this.val1 = e;
      }
      this.selectSystem(this.val1);
    },
    //选择单位类别
    selectDwlb(e) {
      this.val2 = e;
      this.selectMenu(this.val2, this.val1);
    },
    //选中数据
    selectData(e) {
      console.log(e);
      let newarr = [];
      this.items.forEach(item => {
        item.children.forEach(val => {
          if (e.includes(val.id)) {
            newarr.push(item.id);
          }
        });
      });
      this.newarr = [...new Set(this.newarr)];
      this.newarr = newarr.concat(e);
      console.log(this.newarr);
    },
    //确认授权
    sureData() {
      this.$http
        .post("/qx/management/grant/forDefault", {
          ssdwlb: this.val2,
          xtmc: this.val1,
          authList: this.newarr
        })
        .then(res => {
          console.log(res);
        });
    }
  }
};
</script>
