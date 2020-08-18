<template>
  <v-container fluid>
    <v-card outlined>
      <v-card-text>
        <p class="display-1 text--primary">统一资源标识</p>
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-badge-account-horizontal-outline"
              label="类别"
              color="#9575cd"
              v-model="LB"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-book-open-page-variant"
              label="名称"
              color="#9575cd"
              v-model="MC"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-map-marker" label="编码" color="#9575cd" v-model="BM"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxs(lxObj)"
              v-model="lxObj.lxs"
              label="行政区划-省"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxshi(lxObj)"
              v-model="lxObj.lxshi"
              label="行政区划-市"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxqx(lxObj)"
              v-model="lxObj.lxqx"
              label="行政区划-区县"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-clipboard-list-outline"
              label="乡镇街道办"
              color="#9575cd"
              v-model="XZJDB"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-account" label="社区村组" color="#9575cd" v-model="SQCZ"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-book-open-outline"
              label="scheme"
              color="#9575cd"
              v-model="SCHEME"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-smart-card-outline"
              label="user"
              color="#9575cd"
              v-model="USER"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-account-check"
              label="password"
              color="#9575cd"
              v-model="PASSWORD"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-card-account-details-star-outline"
              label="host"
              color="#9575cd"
              v-model="HOST"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-cellphone-iphone"
              label="port"
              color="#9575cd"
              v-model="PORT"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-cellphone-iphone"
              label="path"
              color="#9575cd"
              v-model="PATH"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="error">添加</v-btn>
        <v-btn color="success" @click="saveData">保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      lxObj: {
        lxs: "",
        lxshi: "",
        lxqx: "",
      },
      LB: "",
      MC: "",
      BM: "",
      XZJDB: "",
      SQCZ: "",
      SCHEME: "",
      USER: "",
      PASSWORD: "",
      HOST: "",
      PORT: "",
      PATH: "",
      id:""
    };
  },
  created() {
      if(this.$route.params.data){
          let data=JSON.parse(this.$route.params.data)
          console.log(data)
          this.BM=data.bm
          this.LB=data.lb
          this.MC=data.mc
          this.XZJDB=data.xzjdb
          this.SQCZ=data.sqcz
          this.SCHEME.scheme
          this.USER=data.user
          this.PASSWORD=data.password
          this.HOST=data.host
          this.PORT=data.port
          this.PATH=data.path
          this.lxObj.lxqx=data.xzqh.lxqx
          this.lxObj.lxs=data.xzqh.lxs
          this.lxObj.lxshi=data.xzqh.lxshi
          this.id=data.xh
      }
  },
  methods: {
    saveData() {
      this.$http
        .post("/bms/tyzybs/save", {
          data: [
            {
              xh:this.id,
              lb: this.LB,
              mc: this.MC,
              bm: this.BM,
              xzqh: this.lxObj,
              xzjdb: this.XZJDB,
              sqcz: this.SQCZ,
              scheme: this.SCHEME,
              user: this.USER,
              password: this.PASSWORD,
              host: this.HOST,
              port: this.PORT,
              path: this.PATH,
            },
          ],
        })
        .then((res) => {
          if (res) {
            this.$message.success("保存成功");
            this.$router.replace("/resource/list");
          }
        });
    },
  },
};
</script>