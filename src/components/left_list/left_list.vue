<template>
  <v-list style="padding:8px" dense>
    <v-list-group v-for="item in list" :key="item.fzmc" no-action prepend-icon="mdi-account-circle">
     
      <template v-slot:activator>
        <v-list-item-content>
          <v-list-item-title v-text="item.fzmc"></v-list-item-title>
        </v-list-item-content>
      </template>
      <v-list-item
        v-for="child in item.children"
        :key="child.sjywmc"
        :href='child.href'
        :input-value='child.href==activeHref'
        color='#1976d2'
        @click='changeActiveFn(child)'
      >
        <v-list-item-content>
          <v-list-item-title v-text="child.sjywmc"></v-list-item-title>
        </v-list-item-content>
      </v-list-item>
    </v-list-group>
  </v-list>
</template>

<script>
export default {
  name: "left_list",
  mounted() {
    this.$http.post("/qx/getGrantMenusGrouped", {}).then((res) => {
      this.list = res;
      this.list = this.list.filter((item) => {
        return item.fzmc != "未分组";
      });
      this.list.forEach(item=>{
        item.children.forEach(sunItem=>{
          if(sunItem.hddyymxh.indexOf('~') >=0){
            sunItem.hddyymxh = sunItem.hddyymxh.replace("~ywxh~",sunItem.ywdyxh)
          }
          sunItem.href='#/' +sunItem.hddyymxh
          
        })
      })
    });
  },
  data() {
    return {
      list: [],
      activeHref:""
    };
  },
  methods:{
    changeActiveFn(child){
      this.activeHref = child.href
    }
  }
};
</script>

<style lang="scss">
::v-deep .v-list-item{
  border-radius: 5px !important;
}
</style>