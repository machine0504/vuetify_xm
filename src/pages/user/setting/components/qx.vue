<template>
  <v-container fluid>
    <v-stepper v-model="step" vertical>
    <v-stepper-step :complete="step > 1" step="1">选择系统名称</v-stepper-step>
    <v-stepper-content step="1">
      <v-radio-group v-model="xtmcVal" row @change="selectXtmc">
        <v-radio  v-for="(item, i) in xtmc" :key="i"
          :label="item"
          :value="item"
        ></v-radio>
      </v-radio-group>
      <v-btn color="primary"  @click="step = 2" > 下一步 </v-btn>
    </v-stepper-content>
    <v-stepper-step :complete="step > 2" step="2">选择单位类别</v-stepper-step>
    <v-stepper-content step="2">
          <v-radio-group v-model="dwVal" column dense @change="selectDwlb">
            <template v-if="qyitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account-hard-hat</v-icon>
                企业
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in qyitems" :key="i">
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
                <v-col :cols="cols" v-for="(item, i) in zfitems" :key="i">
                  <v-radio
                    :label="item.dickey"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="mbitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left>mdi-account</v-icon>
                社团
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in mbitems" :key="i">
                  <v-radio
                    :label="item.dickey
                    "
                    color="red"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
            <template v-if="xfzitems.length > 0">
              <v-chip class="ma-2" color="primary" label>
                <v-icon left> mdi-account-circle-outline </v-icon>
                消费者
              </v-chip>
              <v-row>
                <v-col :cols="cols" v-for="(item, i) in xfzitems" :key="i">
                  <v-radio
                    :label="item.dickey"
                    :value="item.dickey"
                  ></v-radio>
                </v-col>
              </v-row>
            </template>
          </v-radio-group>
      <v-btn color="primary" @click="step = 3">
        下一步
      </v-btn>
      <v-btn color="green" @click="step = 1" style="margin-left:16px" dark>
        上一步
      </v-btn>
    </v-stepper-content>

    <v-stepper-step :complete="step > 3" step="3">选择单位名称</v-stepper-step>

    <v-stepper-content step="3">
        <!-- <v-autocomplete
        class="autocomplete"
        :items="csdm"
        itemText="dicvalue"
        itemValue="dickey"
        dense
        chips
        clearable
        no-data-text='搜索不到相关数据'
        label="开户行所在地:" 
        placeholder="请输入关键字查找"
        :disabled='!canEdit'
        :rules="required?formRules.NOEmpty:[]"
        v-model="dq"
      ></v-autocomplete> -->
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
      <v-btn color="green" @click="step = 2" style="margin-left:16px" dark>
        上一步
      </v-btn>
      <v-btn color="red" @click="exitStep" style="margin-left:16px" dark>
        跳过
      </v-btn>
      <br>
      <small style="color:orange">点击跳过按钮,仅针对单位类别进行授权</small>
    </v-stepper-content>

    <v-stepper-step step="4">勾选菜单名称</v-stepper-step>
    <v-stepper-content step="4">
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
      <v-btn color="green" @click="step = 3" style="margin-left:16px" dark>
        上一步
      </v-btn>
    </v-stepper-content>
  </v-stepper>
    <!-- <div class="xtmc_wrap">
      <div class="xtmc_item">
        <span>系统名称:</span>
      </div>
      <v-tabs
        fixed-tabs
        background-color="primary"
        dark
        height="64"
        style="width: 80%"
      >
        <v-tab v-for="(item, i) in xtmc" :key="i" @click="selectXtmc(item)">{{
          item
        }}</v-tab>
      </v-tabs>
    </div>
    <div class="xtmc_wrap">
      <div class="xtmc_item1">
        <span>单位类别:</span>
      </div>
      <v-tabs
        style="width:80%"
        fixed-tabs
        background-color="success"
        dark
        height="64"
        next-icon="mdi-arrow-right-bold-box-outline"
        prev-icon="mdi-arrow-left-bold-box-outline"
        show-arrows
      >
        <v-tab v-for="(item, i) in dwlb" :key="i" @click="selectDwlb(item)">{{
          item
        }}</v-tab>
      </v-tabs>
    </div>
    <v-card max-height="500" style="overflow: auto">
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
    </v-card> -->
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
      //消费者
      xfzitems: [],
      //企业
      qyitems: [],
      //政府
      zfitems: [],
      //民办
      mbitems:[],
      step: 1,
      xtmc: ["一体化", "交易", "公共"],
      xtmcVal:'一体化',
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
      dwlb_qx:false
    };
  },
  async created() {
        this.items_dwlx.forEach((v) => {
      if (
        v.dickey.indexOf("有房单位") !== -1 ||
        v.dickey.indexOf("有房家庭") !== -1
      ) {
          this.xfzitems.push(v);
      } else if (
        v.dickey === "开发企业" ||
        v.dickey.indexOf("银行") !== -1 ||
        v.dickey.indexOf("权籍调查企业") !== -1 ||
        v.dickey.indexOf("测绘企业") !== -1 ||
        v.dickey.indexOf("经纪企业") !== -1 ||
        v.dickey.indexOf("担保企业") !== -1 ||
        v.dickey.indexOf("保证企业") !== -1 ||
        v.dickey.indexOf("政策性企业") !== -1||
        v.dickey.indexOf("设计企业") !== -1||
        v.dickey.indexOf("施工企业") !== -1||
        v.dickey.indexOf("监理企业") !== -1||
        v.dickey.indexOf("物管企业") !== -1||
        v.dickey.indexOf("装修企业") !== -1||
        v.dickey.indexOf("勘查企业") !== -1||
        v.dickey.indexOf("勘测企业") !== -1||
        v.dickey.indexOf("租赁企业") !== -1
      ) {
        this.qyitems.push(v);
      } else if (
        v.dickey.indexOf("住建/房管") !== -1 ||
        v.dickey.indexOf("资规局") !== -1 ||
        v.dickey.indexOf("行政审批局") !== -1 ||
        v.dickey.indexOf("法院") !== -1 ||
        v.dickey.indexOf("牵头单位") !== -1||
        v.dickey.indexOf("公积金中心")!==-1
      ) {
        this.zfitems.push(v);
      } else if( 
        v.dickey.indexOf("房地产协会") !== -1||
        v.dickey.indexOf("业主委员会") !== -1
      ){
        this.mbitems.push(v)
      }
    });
    this.qyitems.sort((a, b) => {
      let arr = [
        "开发企业",
        "银行",
        "经纪企业",
        "担保企业",
        "保证企业",
        "测绘企业",
        "权籍调查企业",
        "政策性企业",
        "设计企业",
        "施工企业",
        "监理企业",
        "物管企业",
        "装修企业",
        "勘查企业",
        "勘测企业",
        "租赁企业",
      ];
      return arr.indexOf(a.dickey) - arr.indexOf(b.dickey);
    });
    let result = this.qyitems.map((a) => {
      return a;
    });
    this.qyitems = result;
    if (document.body.clientWidth > 1000) {
      this.cols = 3;
    } else {
      this.cols = 6;
    }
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
        this.step=4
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
      this.step=4
      this.dwlb_qx=true
    },
    //获取系统菜单
    async selectSystem(val = "一体化") {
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
            val.name = val.hdmc;
            delete val.ywdyxh;
            delete val.hdmc;
          });
        });
      });
    },
    //获取单位菜单
    async selectMenu(val = "开发企业", itm = "一体化") {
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
            val.name = val.hdmc;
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
          res = res.filter((item) => {
            let list = this.items.map((v) => v.id);
            return !list.includes(item);
          });
          this.itemKey = [...new Set(res)];
      })
    },
    //选择系统名称
    async selectXtmc() {
      await this.selectSystem(this.xtmcVal);
      await this.selectMenu(this.dwVal, this.xtmcVal);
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
            ywdyxhs:this.newarr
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
                  ywdyxhs:allArr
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

