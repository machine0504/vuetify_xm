<template>
  <v-container fluid>
    <v-card outlined>
      <v-card-text>
        <p class="display-1 text--primary">数组循环</p>
        <v-row v-for="(item,i) in data" :key="i">
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-domain" label="序号" color="#9575cd" v-model="item.grxh"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-badge-account-horizontal-outline"
              label="名称"
              color="#9575cd"
              v-model="item.grqch"
            ></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field
              prepend-icon="mdi-badge-account-horizontal-outline"
              label="证件号码"
              color="#9575cd"
              v-model="item.zjhm"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="error">添加</v-btn>
        <v-btn color="success">保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
<script>
export default {
  data() {
    return {
      data: [
        {
          grxh: 1,
          grqch: "张三",
          zjhm: "2371264781241909",
        },
        {
          grxh: 2,
          grqch: "李四",
          zjhm: "1238218312131321",
        },
        {
          grxh: 3,
          grqch: "王五",
          zjhm: "12837128312831231",
        },
      ],
    };
  },
};
</script>