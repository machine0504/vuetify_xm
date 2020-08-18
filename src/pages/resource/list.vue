<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12" sm="6">
        <v-text-field v-model="name" color="#9575cd" label="名称" prepend-icon="mdi-domain" dense></v-text-field>
      </v-col>
      <v-col cols="12" sm="6">
        <v-btn color="info" @click="sureData">搜索</v-btn>
      </v-col>
    </v-row>
    <v-card outlined v-if="items.length>0">
      <v-list rounded>
        <v-subheader>搜索结果</v-subheader>
        <v-list-item-group color="primary">
          <v-list-item v-for="(item, i) in items" :key="i">
            <v-list-item-icon>
              <!-- <v-icon>mdi-clock</v-icon> -->
              {{i+1}}
            </v-list-item-icon>
            <div>
              <span class="text">类别:{{item.mc}}</span>
              <span class="text">名称:{{item.mc}}</span>
              <span class="text">编码:{{item.bm}}</span>
              <v-btn color="error" @click="deletedata(item,item.xh)">删除</v-btn>
              <v-btn color="info" @click="gopage(item)">编辑</v-btn>
            </div>
          </v-list-item>
        </v-list-item-group>
      </v-list>

      <!-- <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="error">删除</v-btn>
        <v-btn color="info">编辑</v-btn>
      </v-card-actions>-->
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      name: "",
      items: [],
    };
  },
  created() {
    this.$http
      .post("/bms/tyzybs/page", {
        mc: "",
      })
      .then((res) => {
        this.items = res.rows;
        if (this.items.length === 0) {
          this.$confirm("搜索不到数据", [
            {
              text: "好的,去添加",
              onPress: () => {
                this.$router.replace("/resource/identify");
              },
            },
          ]);
        }
      });
  },
  methods: {
    sureData() {
      this.$http
        .post("/bms/tyzybs/page", {
          mc: this.name,
        })
        .then((res) => {
          console.log(res);
          this.items = res.rows;
        });
    },
    gopage(e) {
      this.$router.push({
        name: "identify",
        params: {
          data: JSON.stringify(e),
        },
      });
    },
    deletedata(v, e) {
      this.$http.get(`/bms/tyzybs/delete/${e}`).then((res) => {
        console.log(res);
        if (res) {
        }
      });
    },
  },
};
</script>
<style scoped>
.text {
  font-size: 16px;
  margin-right: 16px;
  width: auto;
}
</style>