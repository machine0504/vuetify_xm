<template>
  <v-container>
    <v-row dense>
      <v-col cols="12" v-for="(item,index) in houseInfo" :key="index">
        <v-card elevation="12">
          <v-card-title class="headline">我的房屋信息{{index+1}}</v-card-title>
          <v-container>
            <v-row dense v-for="(item1,k) in item" :key="k">
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-home-analytics"
                  placeholder="请输入房屋坐落/建筑面积"
                  color="#9575cd"
                  :value="item1.zl+'/'+item1.jzmj+'㎡'"
                  label="房屋坐落/建筑面积"
                  clearable
                  :disabled="index!==i"
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-invert-colors"
                  color="#9575cd"
                  label="自来水户号"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-resistor"
                  color="#9575cd"
                  label="电气户号"
                  clearable
                ></v-text-field>
              </v-col>
              <v-col cols="12" sm="4" lg="3">
                <v-text-field
                  dense
                  prepend-icon="mdi-diving-scuba-tank"
                  color="#9575cd"
                  label="天然气户号"
                  clearable
                ></v-text-field>
              </v-col>
            </v-row>
          </v-container>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="#00BCD4" @click="save(index)" dark v-if="index===i">保存</v-btn>
            <v-btn color="#00BCD4" @click="edit(index)" :disabled="index===i" :dark="index!==i">编辑</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data: () => {
    return {
      houseInfo: [],
      i: -1
    };
  },
  created() {
    // this.$http
    //   .post("/v1/business/searchHouse", {
    //     // code: "A11B928E87E1913E7F346B3F63D740C5",
    //     // grqch: "邹花叶",
    //     // zjhm: "342823197001041948"
    //   })
    //   .then(res => {
    //     console.log(res);
    //     if (res.fwxx.length === 0) {
    //       this.$confirm("暂未查询到房屋数据?", [
    //         {
    //           text: "暂不需要",
    //           onPress: () => {
    //             this.$router.replace("/user");
    //           }
    //         },
    //         {
    //           text: "前往购买",
    //           onPress: () => {
    //             this.$router.replace("/list");
    //           }
    //         }
    //       ]);
    //     } else {
    //       for (let i in res.fwxx) {
    //         this.houseInfo.push(res.fwxx[i].h);
    //       }
    //     }
    //   });
    this.$router.replace('/entry')
  },
  methods: {
    //编辑
    edit(index) {
      this.i = index;
    },
    //保存
    save(index) {
      this.i = -1;
    }
  }
};
</script>