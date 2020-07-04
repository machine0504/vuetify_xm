<template>
  <v-container>
    <v-card elevation="12">
      <v-toolbar color="primary" dark flat>
        <v-icon>mdi-silverware</v-icon>
        <v-toolbar-title>权限管控</v-toolbar-title>
      </v-toolbar>
      <v-treeview selectable selected-color="red" :items="items" @input="selectData" hoverable rounded></v-treeview>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data: () => ({
    items: []
  }),
  async created() {
    await this.$http.get("/qx/menus/auth").then(res => {
      console.log(res)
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
  },
  methods:{
    selectData(e){
      console.log(e)
      this.items.forEach(item=>{
        item.children.forEach(val=>{
          if(e.includes(val.id)){
            console.log('父级',item.id)
          }

        })
      })
      // this.$http.post('/qx/management/menus/tree',{
      //   xtmc:''
      // }).then(res=>{
      //   console.log(res)
      // })
    }
  }
};
</script>