<template>
  <v-container>
    <v-card elevation="12">
      <v-toolbar color="primary" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>权限管控</v-toolbar-title>
      </v-toolbar>
      <v-treeview
        selectable
        selected-color="red"
        :items="items"
        @input="selectData"
        hoverable
        rounded
        v-model="itemKey"
      ></v-treeview>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="success" @click="saveData">保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    items: [],
    newarr: [],
    itemKey:[]
  }),
  async created() {
    //获取用户所有菜单
    await this.$http.post("/qx/management/menus/tree",{
      xtmc:this.$xtmc
    }).then(res => {
      console.log(res);
      this.items = res;
      this.items.forEach(value => {
        value.id = value.ywdyxh;
        value.name = value.hdmc;
        delete value.ywdyxh;
        delete value.hdmc;
        value.children.forEach(val => {
          val.id = val.ywdyxh;
          val.name = val.hdmc;
          delete val.ywdyxh;
          delete val.hdmc;
        });
      });
    });
    //获取当前用户权限
    await this.$http.post('/qx/getGrantMenuIDsByGrxh',{
      xtmc:this.$xtmc,
      grxh:this.$route.query.grxh
    }).then(res=>{
      this.itemKey=res
    })
  },
  methods: {
    selectData(e) {
      console.log(e);
      let newarr = [];
      this.items.forEach(item => {
        item.children.forEach(val => {
          if (e.includes(val.id)) {
            newarr.push(item.id);
          }
        });
      });
      this.newarr = [...new Set(this.newarr)];
      this.newarr = newarr.concat(e);
      console.log(this.newarr);
    },
    //保存用户数据
    saveData() {
      //超级管理员
      // this.$http.post('/qx/management/grant/forDefault',{
      //   ssdwlb:'',
      //   authList:''
      // }).then(res=>{
      //   console.log(res)
      // })
      //单位管理员
      this.$http
        .post("/qx/grant2user", {
          targetUserIds: [this.$route.query.grxh],
          authList: this.newarr,
          xtmc:this.$xtmc
        })
        .then(res => {
          this.$router.replace('/index')
        });
    }
  }
};
</script>