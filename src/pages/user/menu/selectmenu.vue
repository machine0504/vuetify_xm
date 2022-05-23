<template>
  <v-container fluid>
    <v-card max-height="500" style="overflow: auto; margin-bottom: 24px">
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
    <div class="img_content">
        <img  v-for="(item,i) in imagesNameArr" :key="i" :src="require('@/assets/cq/' + imagesNameArr[i])" width="40px" height="40px">
    </div>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      items: [],
      newarr: [],
      itemKey: [],
      search: null,
      imagesNameArr:[]
    }
  },
  computed: {
    filter() {
      return (item, search, textKey) => item[textKey].indexOf(search) > -1
    },
  },
  async created() {
     await this.getMenu()
    //await this.selectSystem()
    //await this.getImgList()
  },
  methods: {
    getImgList(){
        let requireModule = require.context(
            "@/assets/cq",
            false,
            /\.png$/
        );

for (var i = 0; i < requireModule.keys().length; i++) {
    this.imagesNameArr .push(requireModule.keys()[i].substr(2, requireModule.keys()[i].length));
}
    },
    //查询当前分组下面的，和所有未被分组的菜单
    async getMenu() {
      if (this.$route.query.hdfzxh) {
        await this.$http.post('/qx/getMenusDqfzxdHSywbfzd', {
            hdfzxh: this.$route.query.hdfzxh,
          }).then((res) => {
            console.log(res)
            this.items = res
            this.items.forEach((value) => {
              value.id = value.ywdyxh
              value.name =
                value.hdmc +
                '|' +
                value.ywdyxh +
                '|' +
                value.llywmc +
                '|' +
                value.xtmc
              delete value.ywdyxh
              delete value.hdmc
              value.children.forEach((val) => {
                val.id = val.ywdyxh
                val.name = val.hdmc
                delete val.ywdyxh
                delete val.hdmc
              })
            })
          })
      }
    },
    async selectSystem(val = "一体化") {
      await this.$http.get(`/qx/menus/all?xtmc=${val}`).then((res) => {
        this.items = res;
        console.log(1,this.items)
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
        console.log(2,this.items)
      });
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
  },
}
</script>
<style scoped>
.img_content{
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
}

</style>