<template>
  <v-container>
    <go-back></go-back>
    <v-tabs fixed-tabs background-color="purple" dark height="64">
      <v-tab v-for="(item,i) in xtmc" :key="i" @click="selectXtmc(item)">{{item}}</v-tab>
    </v-tabs>
    <v-tabs fixed-tabs background-color="pink" dark height="64">
      <v-tab v-for="(item,i) in dwlb" :key="i" @click="selectDwlb(item)">{{item}}</v-tab>
    </v-tabs>
    <v-toolbar color="primary" dark flat>
      <v-icon>mdi-silverware</v-icon>
      <v-toolbar-title>权限管控</v-toolbar-title>
      <v-text-field
        v-model="search"
        label="查询菜单ID"
        dark
        flat
        solo-inverted
        hide-details
        clearable
        clear-icon="mdi-close-circle-outline"
      ></v-text-field>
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
        :search="search"
        :filter="filter"
      ></v-treeview>
    </v-card>
    <v-row>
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
      dwlb: [],
      xtmc: ["全部", "一体化", "交易", "公共"],
      val1: "",
      val2: "开发企业",
      items: [],
      newarr: [],
      itemKey: [],
      //搜索功能
      search: null,
      select: null
    };
  },
  async created() {
    JSON.parse(window.localStorage.getItem("tempSelectList")).dwlx.forEach(v=>{
      this.dwlb.push(v.dicvalue)
    })
    await this.selectSystem();
    await this.selectMenu();
  },
  computed: {
    filter() {
      return (item, search, textKey) => item[textKey].indexOf(search) > -1;
    }
  },
  methods: {
    //获取系统菜单
    async selectSystem(val = "") {
      await this.$http.get(`/qx/menus/all?xtmc=${val}`).then(res => {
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
          res = res.filter(item => {
            let list = this.items.map(v => v.id);
            return !list.includes(item);
          });
          this.itemKey = [...new Set(res)];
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
      let newarr = [];
      this.items.forEach(item => {
        item.children.forEach(val => {
          if (e.includes(val.id)) {
            newarr.push(item.id);
          }
        });
      });
      this.newarr = newarr.concat(e);
      this.newarr = [...new Set(this.newarr)];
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
          this.$message.success("授权成功");
          this.$router.replace("/user");
        });
    }
  }
};
</script>

