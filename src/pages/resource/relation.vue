<template>
  <v-container fluid>
    <v-card outlined>
      <v-card-text>
        <p class="display-1 text--primary">统一资源关系</p>
        <v-row>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-domain" label="关系序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-badge-account-horizontal-outline" label="业务编号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-book-open-page-variant" label="上手业务编号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-map-marker" label="业务名称序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-map-marker" label="理论业务名称" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-map-marker" label="实际业务名称" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxs(lxObj)"
              v-model="lxObj.lxs"
              label="行政区划-省"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxshi(lxObj)"
              v-model="lxObj.lxshi"
              label="行政区划-市"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-select
              prepend-icon="mdi-map-marker"
              item-text="dickey"
              item-value="dicvalue"
              :items="$ctt_computed_lxqx(lxObj)"
              v-model="lxObj.lxqx"
              label="行政区划-区县"
              clearable
            ></v-select>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-clipboard-list-outline" label="乡镇街道办" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-account" label="社区村组" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-book-open-outline" label="单位序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-smart-card-outline" label="个人序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-account-check" label="修改人" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-card-account-details-star-outline" label="服务器序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-cellphone-iphone" label="知识序号" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="知识生效时间"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="知识失效时间"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="服务器生效时间"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <bit-date auto-grow date label="服务器失效时间"></bit-date>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-cellphone-iphone" label="知识单价" color="#9575cd"></v-text-field>
          </v-col>
          <v-col class="pa-0 px-2" cols="12" sm="12" md="6" lg="4">
            <v-text-field prepend-icon="mdi-cellphone-iphone" label="知识单位" color="#9575cd"></v-text-field>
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
      lxObj: {
        lxs: "",
        lxshi: "",
        lxqx: "",
      },
    };
  },
};
</script>