<template>
  <v-container fluid>
    <go-back></go-back>
    <p class="display-1 text--primary">统一资源关系</p>
    <v-card outlined v-for="(item,i) in item" :key="i" style="margin-bottom:16px">
      <v-card-actions>
        <v-spacer>关系{{i+1}}</v-spacer>
        <!-- <v-btn dark color="error" fab x-small @click="deleteNum(i)" v-if="show">
          <v-icon size="24">mdi-minus</v-icon>
        </v-btn> -->
        <!-- <v-btn dark color="info" fab x-small @click="noShow(i)" v-if="show">
          <v-icon size="24">mdi-menu-down</v-icon>
        </v-btn>
        <v-btn dark color="info" fab x-small @click="openShow()" v-else>
          <v-icon size="24">mdi-menu-up</v-icon>
        </v-btn> -->
      </v-card-actions>
      <v-card-text v-if="i!==num||show">
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-autocomplete
              v-model="name"
              :items="items"
              :loading="isLoading"
              :search-input.sync="search"
              color="#9575cd"
              hide-no-data
              item-text="Description"
              item-value="API"
              label="统一资源标识名称"
              prepend-icon="mdi-cog"
              dense
              flat
              cache-items
              solo-inverted
              filled
              item-color
              @change="sureData(i)"
            ></v-autocomplete>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-autocomplete
              v-model="name1"
              :items="items1"
              :loading="isLoading1"
              :search-input.sync="search1"
              color="#9575cd"
              hide-no-data
              item-text="Description"
              item-value="API"
              label="服务器名称"
              prepend-icon="mdi-database"
              dense
              flat
              cache-items
              solo-inverted
              filled
              item-color
              @change="sureData1(i)"
            ></v-autocomplete>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="知识生效时间" v-model="item.zssxsj"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="知识失效时间" v-model="item.zssxsj2"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-book-open-page-variant"
              label="知识单价"
              color="#9575cd"
              v-model="item.zsdj"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-alpha-s-circle"
              label="知识金额"
              color="#9575cd"
              v-model="item.zsje"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
    <v-container fluid>
      <v-row justify="end">
        <!-- <v-btn color="error" @click="addNum" large style="margin-right:16px">添加</v-btn> -->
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
      items: [],
      items1: [],
      search: null,
      search1: null,
      isLoading: false,
      isLoading1: false,
      name: "",
      name1: "",
      show: true,
      num: 0,
      tyzybsxh: "",
      fwqxh: "",
      listShow: true,
    };
  },
  created() {
    if (sessionStorage.getItem("resource")) {
      let data = JSON.parse(sessionStorage.getItem("resource"));
      // this.name = data.tyzybsmc;
      // this.name1 = data.yfwqmc;
      this.item.push(data);
    } else {
      this.item.push({
        // tyzybsmc:"",
        // yfwqmc:"",
        zssxsj: "",
        zssxsj2: "",
        zsdj: "",
        zsje: "",
      });
    }
  },
  destroyed() {
    sessionStorage.removeItem("resource");
  },
  watch: {
    search(val) {
      val && val !== this.name && this.selectUnit(val);
    },
    search1(val) {
      val && val !== this.name1 && this.selectUnit1(val);
    },
  },
  methods: {
    selectUnit(v) {
      this.$http
        .post("/bms/tyzybs/page", {
          lb: v,
        })
        .then((res) => {
          this.items = [];
          if (res.rows.length > 0) {
            res.rows.forEach((v) => {
              this.items.push(v.lb + "/" + v.mc);
            });
          }
          this.isLoading = false;
        });
    },
    selectUnit1(v) {
      this.$http
        .post("/bms/yfwq/page", {
          lb: v,
        })
        .then((res) => {
          this.items1 = [];
          console.log(112,res)
          if (res.rows.length > 0) {
            res.rows.forEach((v) => {
              this.items1.push(v.lb + "/" + v.mc);
            });
          }
          this.isLoading1 = false;
        });
    },
    sureData(e) {
      this.$http
        .post("/bms/tyzybs/page", {
          lb: this.name.split("/")[0],
          mc: this.name.split("/")[1],
        })
        .then((res) => {
          console.log(this.name.split("/")[0], this.name.split("/")[1]);
          console.log(res);
          this.item[e].tyzybsxh = res.rows[0].xh;
        });
    },
    sureData1(e) {
      this.$http
        .post("/bms/yfwq/page", {
          lb: this.name1.split("/")[0],
          mc: this.name1.split("/")[1],
        })
        .then((res) => {
          this.item[e].fwqxh = res.rows[0].xh;
        });
    },
    saveData() {
      this.$http
        .post("/bms/tyzygx/save", {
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
        zssxsj: "",
        zssxsj2: "",
        zsdj: "",
        zsje: "",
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