<template>
  <v-container fluid>
    <div class="search" v-if="!dialog">
      <v-text-field
        placeholder="请输入单位名称"
        filled
        rounded
        dense
        v-model="search_dwqch"
        background-color="#fff"
        color="#ccc"
        @input="selectDwFn"
        prepend-inner-icon="mdi-cloud-search-outline"
        class="search-text"
      ></v-text-field>
      <button class="search-btn" @click="searchDwByDwqch">搜索</button>
    </div>
    <div>
      <template v-if="cxdata.length > 0">
        <div v-for="(item, index) in cxdata" :key="index" class="content">
          <v-row class="item">
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input
                v-model="item.czzdwqc"
                label="单位名称"
                disabled
              ></bit-input>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <bit-input v-model="item.qqcs" label="接口访问次数"></bit-input>
            </v-col>
          </v-row>
          <div class="btn">
            <v-btn color="success" @click="saveFn(item.czzdwqc, item.qqcs)"
              >保存</v-btn
            >
            <v-btn color="primary" @click="setFn(item.czzdwqc)" class="btn_two"
              >调用记录</v-btn
            >
          </div>
        </div>
      </template>
    </div>
    <v-dialog v-model="dialog" width="90%" persistent max-width="600px">
      <v-card>
        <v-card-text style="padding: 0px 12px">
          <v-row>
            <v-col cols="12">
              <v-autocomplete
                v-model="search_dwxh"
                itemText="dwqch"
                itemValue="dwxh"
                :items="states"
                label="单位名称"
                placeholder="请输入关键字查找,支持模糊搜索"
                hide-no-data
                :loading="isLoading"
                :search-input.sync="search_dwqch"
              >
                <template v-slot:append-outer>
                  <v-slide-x-reverse-transition mode="out-in">
                    <v-icon
                      color="info"
                      @click="searchDw"
                      v-text="'mdi-database-search'"
                    ></v-icon>
                  </v-slide-x-reverse-transition>
                </template>
              </v-autocomplete>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" text @click="dialog = false"> 取消 </v-btn>
          <v-btn color="success" text @click="searchDwByDwqch"> 确认 </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialog1" width="90%" persistent max-width="600px">
        <v-card v-for="(item,index) in dydata" :key="index">
            <v-card-text style="padding: 0px 12px">
                <v-row>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="单位名称" v-model="item.czzdwqc" disabled></bit-input>
                    </v-col>
                     <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="调用次数" v-model="item.qqcs" disabled></bit-input>
                    </v-col>
                    <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
                        <bit-input label="业务编号" v-model="item.ywbh" disabled></bit-input>
                    </v-col>
                </v-row>
            </v-card-text>
        </v-card>
    </v-dialog>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      search_dwxh: "",
      states: [],
      isLoading: false,
      dialog: false,
      cxdata: [],
      dydata:[]
    };
  },
  created() {},
  methods: {
    saveFn(czzdwqc, qqcs) {
      this.$http
        .post("/czrz/saveDwJkdy", {
          czzdwqc: czzdwqc,
          qqcs: qqcs,
        })
        .then((res) => {
          this.$confirm("保存成功", [
            {
              text: "知道了",
              onPress: () => {
                this.$http
                  .post("/czrz/getDwJkdy", {
                    czzdwqc: this.search_dwqch,
                  })
                  .then((res1) => {
                    this.cxdata = res1;
                  });
              },
            },
          ]);
        });
    },
    setFn(czzdwqc) {
        this.$http.post('/czrz/getDwJksl',{
            czzdwqc:czzdwqc
        }).then(res=>{
            console.log(res)
            if(res.length>0){
                this.dydata=res
            }else{
                this.$confirm('暂无接口调用记录!',[{
                    text:'知道了'
                }])
            }
        })
    },
    //查找单位
    searchDw() {
      this.isLoading = true;
      this.$http
        .post("/organization/getExaminedDwList", {
          dwqch: this.search_dwqch,
          dwlb: "银行",
        })
        .then((res) => {
          console.log(res);
          this.isLoading = false;
          this.states = res;
        });
    },
    //查找单位
    async searchDwByDwqch() {
      this.$http
        .post("/czrz/getDwJkdy", {
          czzdwqc: this.search_dwqch,
        })
        .then((res) => {
          if (res.length > 0) {
            this.dialog = false;
            this.cxdata = res;
          } else {
            this.$http
              .post("/czrz/saveDwJkdy", {
                czzdwqc: this.search_dwqch,
                qqcs: 200,
              })
              .then((res1) => {
                console.log(res1);
                this.$http
                  .post("/czrz/getDwJkdy", {
                    czzdwqc: this.search_dwqch,
                  })
                  .then((res2) => {
                    console.log(res2);
                    this.dialog = false;
                    this.cxdata = res2;
                  });
              });
          }
        });
    },
    selectDwFn() {
      this.dialog = true;
    },
  },
};
</script>
<style lang="scss" scoped>
.search {
  display: flex;
  width: 100%;
  .search-text {
    width: 90%;
  }
  .search-btn {
    margin-left: 20px;
    width: calc(10% - 20px);
    min-width: 100px;
    height: 40px;
    background: #6595f4;
    border-radius: 20px;
    color: #fff;
  }
}
.content {
  display: flex;
  align-items: center;
  .item {
    width: 70%;
  }
  .btn {
    width: 30%;
    .btn_two {
      margin-left: 24px;
    }
  }
}
</style>