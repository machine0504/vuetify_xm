<template>
  <v-container fluid>
    <v-card outlined>
      <v-card-text @change="test">
        <p class="display-1 text--primary">所有权</p>
        <!-- 人 -->
        <template>
            <h2>人</h2>
          <v-row v-for="(item,i) in suoyou.data1" :key="i">
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <v-text-field
                prepend-icon="mdi-domain"
                label="序号"
                color="#9575cd"
                v-model="item.grxh"
              ></v-text-field>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <v-text-field
                prepend-icon="mdi-badge-account-horizontal-outline"
                label="名称"
                color="#9575cd"
                v-model="item.name"
                ref="name"
              ></v-text-field>
            </v-col>
          </v-row>
        </template>
        <!-- 物 -->
        <template>
            <h2>物</h2>
          <v-row v-for="(item,i) in suoyou.data2" :key="'index'+i">
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <v-text-field
                prepend-icon="mdi-domain"
                label="名称"
                color="#9575cd"
                v-model="item.name"
                ref="name"
              ></v-text-field>
            </v-col>
            <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
              <v-text-field
                prepend-icon="mdi-badge-account-horizontal-outline"
                label="百分比"
                color="#9575cd"
                v-model="item.per"
              ></v-text-field>
            </v-col>
          </v-row>
        </template>
      </v-card-text>
      <h3 ref="val"></h3>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="error" @click="addnum">添加</v-btn>
        <v-btn color="success">保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      suoyou: {
        data1: [
          { name: "张三", grxh: 1 },
          { name: "李四", grxh: 2 },
        ],
        data2: [
          { name: "张三", per: "50%" },
          { name: "李四", per: "50%" },
        ],
      },
      diya: {
        data1: [{ name: "建设银行" }],
      },
    };
  },
  methods:{
      addnum(){
          this.suoyou.data1.push({
              name:'',grxh:''
          })
          this.suoyou.data2.push({
              name:'',per:''
          })
      },
      test(){
          let obj={}
          Object.defineProperty(obj,'name',{
              set:(value)=>{
                  this.$refs.val.innerHTML=value
              }
          })
          obj.name='test'
      }
  }
};
</script>