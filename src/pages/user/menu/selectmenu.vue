<template>
  <v-container fluid>
    <div style="color: orange; font-size: 18px">选择系统名称:</div>
    <v-radio-group v-model="xtmcVal" row @change="selectXtmc">
      <v-radio
        v-for="(item, i) in xtmc"
        :key="i + '_xtmc'"
        :label="item"
        :value="item"
      ></v-radio>
    </v-radio-group>
    <v-card style="overflow: auto; margin-bottom: 24px" max-height="500px">
      <v-card-title>实际业务名称|业务定义序号|理论业务名称|(系统名称)</v-card-title>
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
    <v-btn color="primary" fab class="fab_btn" @click="saveData">
      保存
    </v-btn>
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
      xtmc: ['一体化', '交易', '公共'],
      xtmcVal: '一体化',
    }
  },
  computed: {
    filter() {
      return (item, search, textKey) => item[textKey].indexOf(search) > -1
    },
  },
  async created() {
    //await this.getMenu()
    await this.getFjMenu()
    //await this.getImgList()
  },
  methods: {
    //查询当前分组下面的，和所有未被分组的菜单
    async getMenu() {
      if (this.$route.query.hdfzxh) {
        await this.$http
          .post('/qx/getMenusDqfzxdHSywbfzd', {
            hdfzxh: this.$route.query.hdfzxh,
          })
          .then((res) => {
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
                '(' +
                value.xtmc +
                ')'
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
    //查询当前分组下面的，和所有未被分组的菜单（只查询父级菜单）
    async getFjMenu(xtmc = '一体化') {
      this.$http
        .post('/qx/getFjMenusDqfzxdHSywbfzd', {
          hdfzxh: this.$route.query.hdfzxh,
          xtmc: xtmc,
        })
        .then((res) => {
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
              '(' +
              value.xtmc +
              ')'
            delete value.ywdyxh
            delete value.hdmc
            // value.children.forEach((val) => {
            //   val.id = val.ywdyxh
            //   val.name = val.hdmc
            //   delete val.ywdyxh
            //   delete val.hdmc
            // })
          })
        })
    },
    //选中数据
    selectData(e) {
      let newarr = []
      this.items.forEach((item) => {
        // item.children.forEach((val) => {
          if (e.includes(item.id)) {
        newarr.push(item.id)
          }
        // })
      })
      this.newarr = newarr.concat(e)
      this.newarr = [...new Set(this.newarr)]
    },
    //保存用户数据
    saveData() {
      // this.$http
      //   .post('/qx/groupMenus', {
      //     hdfzxh: this.$route.query.hdfzxh,
      //     ywdyxhs: this.newarr,
      //   })
      //   .then((res) => {
      //     this.$message.success('授权成功')
      //     this.$router.push('/user/menu')
      //   })
      this.$http
        .post('/qx/groupMenusByFjywdyxh', {
          hdfzxh: this.$route.query.hdfzxh,
          fjywdyxhs: this.newarr,
        })
        .then((res) => {
          this.$message.success('授权成功')
          this.$router.push('/user/menu')
        })
    },
    selectXtmc() {
      this.getFjMenu(this.xtmcVal)
    },
  },
}
</script>
<style scoped>
.img_content {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}
.fab_btn {
  position: fixed;
  top: 160px;
  right: 100px;
}
</style>