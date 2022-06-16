<template>
  <v-container fluid>
    <v-text-field
      v-model="searchDwqch"
      placeholder="请输入单位名称关键词/支持模糊搜索"
      append-icon="mdi-account-search"
      @click:append="searchDw"
    ></v-text-field>
    <div class="wrap">
    <v-card v-if="xzdwlist.length > 0" style="width:45%;height:auto">
      <v-list shaped>
        <v-list-item-group multiple>
          <template v-for="(item, i) in xzdwlist">
            <v-list-item
              :key="`item-${i}`"
              :value="item.unitName"
              active-class="deep-purple--text text--accent-4"
            >
              <template v-slot:default="{ active }">
                <v-list-item-content>
                  <v-list-item-title v-text="item.unitName"></v-list-item-title>
                </v-list-item-content>

                <v-list-item-action>
                  <v-checkbox
                    :input-value="active"
                    color="deep-purple accent-4"
                    @change="checkFn(item.unitName, item.unitNumber,item.unitType)"
                  ></v-checkbox>
                </v-list-item-action>
              </template>
            </v-list-item>
          </template>
        </v-list-item-group>
      </v-list>
    </v-card>
    <v-card max-height="500" style="overflow: auto;width:45%">
      <v-radio-group v-model="xtmcVal" row @change="selectXtmc">
        <v-radio  v-for="(item, i) in xtmc" :key="i+'_xtmc'"
          :label="item"
          :value="item"
        ></v-radio>
      </v-radio-group>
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
    </div>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      //获取单位列表
      xzdwlist: [],
      searchDwqch: '',
      items: [],
      itemKey: [],
      //搜索功能
      search: null,
       xtmc: ["一体化", "交易", "公共"],
      xtmcVal:'一体化',
    }
  },
  created() {},
  computed: {
    filter() {
      return (item, search, textKey) => item[textKey].indexOf(search) > -1
    },
  },
  methods: {
    async checkFn(dwqch, dwxh, dwlb) {
      await this.selectDwSystem(dwlb)
      await this.selectDwMenu(dwlb,'',dwxh)
    },
    searchDw() {
      this.$http
        .get(`/limit/units?queryParams=${this.searchDwqch}`)
        .then((res) => {
          console.log(res)
          this.xzdwlist = res
        })
    },
    //选中数据
    selectData(e) {
      let newarr = []
      this.items.forEach((item) => {
        item.children.forEach((val) => {
          if (e.includes(val.id)) {
            newarr.push(item.id)
          }
        })
      })
      this.newarr = newarr.concat(e)
      this.newarr = [...new Set(this.newarr)]
    },
    selectXtmc(){

    },
       //获取单位所有菜单-查询方式
    async selectDwSystem(dwlb,xtmc=''){
      await this.$http.post('/qx/menus/listAllMenusByDwlb',{
        ssdwlb:dwlb,
        xtmc:xtmc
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
    async selectDwMenu(dwlb,xtmc='',dwxh){
      await this.$http.post('/qx/management/getMenusByDwxh',{
        ssdwlb:dwlb,
        xtmc:xtmc,
        dwxh:dwxh
      }).then(res=>{
        if(res){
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
  },
}
</script>
<style scoped>
.wrap{
  display: flex;
  justify-content: space-around;
}
</style>