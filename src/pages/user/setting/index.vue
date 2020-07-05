
<template>
  <v-container>
    <v-toolbar color="primary" dark flat>
      <v-icon>mdi-silverware</v-icon>
      <v-toolbar-title>权限管控</v-toolbar-title>
    </v-toolbar>
    <v-row>
      <v-expansion-panels popout focusable>
        <v-expansion-panel v-for="(item,i) in items" :key="i">
          <v-expansion-panel-header>{{item}}</v-expansion-panel-header>
          <v-expansion-panel-content>
            <v-row dense>
              <v-col cols="12">
                <v-card elevation="12">
                  <!-- <v-treeview
                selectable
                selected-color="red"
                :items="items"
                @input="selectData"
                hoverable
                rounded
                v-model="itemKey"
                  ></v-treeview>-->
                  <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn color="success">保存</v-btn>
                  </v-card-actions>
                </v-card>
              </v-col>
            </v-row>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-row>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      items: ["开发企业", "银行", "住建/房管"]
    };
  },
  created(){
      this.$http.post('/qx/management/getGrantBySsdwlb',{
          ssdwlb:'银行',
          xtmc:this.$xtmc
      }).then(res=>{
          console.log(res)
      })
  }
};
</script>
