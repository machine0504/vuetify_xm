<template>
  <v-container fluid>
    <v-stepper v-model="step" vertical>
    <v-stepper-step :complete="step > 1" step="1">选择单位类别</v-stepper-step>
    <v-stepper-content step="1">
          <v-radio-group v-model="dwVal" column dense @change="selectDwlb">
            <template v-if="qyitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-hard-hat</v-icon>
                企业
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in qyitems" :key="i+'_qyitems'">
                  <v-radio
                    :label="item.dickey"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="zfitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-tie</v-icon>
                政府
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in zfitems" :key="i+'_zfitems'">
                  <v-radio
                    :label="item.dickey"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
          </v-radio-group>
      <v-btn color="primary" @click="step = 2">
        下一步
      </v-btn>
      <!-- <v-btn color="green" @click="step = 1" style="margin-left:16px" dark>
        上一步
      </v-btn> -->
    </v-stepper-content>

    <v-stepper-step :complete="step > 2" step="2">选择单位名称</v-stepper-step>

    <v-stepper-content step="2">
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
          <v-slide-x-reverse-transition
            mode="out-in"
          >
            <v-icon
              color="info"
              @click="searchDw"
              v-text="'mdi-database-search'"
            ></v-icon>
          </v-slide-x-reverse-transition>
        </template>
      </v-autocomplete>
      <v-btn color="primary" @click="search_next">
        下一步
      </v-btn>
      <v-btn color="green" @click="step = 1" style="margin-left:16px" dark>
        上一步
      </v-btn>
      <v-btn color="red" @click="exitStep" style="margin-left:16px" dark>
        跳过
      </v-btn>
      <br>
      <small style="color:orange">点击跳过按钮,仅针对单位类别进行授权</small>
    </v-stepper-content>

    <v-stepper-step step="3">勾选菜单名称</v-stepper-step>
    <v-stepper-content step="3">
    <v-card max-height="500" style="overflow: auto;margin-bottom:24px">
      <v-treeview
        selectable
        selected-color="primary"
        :items="items"
        hoverable
        rounded
        v-model="itemKey"
        @input="selectData"
        :search="search"
        :filter="filter"
      ></v-treeview>
    </v-card>
      <v-btn color="green" @click="step = 2" style="margin-left:16px" dark>
        上一步
      </v-btn>
    </v-stepper-content>
  </v-stepper>
    <v-btn color="primary" @click="sureData" class="fab_btn" fab small
      >保存</v-btn
    >
    <v-btn color="success" @click="allSelect" class="fab_btn_all" fab small
      >全选</v-btn
    >
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      cols: 6,
      items_dwlx: JSON.parse(window.localStorage.getItem("tempSelectList")).dwlx,
      //企业
      qyitems: [],
      //政府
      zfitems: [],
      step: 1,
      xtmcVal:'',
      dwVal: "开发企业",
      search_dwxh:'',
      items: [],
      newarr: [],
      itemKey: [],
      //搜索功能
      search:null,
      search_dwqch: null,
      states:[],
      isLoading: false,
      //点击跳过仅针对单位类别进行授权
      dwlb_qx:false,
    };
  },
  async created() {
    this.items_dwlx.forEach((v) => {
    if (
        v.dickey === "开发企业"
      ) {
        this.qyitems.push(v);
      } else if (
        v.dickey.indexOf("住建/房管") !== -1
      ) {
        this.zfitems.push(v);
      }
    });
    await this.selectSystem();
    await this.selectMenu();
  },
  computed: {
    filter() {
      return (item, search, textKey) => item[textKey].indexOf(search) > -1;
    },
  },
  methods: {
    //查找单位
    searchDw(){
      this.isLoading=true
      this.$http.post('/organization/getExaminedDwList',{
        dwqch:this.search_dwqch,
        dwlb:this.dwVal
      }).then(res=>{
        console.log(res)
        this.isLoading=false
        this.states=res
      })
    },
    //查询 点击下一步
    async search_next(){
      if(this.search_dwxh){
        await this.selectDwSystem()
        await this.selectDwMenu()
        this.step=3
      }else{
        this.$confirm('单位名称获取失败或无效!',[
          {
            text:'知道了'
          }
        ])
      }
    },
    //跳过
    exitStep(){
      this.step=3
      this.dwlb_qx=true
    },
    //获取系统菜单
    async selectSystem(val = "") {
      await this.$http.get(`/qx/menus/all?xtmc=${val}`).then((res) => {
        this.items = res;
        this.items.forEach((value) => {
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
          value.children.forEach((val) => {
            val.id = val.ywdyxh;
            val.name = val.hdmc+"|"+val.ywdyxh;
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
          xtmc: itm,
        })
        .then((res) => {
          res = res.filter((item) => {
            let list = this.items.map((v) => v.id);
            return !list.includes(item);
          });
          this.itemKey = [...new Set(res)];
        });
    },
    //获取单位所有菜单-查询方式
    async selectDwSystem(){
      await this.$http.post('/qx/menus/listAllMenusByDwlb',{
        ssdwlb:this.dwVal,
        xtmc:this.xtmcVal
      }).then(res=>{
        this.items = res;
        this.items.forEach((value) => {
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
          value.children.forEach((val) => {
            val.id = val.ywdyxh;
            val.name = val.hdmc+"|"+val.ywdyxh;
            delete val.ywdyxh;
            delete val.hdmc;
          });
        });
      })
    },
    //获取单位名称所有菜单-查询方式
    async selectDwMenu(){
      await this.$http.post('/qx/management/getMenusByDwxh',{
        ssdwlb:this.dwVal,
        xtmc:this.xtmcVal,
        dwxh:this.search_dwxh
      }).then(res=>{
        if(res&& JSON.stringify(res) != "{}"){
          res = res.filter((item) => {
            let list = this.items.map((v) => v.id);
            return !list.includes(item);
          });
          this.itemKey = [...new Set(res)];
        }else{
          this.itemKey=[]
        }
      })
    },
    //选择单位类别
    async selectDwlb() {
      await this.selectMenu(this.dwVal, this.xtmcVal);
    },
    //选中数据
    selectData(e) {
      let newarr = [];
      this.items.forEach((item) => {
        item.children.forEach((val) => {
          if (e.includes(val.id)) {
            newarr.push(item.id);
          }
        });
      });
      this.newarr = newarr.concat(e);
      this.newarr = [...new Set(this.newarr)];
    },
    //确认授权
    async sureData() {
      if(this.dwlb_qx&&!this.search_dwxh){
        //仅针对单位类别进行授权
        await this.$http
          .post("/qx/management/grant/forDefault", {
            ssdwlb: this.dwVal,
            xtmc: this.xtmcVal,
            authList: this.newarr,
          })
          .then((res) => {
            this.$message.success("授权成功");
            this.$router.replace("/index");
          });
      }else if(!this.dwlb_qx&&this.search_dwxh){
        //针对单位名称进行授权
        await this.$http.post('/qx/management/grant/grantMenusForDw',{
            ssdwlb: this.dwVal,
            dwxh:this.search_dwxh,
            ywdyxhs:this.newarr,
            xtmc:this.xtmcVal
        }).then(res=>{
            this.$message.success("授权成功");
            this.$router.replace("/index");
        })
      }else{
        this.$confirm('操作异常请重试!',[
          {
            text:'知道了'
          }
        ])
      }
    },
    //全选
    async allSelect() {
      this.$confirm("确认全部选中?", [
        {
          text: "否",
        },
        {
          text: "是",
          onPress: () => {
            let allArr = [];
            this.items.forEach((v) => {
              allArr.push(v.id);
              v.children.forEach((m) => {
                allArr.push(m.id);
              });
            });
            allArr = [...new Set(allArr)];
            if(this.dwlb_qx&&!this.search_dwxh){
              //仅针对单位类别进行授权
               this.$http
                .post("/qx/management/grant/forDefault", {
                  ssdwlb: this.dwVal,
                  xtmc: this.xtmcVal,
                  authList: allArr,
                })
                .then((res) => {
                  this.$message.success("授权成功");
                  this.$router.replace("/index");
                });
            }else if(!this.dwlb_qx&&this.search_dwxh){
              //针对单位名称进行授权
               this.$http.post('/qx/management/grant/grantMenusForDw',{
                  ssdwlb: this.dwVal,
                  dwxh:this.search_dwxh,
                  ywdyxhs:allArr,
                  xtmc:this.xtmcVal
              }).then(res=>{
                  this.$message.success("授权成功");
                  this.$router.replace("/index");
              })
            }else{
              this.$confirm('操作异常请重试!',[
                {
                  text:'知道了',
                  onPress:()=>{
                      this.$emit('getRefresh',true)
                  }
                }
              ])
            }
          },
        },
      ]);
    },
    //刷新
    refresh(){
      Object.assign(this.$data, this.$options.data())
      console.log(this.$data)
      console.log(this.$options.data())
    }
  },
};
</script>
<style scoped>
.fab_btn {
  position: fixed;
  top: 160px;
  right: 150px;
}
.fab_btn_all {
  position: fixed;
  top: 160px;
  right: 100px;
}
.fab_btn_refresh {
  position: fixed;
  top: 160px;
  right: 50px;
}
.xtmc_wrap {
  width: 100;
  display: flex;
  justify-content: center;
}
.xtmc_item {
  width: 20%;
  height: 64px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #1976d2;
}
.xtmc_item1 {
  width: 20%;
  height: 64px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #4caf50;
}
.xtmc_item span {
  display: block;
  font-size: 14px;
  color: #fff;
}
.xtmc_item1 span {
  display: block;
  font-size: 14px;
  color: #fff;
}
</style>

